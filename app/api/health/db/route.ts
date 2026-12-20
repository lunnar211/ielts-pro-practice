import { NextResponse } from "next/server";
import { neonHealth } from "@/lib/neonHealth";

// Standby-database health: status enum only — never host, error
// detail, or any data. "not-configured" until DATABASE_URL is set.
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ neon: await neonHealth() });
}
