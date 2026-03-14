import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Source, Memo } from "./types";

const MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

function buildPrompt(sources: Source[], clientNote: string): string {
  const sourceBlocks = sources
    .filter((s) => s.category !== "client-intake")
    .map(
      (s) =>
        `=== SOURCE: ${s.name} (id: "${s.id}") ===\nCategory: ${s.categoryLabel}\n\n${s.content}\n\n=== END SOURCE ===`
    )
    .join("\n\n");

  return `You are a source-bound legal drafting assistant for a UK immigration law firm.

ABSOLUTE RULES — FOLLOW EVERY ONE WITHOUT EXCEPTION:
1. You may ONLY use the approved source materials provided below. Do NOT use general legal knowledge, training data, or any external information.
2. Every legal or factual proposition derived from a source MUST include a citation. Each citation must contain:
   - "sourceId": the exact source id string provided
   - "sourceName": the source name
   - "excerpt": a VERBATIM quote from that source (at least one sentence)
   - "section": a section/paragraph reference if identifiable
3. Clearly distinguish between:
   - Facts from the client brief (attribute as "Per the client's instructions" or similar)
   - Legal rules and guidance from official sources (cite with exact source quotes)
4. If there is INSUFFICIENT evidence to support a conclusion on any point, you MUST:
   - Explicitly state the evidence is missing or insufficient
   - Add the gap to "missingEvidenceRisks"
   - Do NOT infer or assume facts not present in the materials
5. Use cautious internal draft language throughout (e.g., "appears to", "based on the materials available", "may meet the requirement").
6. Do NOT present output as final legal advice to a client.
7. The "reviewNotice" must always be: "This is an AI-assisted internal draft for lawyer review only. It must not be sent to a client or relied on without human verification."

APPROVED SOURCE MATERIALS:

${sourceBlocks}

CLIENT BRIEF / INTAKE NOTE:

${clientNote}

TASK:
Draft an internal Standard Visitor visa assessment memo analysing the client's case against the approved source materials. Follow the structure below exactly.

Return a single JSON object with this exact structure (no markdown, no wrapping, just valid JSON):

{
  "issue": "A sentence describing the legal question assessed",
  "clientDetails": {
    "name": "string",
    "nationality": "string",
    "purposeOfVisit": "string",
    "intendedDuration": "string",
    "dateOfBirth": "string",
    "countryOfResidence": "string"
  },
  "factsProvided": ["fact1", "fact2", "..."],
  "approvedSourcesReviewed": ["source name 1", "source name 2", "..."],
  "relevantRulesAndGuidance": [
    {
      "text": "Statement of the rule or guidance point",
      "citations": [
        {
          "sourceId": "source-id",
          "sourceName": "Source Name",
          "excerpt": "Exact verbatim quote from the source",
          "section": "Section reference if available"
        }
      ]
    }
  ],
  "evidenceDocumentsProvided": ["document 1", "document 2", "..."],
  "preliminaryAssessment": {
    "purposeOfVisit": {
      "text": "Assessment of whether purpose meets visitor route requirements",
      "citations": [{ "sourceId": "", "sourceName": "", "excerpt": "", "section": "" }]
    },
    "intentionToLeave": {
      "text": "Assessment of ties to home country and intention to leave",
      "citations": [{ "sourceId": "", "sourceName": "", "excerpt": "", "section": "" }]
    },
    "maintenanceAndAccommodation": {
      "text": "Assessment of financial evidence and accommodation",
      "citations": [{ "sourceId": "", "sourceName": "", "excerpt": "", "section": "" }]
    },
    "documentSufficiency": {
      "text": "Assessment of document completeness",
      "citations": [{ "sourceId": "", "sourceName": "", "excerpt": "", "section": "" }]
    }
  },
  "missingEvidenceRisks": ["gap or risk 1", "gap or risk 2", "..."],
  "conclusion": {
    "text": "Overall cautious internal conclusion",
    "citations": [{ "sourceId": "", "sourceName": "", "excerpt": "", "section": "" }]
  },
  "nextSteps": ["step 1", "step 2", "..."],
  "reviewNotice": "This is an AI-assisted internal draft for lawyer review only. It must not be sent to a client or relied on without human verification."
}

IMPORTANT: Ensure all citation excerpts are EXACT verbatim quotes from the source materials. Do not paraphrase. Include substantial excerpts (full sentences) so a reviewer can verify the source.`;
}

export async function generateMemo(
  sources: Source[],
  clientNote: string
): Promise<Memo> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it to .env.local"
    );
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: MODEL,
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.2,
      maxOutputTokens: 65536,
    },
  });

  const prompt = buildPrompt(sources, clientNote);
  const result = await model.generateContent(prompt);
  const text = result.response.text();

  let memo: Memo;
  try {
    memo = JSON.parse(text) as Memo;
  } catch {
    throw new Error(
      `Failed to parse Gemini response as JSON. Raw response: ${text.slice(0, 500)}`
    );
  }

  // Ensure review notice is always present
  memo.reviewNotice =
    "This is an AI-assisted internal draft for lawyer review only. It must not be sent to a client or relied on without human verification.";

  return memo;
}
