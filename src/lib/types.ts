// ─── Source Documents ─────────────────────────────────────────────

export type SourceCategory =
  | "official-rule"
  | "official-guidance"
  | "supporting-evidence"
  | "internal-template"
  | "client-intake";

export interface Source {
  id: string;
  name: string;
  filename: string;
  category: SourceCategory;
  categoryLabel: string;
  content: string;
  /** Whether user has selected this source for the current draft */
  selected?: boolean;
}

// ─── Citations & Evidence ─────────────────────────────────────────

export interface Citation {
  sourceId: string;
  sourceName: string;
  excerpt: string;
  /** Section or page reference within the source */
  section?: string;
}

// ─── Memo Output (matches PROMPT_SPEC.md) ─────────────────────────

export interface CitedText {
  text: string;
  citations: Citation[];
}

export interface ClientDetails {
  name: string;
  nationality: string;
  purposeOfVisit: string;
  intendedDuration: string;
  [key: string]: string;
}

export interface Memo {
  issue: string;
  clientDetails: ClientDetails;
  factsProvided: string[];
  approvedSourcesReviewed: string[];
  relevantRulesAndGuidance: CitedText[];
  evidenceDocumentsProvided: string[];
  preliminaryAssessment: {
    purposeOfVisit: CitedText;
    intentionToLeave: CitedText;
    maintenanceAndAccommodation: CitedText;
    documentSufficiency: CitedText;
  };
  missingEvidenceRisks: string[];
  conclusion: CitedText;
  nextSteps: string[];
  reviewNotice: string;
}

// ─── Audit Log ────────────────────────────────────────────────────

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  sourcesUsed: string[];
  clientNotePreview: string;
  memoGenerated: boolean;
  missingEvidence: string[];
  /** Duration of generation in ms */
  durationMs?: number;
}

// ─── API Request/Response ─────────────────────────────────────────

export interface DraftRequest {
  selectedSourceIds: string[];
  clientNote: string;
}

export interface DraftResponse {
  memo: Memo;
  auditEntry: AuditEntry;
}
