# Lawproof Prompt Spec

## Drafting Task
Generate an internal visitor visa assessment memo using only the approved retrieved source excerpts.

## Rules
- Do not use external legal knowledge
- Do not invent authority
- If support is missing, say so
- Separate facts from legal rules
- Cite every substantive point
- Keep the tone internal and cautious
- Mark output as AI-assisted draft for lawyer review only

## Required JSON Output
{
  "issue": "",
  "clientDetails": {},
  "factsProvided": [],
  "approvedSourcesReviewed": [],
  "relevantRulesAndGuidance": [
    {
      "statement": "",
      "citations": []
    }
  ],
  "evidenceDocumentsProvided": [],
  "preliminaryAssessment": {
    "purposeOfVisit": {
      "text": "",
      "citations": []
    },
    "intentionToLeave": {
      "text": "",
      "citations": []
    },
    "maintenanceAndAccommodation": {
      "text": "",
      "citations": []
    },
    "documentSufficiency": {
      "text": "",
      "citations": []
    }
  },
  "missingEvidenceRisks": [],
  "conclusion": {
    "text": "",
    "citations": []
  },
  "nextSteps": [],
  "reviewNotice": "This is an AI-assisted internal draft for lawyer review only."
}