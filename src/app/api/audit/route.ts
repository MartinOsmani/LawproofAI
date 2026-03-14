import { NextResponse } from "next/server";
import { getAuditLog, clearAuditLog } from "@/lib/audit";

export async function GET() {
  const entries = getAuditLog();
  return NextResponse.json({ entries });
}

export async function DELETE() {
  clearAuditLog();
  return NextResponse.json({ cleared: true });
}
