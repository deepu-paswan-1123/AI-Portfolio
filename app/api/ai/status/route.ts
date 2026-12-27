import { NextResponse } from "next/server";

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

export async function GET() {
  const apiKey = getServerApiKey();
  if (!apiKey) {
    return NextResponse.json({
      configured: false,
      provider: "local" as const,
      whisperAvailable: false,
    });
  }

  const isGroq = apiKey.startsWith("gsk_");
  return NextResponse.json({
    configured: true,
    provider: isGroq ? ("groq" as const) : ("grok" as const),
    whisperAvailable: isGroq,
  });
}
