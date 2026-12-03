import { NextRequest, NextResponse } from "next/server";
import {
  callChatText,
  callExaminerJSON,
  checkRateLimit,
  clampHalfBand,
  streamGroqChat,
  type ChatMessage,
} from "@/lib/ai";
import {
  AI_PARTNER_FEEDBACK_SYSTEM_PROMPT,
  aiPartnerSystemPrompt,
  buildPartnerFeedbackUserPrompt,
  type PartnerMode,
} from "@/lib/prompts";
import { roundToNearestHalf } from "@/lib/bands";

export const runtime = "nodejs";

const NOT_CONFIGURED_MESSAGE =
  "The AI partner is not switched on yet. Add a free key in Vercel: open this project in the Vercel dashboard, go to Settings, then Environment Variables, add GROQ_API_KEY (free at console.groq.com) or GEMINI_API_KEY (free at aistudio.google.com), then redeploy.";
const RATE_LIMIT_MESSAGE =
  "Too many AI partner requests — please wait a minute and try again.";
const DISCLAIMER = "AI estimate for practice only, not an official IELTS result";
const PRONUNCIATION_NOTE =
  "Pronunciation is estimated from the transcript (hesitations, fillers, pace) and is the least reliable AI estimate — a human examiner listens to your actual voice.";

const MODES: PartnerMode[] = ["part1", "part2", "part3", "tutor"];

function clientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

function errorResponse(error: string, message: string) {
  const status =
    error === "AI_MARKING_NOT_CONFIGURED"
      ? 503
      : error === "AI_QUOTA_EXHAUSTED"
        ? 429
        : 502;
  return NextResponse.json({ error, message }, { status });
}

function parseHistory(value: unknown): ChatMessage[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((entry): entry is { role: string; content?: string; text?: string } => {
      if (!entry || typeof entry !== "object") return false;
      const record = entry as Record<string, unknown>;
      if (record.role !== "user" && record.role !== "assistant") return false;
      // The client sends chat turns as { role, text }; accept that as well
      // as the { role, content } shape, so history is not silently dropped.
      return (
        typeof record.content === "string" || typeof record.text === "string"
      );
    })
    .map((entry) => ({
      role: entry.role as "user" | "assistant",
      // Bound each turn: the model only ever needs the words, and an
      // unbounded history would let one request carry megabytes.
      content: (
        typeof entry.content === "string"
          ? entry.content
          : (entry.text as string)
      ).slice(0, 5000),
    }))
    .slice(-12);
}

export async function POST(request: NextRequest) {
  if (!checkRateLimit(`ai-chat:${clientIp(request)}`, 20)) {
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
  const action = typeof payload.action === "string" ? payload.action : "";
  const mode = typeof payload.mode === "string" ? payload.mode : "";
  if (!MODES.includes(mode as PartnerMode)) {
    return NextResponse.json(
      {
        error: "INVALID_REQUEST",
        message: "Choose Part 1, Part 2, Part 3 or Ask AI Anything to start talking.",
      },
      { status: 400 }
    );
  }
  const partnerMode = mode as PartnerMode;
  const history = parseHistory(payload.history);

  if (action === "feedback") {
    const transcript = history
      .filter((m) => m.role === "user")
      .map((m) => m.content)
      .join("\n");
    if (transcript.trim().length < 20) {
      return NextResponse.json(
        {
          error: "INVALID_REQUEST",
          message:
            "You have not said enough yet for feedback — talk a little first, then end the conversation.",
        },
        { status: 400 }
      );
    }
    const result = await callExaminerJSON(
      AI_PARTNER_FEEDBACK_SYSTEM_PROMPT,
      buildPartnerFeedbackUserPrompt({ mode: partnerMode, transcript })
    );
    if (!result.ok) {
      const message =
        result.error === "AI_MARKING_NOT_CONFIGURED"
          ? NOT_CONFIGURED_MESSAGE
          : result.message;
      return errorResponse(result.error, message);
    }
    const raw = (result.data ?? {}) as Record<string, unknown>;
    if (!Array.isArray(raw.criteria) || raw.criteria.length === 0) {
      return NextResponse.json(
        {
          error: "AI_ERROR",
          message:
            "The AI feedback could not be understood — please try again in a few minutes.",
        },
        { status: 502 }
      );
    }
    const criteria = raw.criteria.map((entry) => {
      const item = (entry ?? {}) as Record<string, unknown>;
      const name = typeof item.name === "string" ? item.name : "Criterion";
      let band = clampHalfBand(item.band);
      if (name.toLowerCase().includes("pronunciation")) {
        band = Math.min(band, 6.5);
      }
      return {
        name,
        band,
        justification:
          typeof item.justification === "string" ? item.justification : "",
      };
    });
    const stringArray = (value: unknown): string[] =>
      Array.isArray(value)
        ? value.filter((v): v is string => typeof v === "string")
        : [];
    return NextResponse.json({
      criteria,
      overallBand: roundToNearestHalf(
        criteria.reduce((sum, c) => sum + c.band, 0) / criteria.length
      ),
      strengths: stringArray(raw.strengths),
      weaknesses: stringArray(raw.weaknesses),
      correctedSentences: Array.isArray(raw.correctedSentences)
        ? raw.correctedSentences
            .map((entry) => {
              const item = (entry ?? {}) as Record<string, unknown>;
              return {
                original:
                  typeof item.original === "string" ? item.original : "",
                corrected:
                  typeof item.corrected === "string" ? item.corrected : "",
                explanation:
                  typeof item.explanation === "string" ? item.explanation : "",
              };
            })
            .filter((entry) => entry.original.length > 0)
        : [],
      improvementPlan: stringArray(raw.improvementPlan).slice(0, 3),
      modelAnswer:
        typeof raw.modelAnswer === "string" ? raw.modelAnswer : undefined,
      pronunciationNote: PRONUNCIATION_NOTE,
      disclaimer: DISCLAIMER,
    });
  }

  if (action === "start" || action === "chat") {
    const systemPrompt = aiPartnerSystemPrompt(partnerMode);
    let messages: ChatMessage[];
    if (action === "start") {
      messages = [
        {
          role: "user",
          content:
            partnerMode === "part2"
              ? "Hello. Please give me my Part 2 cue card now."
              : partnerMode === "tutor"
                ? "Hello. Please introduce yourself as my AI tutor and ask what I would like to learn today."
                : "Hello. Please start the conversation with your first question.",
        },
      ];
    } else {
      const message =
        typeof payload.message === "string" ? payload.message.trim() : "";
      if (!message) {
        return NextResponse.json(
          {
            error: "INVALID_REQUEST",
            message: "Say something first — tap the microphone and talk.",
          },
          { status: 400 }
        );
      }
      // A spoken turn is a few sentences; bound the input so one request
      // cannot carry megabytes into the model.
      if (message.length > 5000) {
        return NextResponse.json(
          {
            error: "INVALID_REQUEST",
            message: "That message is too long — keep it under 5000 characters.",
          },
          { status: 400 }
        );
      }
      messages = [...history, { role: "user", content: message }];
    }

    // Streaming (SSE): when the client asks for it and Groq is available,
    // send each text delta as it arrives so the first sentence can be
    // spoken while the rest is still generating. Any stream failure falls
    // through to the normal non-streaming reply below (Gemini / Pollinations
    // included), so the client never gets less than the old behaviour.
    if (payload.stream === true && process.env.GROQ_API_KEY) {
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          try {
            for await (const delta of streamGroqChat(
              systemPrompt,
              messages
            )) {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ delta })}\n\n`
                )
              );
            }
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ done: true, provider: "groq" })}\n\n`
              )
            );
          } catch {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ error: "STREAM_FAILED" })}\n\n`
              )
            );
          } finally {
            controller.close();
          }
        },
      });
      return new Response(stream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }

    const result = await callChatText(systemPrompt, messages);
    if (!result.ok) {
      const message =
        result.error === "AI_MARKING_NOT_CONFIGURED"
          ? NOT_CONFIGURED_MESSAGE
          : result.message;
      return errorResponse(result.error, message);
    }
    return NextResponse.json({ reply: result.text, provider: result.provider });
  }

  return NextResponse.json(
    {
      error: "INVALID_REQUEST",
      message: "Unknown action — start a conversation or end it for feedback.",
    },
    { status: 400 }
  );
}
