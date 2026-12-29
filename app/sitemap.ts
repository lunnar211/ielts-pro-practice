import type { MetadataRoute } from "next";
import { LESSONS } from "@/lib/learn-english";

const BASE = "https://ielts-pro-practice.vercel.app";

const ROUTES = [
  "",
  "/practice",
  "/practice/listening",
  "/practice/reading",
  "/practice/writing",
  "/practice/speaking",
  "/practice/mock",
  "/exams",
  "/exams/pte",
  "/exams/duolingo",
  "/exams/toefl",
  "/exams/german",
  "/study-plan",
  "/learn-game",
  "/learn-english",
  "/learn-english/games/fill-in-the-blank",
  "/learn-english/games/tense-quiz",
  "/learn-english/games/match-game",
  "/dictionary",
  "/speaking-rooms",
  "/ai-speaking-partner",
  "/calculator",
  "/band-descriptors",
  "/dashboard",
  "/guides",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/zero-to-hero",
  "/resources",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const main = ROUTES.map((route) => ({
    url: `${BASE}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
  const lessons = LESSONS.map((lesson) => ({
    url: `${BASE}/learn-english/${lesson.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...main, ...lessons];
}
