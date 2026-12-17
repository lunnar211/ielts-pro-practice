import { NextRequest, NextResponse } from "next/server";
import { callChatText, checkRateLimit } from "@/lib/ai";

export const runtime = "nodejs";

// AI feedback for PTE / Duolingo / TOEFL / German speaking & writing practice.
// Practice estimate only — never an official score.
const EXAMS: Record<string, string> = {
  pte: "PTE Academic (Pearson, scored 10-90)",
  duolingo: "Duolingo English Test (scored 10-160)",
  toefl: "TOEFL iBT (ETS, scored 1-6 in half points since January 2026)",
  german: "German Goethe-style exam (CEFR A1-B1; the student may answer in German - correct their German and explain in simple English)",
};

function clientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

export async function POST(request: NextRequest) {
  if (!checkRateLimit(`exam-feedback:${clientIp(request)}`, 20)) {
    return NextResponse.json(
      { error: "RATE_LIMITED", message: "Too many requests — wait a minute and try again." },
      { status: 429 }
    );
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "BAD_REQUEST", message: "Invalid request." }, { status: 400 });
  }
  const exam = typeof body.exam === "string" ? body.exam : "";
  const taskType = typeof body.taskType === "string" ? body.taskType.slice(0, 80) : "Practice task";
  const prompt = typeof body.prompt === "string" ? body.prompt.slice(0, 1500) : "";
  const answer = typeof body.answer === "string" ? body.answer.slice(0, 6000).trim() : "";
  if (!EXAMS[exam] || answer.length < 3) {
    return NextResponse.json(
      { error: "BAD_REQUEST", message: "Write or record an answer first." },
      { status: 400 }
    );
  }
  const system =
    `You are a friendly English exam coach for the ${EXAMS[exam]}. ` +
    "Give short, simple-English feedback on the student's practice answer. " +
    "Structure: 1) Practice estimate on the exam's scale (clearly an estimate, not official), " +
    "2) Two strengths, 3) Two improvements with corrected examples, 4) One tip for this task type. " +
    "Never claim to be the official examiner. Keep under 220 words.";
  const result = await callChatText(system, [
    { role: "user", content: `Task type: ${taskType}\nPrompt: ${prompt}\n\nStudent answer:\n${answer}` },
  ]);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, message: result.message },
      { status: result.error === "AI_QUOTA_EXHAUSTED" ? 429 : 502 }
    );
  }
  return NextResponse.json({ feedback: result.text, provider: result.provider });
}
