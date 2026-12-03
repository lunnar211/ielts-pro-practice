// Server-side text-to-speech for the AI Speaking Partner.
//
// Why this exists: on iOS Safari speechSynthesis often has no voices at
// all (getVoices() returns [] and voiceschanged fires late or never), so
// the AI's spoken replies silently never played. This route speaks with
// Gemini's free TTS model instead and returns audio the browser can play
// with a plain <audio> element — it works even when the browser has no
// voices. The Gemini API returns raw 16-bit PCM (24 kHz, mono); there is
// no ffmpeg on Vercel serverless, so the PCM is wrapped in a WAV header
// here (pure bytes, no dependency) — Safari and Chrome both play WAV.
//
// Keys come from environment variables only (GEMINI_API_KEY, set in
// Vercel env vars). No key ever reaches the client.

import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/ai";

export const runtime = "nodejs";

const TTS_MODEL = "gemini-2.5-flash-preview-tts";
const TTS_URL = `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent`;
const MAX_TEXT_CHARS = 1000;
const RATE_LIMIT_MESSAGE =
  "Too many voice requests — please wait a minute and try again.";

// Gemini prebuilt voices. The client may request one by name; anything
// else falls back to the default so an arbitrary string can never reach
// the API.
const ALLOWED_VOICES = [
  "Kore",
  "Puck",
  "Charon",
  "Fenrir",
  "Aoede",
  "Leda",
  "Callirrhoe",
  "Autonoe",
  "Enceladus",
  "Iapetus",
  "Umbriel",
  "Algieba",
  "Despina",
  "Erinome",
  "Algenib",
  "Rasalgethi",
  "Laomedeia",
  "Alnilam",
  "Schedar",
  "Gacrux",
  "Pulcherrima",
  "Achird",
  "Zubenelgenubi",
  "Vindemiatrix",
  "Sadachbia",
  "Sadaltager",
  "Sulafat",
];
const DEFAULT_VOICE = "Kore";

function clientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

/** Remove markdown so the voice does not read asterisks and hashes aloud. */
function stripMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_#>`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Wrap raw 16-bit PCM (24 kHz, mono) in a 44-byte WAV header.
 * Browsers play the result directly; no encoder is needed.
 */
function pcmToWav(pcm: Buffer): Buffer {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20); // PCM format
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(24000, 24); // sample rate
  header.writeUInt32LE(24000 * 2, 28); // byte rate
  header.writeUInt16LE(2, 32); // block align
  header.writeUInt16LE(16, 34); // bits per sample
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

export async function POST(request: NextRequest) {
  if (!checkRateLimit(`ai-speak:${clientIp(request)}`, 10)) {
    return NextResponse.json(
      { error: "RATE_LIMITED", message: RATE_LIMIT_MESSAGE },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "INVALID_REQUEST", message: "Request body must be valid JSON." },
      { status: 400 }
    );
  }
  const payload = (body ?? {}) as Record<string, unknown>;
  const rawText = typeof payload.text === "string" ? payload.text : "";
  const text = stripMarkdown(rawText);
  if (!text) {
    return NextResponse.json(
      { error: "INVALID_REQUEST", message: "Nothing to speak." },
      { status: 400 }
    );
  }
  if (text.length > MAX_TEXT_CHARS) {
    return NextResponse.json(
      {
        error: "INVALID_REQUEST",
        message: "That reply is too long to speak — keep it under 1000 characters.",
      },
      { status: 400 }
    );
  }
  const voice =
    typeof payload.voice === "string" &&
    ALLOWED_VOICES.includes(payload.voice)
      ? payload.voice
      : DEFAULT_VOICE;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: "AI_MARKING_NOT_CONFIGURED",
        message:
          "Voice replies need a free Gemini key — add GEMINI_API_KEY in Vercel env vars.",
      },
      { status: 503 }
    );
  }

  let response: Response;
  try {
    response = await fetch(TTS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `Say warmly and clearly, like a friendly IELTS speaking examiner: ${text}`,
              },
            ],
          },
        ],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } },
          },
        },
      }),
    });
  } catch {
    return NextResponse.json(
      {
        error: "AI_ERROR",
        message: "Could not reach the voice service — please try again.",
      },
      { status: 502 }
    );
  }

  if (!response.ok) {
    const status = response.status;
    if (status === 429) {
      return NextResponse.json(
        { error: "AI_QUOTA_EXHAUSTED", message: RATE_LIMIT_MESSAGE },
        { status: 429 }
      );
    }
    return NextResponse.json(
      {
        error: "AI_ERROR",
        message: "The voice service could not speak that reply — please try again.",
      },
      { status: 502 }
    );
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    return NextResponse.json(
      {
        error: "AI_ERROR",
        message: "The voice service returned an unreadable reply.",
      },
      { status: 502 }
    );
  }
  const part = (data as Record<string, unknown>)?.candidates as
    | Record<string, unknown>[]
    | undefined;
  const inlineData = (
    part?.[0]?.content as Record<string, unknown> | undefined
  )?.parts as Record<string, unknown>[] | undefined;
  const base64 = inlineData?.[0]?.inlineData as
    | Record<string, unknown>
    | undefined;
  const audioBase64 =
    typeof base64?.data === "string" ? (base64.data as string) : "";
  if (!audioBase64) {
    return NextResponse.json(
      {
        error: "AI_ERROR",
        message: "The voice service returned no audio.",
      },
      { status: 502 }
    );
  }
  const wav = pcmToWav(Buffer.from(audioBase64, "base64"));
  return new Response(new Uint8Array(wav), {
    headers: {
      "Content-Type": "audio/wav",
      "Cache-Control": "no-store",
      "Content-Length": String(wav.length),
    },
  });
}
