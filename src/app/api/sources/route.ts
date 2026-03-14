import { NextResponse } from "next/server";
import { getSourceMetadata } from "@/lib/sources";

export async function GET() {
  const sources = getSourceMetadata().filter(
    (s) => s.category !== "client-intake"
  );

  return NextResponse.json({ sources });
}
