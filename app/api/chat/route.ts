import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { getSystemPrompt } from "@/lib/system-prompt";

export const runtime = "nodejs";

const MODEL_ID = "gemini-3.1-flash-lite-preview";
const WINDOW_MS = 60_000;
const MAX_PER_MINUTE = 5;
const MAX_HISTORY_MESSAGES = 20;

type ChatMessage = { role: "user" | "assistant"; content: string };

const g = globalThis as typeof globalThis & {
  __portfolioChatRate?: Map<string, number[]>;
};

function rateBucket(): Map<string, number[]> {
  if (!g.__portfolioChatRate) {
    g.__portfolioChatRate = new Map();
  }
  return g.__portfolioChatRate;
}

function getClientIp(request: NextRequest): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp?.trim()) return realIp.trim();
  return "unknown";
}

/** Returns retry seconds when limited */
function consumeRateToken(ip: string): { ok: true } | { ok: false; retryAfterSec: number } {
  const bucket = rateBucket();
  const now = Date.now();
  let stamps = bucket.get(ip) ?? [];
  stamps = stamps.filter((t) => now - t < WINDOW_MS);
  if (stamps.length >= MAX_PER_MINUTE) {
    const oldest = stamps[0]!;
    const retryAfterSec = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    bucket.set(ip, stamps);
    return { ok: false, retryAfterSec };
  }
  stamps.push(now);
  bucket.set(ip, stamps);
  return { ok: true };
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { code: "SERVER", message: "일시적인 문제가 발생했어요. 잠시 후 다시 시도해주세요." },
      { status: 400 },
    );
  }

  const messages = (body as { messages?: unknown }).messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { code: "SERVER", message: "일시적인 문제가 발생했어요. 잠시 후 다시 시도해주세요." },
      { status: 400 },
    );
  }

  const normalized: ChatMessage[] = [];
  for (const m of messages) {
    if (!m || typeof m !== "object") continue;
    const role = (m as { role?: string }).role;
    const content = (m as { content?: string }).content;
    if ((role === "user" || role === "assistant") && typeof content === "string") {
      normalized.push({ role, content });
    }
  }

  if (normalized.length === 0) {
    return NextResponse.json(
      { code: "SERVER", message: "일시적인 문제가 발생했어요. 잠시 후 다시 시도해주세요." },
      { status: 400 },
    );
  }

  const last = normalized[normalized.length - 1];
  if (last.role !== "user" || !last.content.trim()) {
    return NextResponse.json(
      { code: "SERVER", message: "일시적인 문제가 발생했어요. 잠시 후 다시 시도해주세요." },
      { status: 400 },
    );
  }

  const ip = getClientIp(request);
  const rl = consumeRateToken(ip);
  if (!rl.ok) {
    return NextResponse.json(
      {
        code: "RATE_LIMIT",
        message: "잠시 후 다시 물어봐주세요!",
        retryAfterSec: rl.retryAfterSec,
      },
      { status: 429 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { code: "AUTH", message: "API 설정을 확인해주세요." },
      { status: 500 },
    );
  }

  const prior = normalized.slice(0, -1).slice(-MAX_HISTORY_MESSAGES);
  const history = prior.map((m) => ({
    role: m.role === "assistant" ? ("model" as const) : ("user" as const),
    parts: [{ text: m.content.slice(0, 12000) }],
  }));

  const userText = last.content.trim().slice(0, 12000);

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: MODEL_ID,
      systemInstruction: getSystemPrompt(),
    });

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(userText);
    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (e: unknown) {
    const err = e as { status?: number; message?: string };
    const status = err.status;
    const low = (err.message ?? "").toLowerCase();

    if (status === 401 || status === 403) {
      return NextResponse.json(
        { code: "AUTH", message: "API 설정을 확인해주세요." },
        { status: 502 },
      );
    }

    if (
      status === 429 ||
      low.includes("429") ||
      low.includes("resource exhausted") ||
      low.includes("quota") ||
      low.includes("rate limit")
    ) {
      return NextResponse.json(
        { code: "QUOTA", message: "오늘 API 사용량을 초과했어요. 내일 다시 시도해주세요!" },
        { status: 429 },
      );
    }

    return NextResponse.json(
      { code: "SERVER", message: "일시적인 문제가 발생했어요. 잠시 후 다시 시도해주세요." },
      { status: 500 },
    );
  }
}
