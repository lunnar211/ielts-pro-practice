// Shared server-side AI helper for IELTS Pro Practice.
//
// All AI calls go through Next.js server routes only — never from client
// code — and never throw when keys are absent. Groq (free tier) is tried
// first; Google Gemini (free tier) is the fallback. When neither key is
// set, the speaking-partner chat falls back to the free Pollinations text
// API (no key needed, rate-limited), so the AI partner can still talk.
//
// No real API keys live here. Keys come from environment variables only:
//   GROQ_API_KEY, GEMINI_API_KEY, EXPLABS_API_KEY (set in Vercel env vars).

import Groq from "groq-sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";

export type AIProvider = "groq" | "gemini" | "experiential" | "pollinations";

export type AIErrorCode =
  | "AI_MARKING_NOT_CONFIGURED"
  | "AI_QUOTA_EXHAUSTED"
  | "AI_ERROR";

export type ExaminerResult =
  | { ok: true; data: unknown; provider: AIProvider }
  | { ok: false; error: AIErrorCode; message: string };

export const AI_NOT_CONFIGURED_MESSAGE =
  "AI marking needs a free Groq/Gemini key — add it in Vercel env vars.";
export const AI_QUOTA_MESSAGE =
  "The free AI quota is used up right now — please try again in a few minutes.";
export const AI_ERROR_MESSAGE =
  "AI marking is unavailable right now — please try again in a few minutes.";
export const POLLINATIONS_BUSY_MESSAGE =
  "The free backup AI is busy right now — please wait about a minute and try again.";

const GROQ_MODEL = "openai/gpt-oss-120b";
const GEMINI_MODEL = "gemini-3.8-flash";
const GEMINI_CHAT_MODEL = "gemini-3.8-flash";

function isRateLimitError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const record = error as Record<string, unknown>;
  const status = record.status ?? record.statusCode;
  if (status === 429 || status === "429") return true;
  const message =
    typeof record.message === "string" ? record.message.toLowerCase() : "";
  return (
    message.includes("429") ||
    message.includes("rate limit") ||
    message.includes("rate_limit") ||
    message.includes("quota") ||
    message.includes("too many requests")
  );
}

/** Extract a JSON object from a model reply, tolerating ```json fences. */
export function parseModelJSON(text: string): unknown {
  const trimmed = text.trim();
  const withoutFences = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/, "")
    .trim();
  try {
    return JSON.parse(withoutFences);
  } catch {
    const start = withoutFences.indexOf("{");
    const end = withoutFences.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(withoutFences.slice(start, end + 1));
    }
    throw new Error("Model reply did not contain valid JSON.");
  }
}

async function callGroq(
  systemPrompt: string,
  userPrompt: string
): Promise<unknown> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is not set.");
  const groq = new Groq({ apiKey });
  // Same retry as the chat call: gpt-oss-20b sometimes emits a malformed
  // tool-call reply (Groq HTTP 400) or a cut-off JSON. Give it room and
  // retry so the marking JSON comes back complete.
  let lastError: unknown = new Error("Groq returned an empty reply.");
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const completion = await groq.chat.completions.create({
        model: GROQ_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.2,
        max_tokens: 4000,
        response_format: { type: "json_object" },
      });
      const content = completion.choices[0]?.message?.content ?? "";
      if (!content.trim()) throw new Error("Groq returned an empty reply.");
      return parseModelJSON(content);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

async function callGemini(
  systemPrompt: string,
  userPrompt: string
): Promise<unknown> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set.");
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: GEMINI_MODEL,
    generationConfig: { responseMimeType: "application/json" },
  });
  const result = await model.generateContent(
    `${systemPrompt}\n\n---\n\n${userPrompt}`
  );
  const text = result.response.text();
  if (!text.trim()) throw new Error("Gemini returned an empty reply.");
  return parseModelJSON(text);
}


async function callExperiential(messages:{role:string;content:string}[],json:boolean):Promise<string>{
  const key=(process.env.EXPLABS_API_KEY??"").trim(); if(!key)throw new Error("EXPLABS_API_KEY is not set.");
  const res=await fetch("https://api.experientiallabs.ai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${key}`},body:JSON.stringify({model:(process.env.EXPLABS_MODEL??"").trim()||"experiential-medium",messages,temperature:json?0.2:0.7,max_tokens:json?4000:1500,...(json?{response_format:{type:"json_object"}}:{})}),signal:AbortSignal.timeout(30000)});
  if(!res.ok)throw new Error(`Experiential Labs HTTP ${res.status}.`);
  const data=await res.json() as {choices?:{message?:{content?:string}}[]};
  const text=data.choices?.[0]?.message?.content?.trim()??"";
  if(!text)throw new Error("Experiential Labs returned an empty reply.");
  return text;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export type ChatResult =
  | { ok: true; text: string; provider: AIProvider }
  | { ok: false; error: AIErrorCode; message: string };

async function callGroqChat(
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is not set.");
  const groq = new Groq({ apiKey });
  // gpt-oss-20b is a reasoning model: it sometimes emits a malformed
  // tool-call reply (Groq HTTP 400) or an empty reply when its reasoning
  // is cut short. Give it room (3000 tokens) and retry a few times —
  // a fresh sample almost always succeeds.
  let lastError: unknown = new Error("Groq returned an empty reply.");
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const completion = await groq.chat.completions.create({
        model: GROQ_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
        temperature: 0.7,
        max_tokens: 1500,
      });
      const content = completion.choices[0]?.message?.content ?? "";
      if (!content.trim()) throw new Error("Groq returned an empty reply.");
      return content.trim();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

/**
 * Stream a Groq chat reply, yielding each text delta as it arrives.
 * Used so the first sentence can be spoken while the rest is still
 * generating. Single attempt — the caller falls back to the non-streaming
 * path (Gemini / Pollinations) when the stream fails.
 */
export async function* streamGroqChat(
  systemPrompt: string,
  messages: ChatMessage[]
): AsyncGenerator<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is not set.");
  const groq = new Groq({ apiKey });
  const stream = await groq.chat.completions.create({
    model: GROQ_MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      ...messages.map((m) => ({ role: m.role, content: m.content })),
    ],
    temperature: 0.7,
    max_tokens: 1500,
    stream: true,
  });
  for await (const chunk of stream) {
    const delta = chunk.choices[0]?.delta?.content ?? "";
    if (delta) yield delta;
  }
}

async function callGeminiChat(
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set.");
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: GEMINI_CHAT_MODEL });
  const transcript = messages
    .map((m) => `${m.role === "user" ? "Student" : "Examiner"}: ${m.content}`)
    .join("\n");
  const result = await model.generateContent(
    `${systemPrompt}\n\n---\n\nConversation so far:\n${transcript}\n\nExaminer:`
  );
  const text = result.response.text();
  if (!text.trim()) throw new Error("Gemini returned an empty reply.");
  return text.trim();
}

/**
 * Free no-key fallback for the speaking-partner chat: the Pollinations
 * text API (public, no key). Used only when neither GROQ_API_KEY nor
 * GEMINI_API_KEY is set, so the AI partner can still talk. It is
 * rate-limited (about 1 reply per 45 seconds per IP), so a busy reply is
 * reported as a quota error instead of a generic failure.
 */
async function callPollinationsChat(
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<string> {
  const response = await fetch("https://text.pollinations.ai/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
  });
  const text = (await response.text()).trim();
  if (!response.ok) throw new Error(`Pollinations HTTP ${response.status}.`);
  if (!text) throw new Error("Pollinations returned an empty reply.");
  if (/free limit reached/i.test(text)) {
    throw new Error("POLLINATIONS_BUSY");
  }
  return text;
}

/**
 * Plain-text conversation reply for the AI Speaking Partner. Tries Groq
 * first, then Gemini. Never throws: failures are returned as a typed error
 * object. Replies are kept short (the model is told to answer in 1–3 short
 * sentences) so they work well spoken aloud.
 */
export async function callChatText(
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<ChatResult> {
  const hasGroq = Boolean(process.env.GROQ_API_KEY);
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasExplabs = Boolean((process.env.EXPLABS_API_KEY ?? "").trim());
  if (!hasGroq && !hasGemini && hasExplabs) {
    try { return { ok:true, text: await callExperiential([{role:"system",content:systemPrompt},...messages],false), provider:"experiential" }; } catch { /* fall through to Pollinations below */ }
  }
  if (!hasGroq && !hasGemini) {
    // No key set: talk through the free no-key backup so the AI partner
    // still works. A Groq/Gemini key (when added) is always preferred.
    try {
      const text = await callPollinationsChat(systemPrompt, messages);
      return { ok: true, text, provider: "pollinations" };
    } catch (error) {
      if (error instanceof Error && error.message === "POLLINATIONS_BUSY") {
        return {
          ok: false,
          error: "AI_QUOTA_EXHAUSTED",
          message: POLLINATIONS_BUSY_MESSAGE,
        };
      }
      return {
        ok: false,
        error: "AI_ERROR",
        message: AI_ERROR_MESSAGE,
      };
    }
  }

  if (hasGroq) {
    try {
      const text = await callGroqChat(systemPrompt, messages);
      return { ok: true, text, provider: "groq" };
    } catch (error) {
      if (isRateLimitError(error) && !hasGemini && !hasExplabs) {
        return {
          ok: false,
          error: "AI_QUOTA_EXHAUSTED",
          message: AI_QUOTA_MESSAGE,
        };
      }
      if (!hasGemini && !hasExplabs) {
        return {
          ok: false,
          error: "AI_ERROR",
          message: AI_ERROR_MESSAGE,
        };
      }
    }
  }

  if (hasGemini) try {
    const text = await callGeminiChat(systemPrompt, messages);
    return { ok: true, text, provider: "gemini" };
  } catch (error) {
    if (hasExplabs) {
      try { return { ok:true, text: await callExperiential([{role:"system",content:systemPrompt},...messages],false), provider:"experiential" }; } catch { /* report Gemini error below */ }
    }
    if (isRateLimitError(error)) {
      return {
        ok: false,
        error: "AI_QUOTA_EXHAUSTED",
        message: AI_QUOTA_MESSAGE,
      };
    }
    return { ok: false, error: "AI_ERROR", message: AI_ERROR_MESSAGE };
  }
  if (hasExplabs) {
    try { return { ok:true, text: await callExperiential([{role:"system",content:systemPrompt},...messages],false), provider:"experiential" }; } catch { /* fall through */ }
  }
  return { ok: false, error: "AI_ERROR", message: AI_ERROR_MESSAGE };
}

/**
 * Ask the examiner model for a JSON marking result. Tries Groq first, then
 * Gemini. Never throws: failures are returned as a typed error object.
 */
export async function callExaminerJSON(
  systemPrompt: string,
  userPrompt: string
): Promise<ExaminerResult> {
  const hasGroq = Boolean(process.env.GROQ_API_KEY);
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasExplabs = Boolean((process.env.EXPLABS_API_KEY ?? "").trim());
  if (!hasGroq && !hasGemini && !hasExplabs) {
    return {
      ok: false,
      error: "AI_MARKING_NOT_CONFIGURED",
      message: AI_NOT_CONFIGURED_MESSAGE,
    };
  }

  if (hasGroq) {
    try {
      const data = await callGroq(systemPrompt, userPrompt);
      return { ok: true, data, provider: "groq" };
    } catch (error) {
      if (isRateLimitError(error) && !hasGemini && !hasExplabs) {
        return {
          ok: false,
          error: "AI_QUOTA_EXHAUSTED",
          message: AI_QUOTA_MESSAGE,
        };
      }
      // Any other Groq failure falls through to Gemini/Experiential when available.
      if (!hasGemini && !hasExplabs) {
        return {
          ok: false,
          error: "AI_ERROR",
          message: AI_ERROR_MESSAGE,
        };
      }
    }
  }

  if (!hasGemini && hasExplabs) {
    try { return { ok:true, data: parseModelJSON(await callExperiential([{role:"system",content:systemPrompt},{role:"user",content:userPrompt}],true)), provider:"experiential" }; }
    catch (error) { return { ok:false, error: isRateLimitError(error)?"AI_QUOTA_EXHAUSTED":"AI_ERROR", message: isRateLimitError(error)?AI_QUOTA_MESSAGE:AI_ERROR_MESSAGE }; }
  }
  if (hasGemini) try {
    const data = await callGemini(systemPrompt, userPrompt);
    return { ok: true, data, provider: "gemini" };
  } catch (error) {
    if (hasExplabs) {
      try { return { ok:true, data: parseModelJSON(await callExperiential([{role:"system",content:systemPrompt},{role:"user",content:userPrompt}],true)), provider:"experiential" }; } catch { /* report Gemini error below */ }
    }
    if (isRateLimitError(error)) {
      return {
        ok: false,
        error: "AI_QUOTA_EXHAUSTED",
        message: AI_QUOTA_MESSAGE,
      };
    }
    return { ok: false, error: "AI_ERROR", message: AI_ERROR_MESSAGE };
  }
  return { ok: false, error: "AI_ERROR", message: AI_ERROR_MESSAGE };
}

/* ------------------------- Simple per-IP rate limit ------------------------ */

const rateLimitBuckets = new Map<string, number[]>();

/**
 * Allow at most `maxRequests` calls per `windowMs` for a given key.
 * In-memory only — suitable for the free tier / single-instance deploys.
 */
export function checkRateLimit(
  key: string,
  maxRequests = 10,
  windowMs = 60_000
): boolean {
  const now = Date.now();
  const hits = (rateLimitBuckets.get(key) ?? []).filter(
    (timestamp) => now - timestamp < windowMs
  );
  if (hits.length >= maxRequests) {
    rateLimitBuckets.set(key, hits);
    return false;
  }
  hits.push(now);
  rateLimitBuckets.set(key, hits);
  return true;
}

/** Clamp a band score to 0–9 in half-band steps. */
export function clampHalfBand(value: unknown): number {
  const n = typeof value === "number" && Number.isFinite(value) ? value : 0;
  return Math.min(9, Math.max(0, Math.round(n * 2) / 2));
}

/** Count words in a piece of text (whitespace-separated tokens). */
export function countWords(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return text.trim().length === 0 ? 0 : words.length;
}
