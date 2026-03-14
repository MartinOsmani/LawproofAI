# Lawproof

Source-bound legal drafting workflow for UK immigration law firms. Built for the Google Developers Group "Build with AI" hackathon.

Lawproof drafts internal legal work product only from approved source materials selected by the user. Every substantive statement is supported by retrieved source text. If support is insufficient, the system refuses or explicitly flags the gap.

## Features

- **Approved Source Selection** — Select which official documents the system is allowed to use
- **Source-Bound Drafting** — Generates structured internal memos using only the selected sources
- **Inline Citations** — Every legal proposition includes a citation with a verbatim source excerpt
- **Evidence Panel** — Click any citation to view the exact quote from the source document
- **Missing Evidence Flagging** — Gaps and risks are explicitly identified
- **Constrained Output Warnings** — Banners appear when key source categories are deselected
- **Audit Log** — Records every drafting action with timestamps, sources used, and gap counts
- **PDF Export** — Download the generated memo as a formatted PDF
- **Document Upload** — Upload additional PDF, DOCX, or TXT files as sources

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Gemini API (Google AI)
- Local JSON storage

## Getting Started

### Prerequisites

- Node.js 18+
- A [Gemini API key](https://aistudio.google.com/apikey)

### Setup

```bash
git clone https://github.com/MartinOsmani/LawproofAI.git
cd LawproofAI
npm install
```

Create a `.env.local` file in the project root:

```
GEMINI_API_KEY=your-gemini-api-key-here
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Legal Domain

The MVP uses a narrow UK immigration workflow for a Standard Visitor visa internal memo. Pre-loaded sources include:

- Appendix V — Immigration Rules for Visitors
- Visit Guidance (Home Office)
- Supporting Documents Guide
- Internal Memo Template
- Fictional Client Intake Note

## Important Notice

This is a hackathon prototype. All output is AI-assisted internal draft for lawyer review only. It must not be relied on without human verification.
