import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
  if (!apiKey || !apiKey.startsWith("gsk_")) {
    return NextResponse.json(
      { error: "Server Groq API key not configured for Whisper transcription." },
      { status: 503 }
    );
  }

  let incoming: FormData;
  try {
    incoming = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid audio form data." }, { status: 400 });
  }

  const file = incoming.get("file");
  if (!(file instanceof Blob) || file.size < 300) {
    return NextResponse.json({ error: "Audio recording is empty." }, { status: 400 });
  }
  if (file.size > 15 * 1024 * 1024) {
    return NextResponse.json({ error: "Audio file too large." }, { status: 413 });
  }

  const langHint = incoming.get("language");
  const ext = file.type.includes("mp4")
    ? "mp4"
    : file.type.includes("ogg")
    ? "ogg"
    : "webm";

  const formData = new FormData();
  formData.append("file", file, `recording.${ext}`);
  formData.append("model", "whisper-large-v3-turbo");
  if (typeof langHint === "string" && (langHint === "hi" || langHint === "en")) {
    formData.append("language", langHint);
  }
  formData.append(
    "prompt",
    "Deepu Paswan, B.Tech, CGPA, 10th, 12th, marksheet, PiZone, Urbanchat, Apprido, MERN, .NET Core, Hindi and English."
  );

  const response = await fetch(
    "https://api.groq.com/openai/v1/audio/transcriptions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    return NextResponse.json(
      {
        error: `Transcription failed (${response.status}): ${
          errText.slice(0, 180) || response.statusText
        }`,
      },
      { status: 502 }
    );
  }

  const data = await response.json();
  return NextResponse.json({ text: (data?.text || "").trim() });
}
