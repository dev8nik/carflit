import { NextResponse } from "next/server";
import { issueToken } from "@/lib/antispam";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Gives the quote form a signed, time-stamped token when it loads (invisible bot protection).
export function GET() {
  return NextResponse.json({ token: issueToken() }, { headers: { "Cache-Control": "no-store" } });
}
