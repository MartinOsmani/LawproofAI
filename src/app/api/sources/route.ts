import { NextResponse } from "next/server";
import { getSourceMetadata, getClientIntakeContent } from "@/lib/sources";

export async function GET() {
  const sources = getSourceMetadata();
  const clientNoteContent = getClientIntakeContent();

  return NextResponse.json({ sources, clientNoteContent });
}
