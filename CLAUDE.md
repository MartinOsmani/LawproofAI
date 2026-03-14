# Lawproof Hackathon MVP

## Project Summary
Lawproof is a source-bound legal drafting workflow for UK law firms. It is not a general chatbot. It drafts internal legal work product only from approved source materials selected by the user. Every substantive statement must be supported by retrieved source text. If support is insufficient, the system must refuse or explicitly mark the point as unsupported.

## Hackathon Goal
Build a polished MVP for a Google Developers Group "Build with AI" hackathon.

The MVP must demonstrate:
- approved source selection / document upload
- source-bound drafting
- inline citations or source references
- evidence panel / supporting excerpts
- refusal when evidence is insufficient
- lightweight audit trail

## Non-Goals
Do not build:
- broad legal chatbot features
- generic conversational assistant features
- SharePoint integration
- authentication
- permissions
- multi-tenant architecture
- production-grade legal compliance system
- OCR
- internet legal research
- full enterprise search

## Core User Flow
1. User lands on app
2. User selects approved sources from source library and/or uploads documents
3. User chooses drafting mode: "Draft Internal Visitor Visa Memo"
4. User provides a factual client note
5. System retrieves relevant passages from approved sources only
6. System drafts a structured internal memo
7. Each key section includes citations / source links / evidence excerpts
8. If support is insufficient, system refuses or marks missing evidence
9. System records prompt, sources used, and output in a simple audit log

## Legal Domain
Use a narrow UK immigration workflow for a Standard Visitor visa internal memo.

## Approved Source Types
- official rule source
- official guidance source
- supporting evidence guidance
- internal memo template
- fictional client intake note

## Current Source Files
- official/appendix-v-visitor.pdf or text
- official/visit-guidance.pdf or text
- official/supporting-documents-guide.pdf or text
- firm/internal-memo-template.docx or text
- firm/client-intake-note.docx or text

## AI Behaviour Rules
The AI must:
- use only approved source materials provided in the app
- cite every legal or factual proposition derived from a source
- distinguish between facts from the client note and law/guidance from source docs
- refuse when no adequate support exists
- produce internal draft language only
- include a review notice that output is AI-assisted and for lawyer review only

The AI must not:
- use general legal knowledge outside the approved materials
- invent legal authorities
- infer legal rules not grounded in retrieved text
- present advice as final legal advice to a client
- browse the internet

## Required Output Shape
The memo should contain:
- Issue
- Client / Applicant Details
- Facts Provided
- Approved Sources Reviewed
- Relevant Rules and Guidance
- Evidence / Documents Provided
- Preliminary Assessment
- Missing Evidence / Risks
- Conclusion
- Next Steps
- AI / Review Notice

## UX Requirements
- clean modern UI
- source library panel
- drafting workspace
- generated memo view
- evidence drawer/panel showing supporting excerpts
- audit log panel or page
- obvious indication that this is not a general chatbot

## Build Priority
1. source ingestion / source loading
2. retrieval from approved sources only
3. drafting flow
4. citations / evidence panel
5. refusal logic
6. audit log
7. UI polish

## Implementation Philosophy
Keep everything simple, hackathon-ready, and demo-friendly.
Prefer hardcoded or local-first implementations over complex infrastructure.
Use a small number of well-structured components.
Optimize for a reliable 3-minute demo, not production readiness.