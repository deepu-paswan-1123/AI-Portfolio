import { NextRequest, NextResponse } from "next/server";
import { DEEPU_SYSTEM_PROMPT } from "@/lib/aiKnowledgeEngine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface IncomingTurn {
  role?: string;
  content?: string;
}

function getServerApiKey(): string {
  return (
    process.env.GROK_API_KEY ||
    process.env.GROQ_API_KEY ||
    process.env.NEXT_PUBLIC_GROK_API_KEY ||
    ""
  ).trim();
}

export async function POST(req: NextRequest) {
  const apiKey = getServerApiKey();
  if (!apiKey) {
    return NextResponse.json(
      { configured: false, error: "Server API key not configured." },
      { status: 503 }
    );
  }

  let query = "";
  let history: IncomingTurn[] = [];
  try {
    const body = await req.json();
    query = typeof body?.query === "string" ? body.query.trim() : "";
    history = Array.isArray(body?.history) ? body.history : [];
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!query) {
    return NextResponse.json({ error: "Query is required." }, { status: 400 });
  }
  if (query.length > 2000) {
    return NextResponse.json({ error: "Query too long." }, { status: 400 });
  }

  const isGroq = apiKey.startsWith("gsk_");
  const baseUrl = isGroq
    ? "https://api.groq.com/openai/v1"
    : "https://api.x.ai/v1";
  const endpoint =
    process.env.GROK_API_URL ||
    process.env.NEXT_PUBLIC_GROK_API_URL ||
    `${baseUrl}/chat/completions`;
  const modelsEndpoint = endpoint.replace(/\/chat\/completions\/?$/, "/models");

  const defaultModel =
    process.env.GROK_MODEL ||
    process.env.NEXT_PUBLIC_GROK_MODEL ||
    (isGroq ? "llama-3.1-8b-instant" : "grok-2-latest");

  const safeHistory = history
    .slice(-6)
    .filter(
      (t): t is { role: "user" | "assistant"; content: string } =>
        (t?.role === "user" || t?.role === "assistant") &&
        typeof t?.content === "string" &&
        t.content.trim().length > 0
    )
    .map((t) => ({ role: t.role, content: t.content.slice(0, 700) }));

  const apiMessages = [
    { role: "system", content: DEEPU_SYSTEM_PROMPT },
    ...safeHistory,
    { role: "user", content: query },
  ];

  const callChat = async (modelId: string) =>
    fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: modelId,
        messages: apiMessages,
        temperature: 0.2,
        max_tokens: 450,
      }),
    });

  let response = await callChat(defaultModel);
  let errText = "";

  // Retry with best available model if default hits model_not_found (404), payload/TPM cap (413), or rate limit (429)
  if (
    response.status === 404 ||
    response.status === 413 ||
    response.status === 429
  ) {
    errText = await response.text().catch(() => "");
    console.error("[/api/ai] primary model failed", {
      model: defaultModel,
      status: response.status,
      detail: errText.slice(0, 220),
    });

    const modelsRes = await fetch(modelsEndpoint, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (modelsRes.ok) {
      const modelsData = await modelsRes.json();
      const available: string[] = (modelsData?.data || [])
        .map((m: { id?: string }) => m.id || "")
        .filter(
          (id: string) =>
            id &&
            id !== defaultModel &&
            !/whisper|tts|orpheus|guard|embed|playai|audio|speech|moderation/i.test(
              id
            )
        );

      const priority = [
        /llama-3\.3-70b/i,
        /openai\/gpt-oss-120b|gpt-oss-120b/i,
        /llama-3\.1-8b/i,
        /gpt-oss-20b/i,
        /qwen|mixtral|gemma|grok-3|grok-2|grok/i,
      ];
      let fallbackModel: string | undefined;
      for (const re of priority) {
        fallbackModel = available.find((id) => re.test(id));
        if (fallbackModel) break;
      }
      fallbackModel = fallbackModel || available[0];

      if (fallbackModel) {
        response = await callChat(fallbackModel);
        errText = "";
      }
    }
  }

  if (!response.ok) {
    if (!errText) {
      errText = await response.text().catch(() => "");
    }
    console.error("[/api/ai] final upstream error", {
      status: response.status,
      detail: errText.slice(0, 240),
    });
    return NextResponse.json(
      {
        error: `Upstream API error (${response.status}): ${
          errText.slice(0, 240) || response.statusText
        }`,
      },
      { status: 502 }
    );
  }

  const data = await response.json();
  const content: string =
    data?.choices?.[0]?.message?.content?.trim() ||
    "No, I have no knowledge about it.";

  return NextResponse.json({
    answer: content,
    category: "general",
    confidence: 0.99,
    source: isGroq ? "groq" : "grok",
  });
}
