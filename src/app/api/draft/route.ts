import { NextRequest, NextResponse } from "next/server";
import { getSourcesByIds } from "@/lib/sources";
import { generateMemo } from "@/lib/gemini";
import { addAuditEntry } from "@/lib/audit";
import type { DraftRequest, AuditEntry } from "@/lib/types";

export async function POST(req: NextRequest) {
  const start = Date.now();

  let body: DraftRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const { selectedSourceIds, clientNote } = body;

  if (!selectedSourceIds?.length) {
    return NextResponse.json(
      { error: "At least one source must be selected" },
      { status: 400 }
    );
  }

  if (!clientNote?.trim()) {
    return NextResponse.json(
      { error: "Client note is required" },
      { status: 400 }
    );
  }

  const sources = getSourcesByIds(selectedSourceIds);

  if (sources.length === 0) {
    return NextResponse.json(
      { error: "No matching sources found for the given IDs" },
      { status: 404 }
    );
  }

  try {
    const memo = await generateMemo(sources, clientNote);

    const auditEntry: AuditEntry = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: "Draft Standard Visitor Visa Memo",
      sourcesUsed: sources.map((s) => s.name),
      clientNotePreview: clientNote.slice(0, 200) + (clientNote.length > 200 ? "..." : ""),
      memoGenerated: true,
      missingEvidence: memo.missingEvidenceRisks ?? [],
      durationMs: Date.now() - start,
    };

    addAuditEntry(auditEntry);

    return NextResponse.json({ memo, auditEntry });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown error during generation";

    const auditEntry: AuditEntry = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: "Draft Standard Visitor Visa Memo (FAILED)",
      sourcesUsed: sources.map((s) => s.name),
      clientNotePreview: clientNote.slice(0, 200),
      memoGenerated: false,
      missingEvidence: [],
      durationMs: Date.now() - start,
    };

    addAuditEntry(auditEntry);

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
