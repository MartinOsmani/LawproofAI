"use client";

import type { Memo, CitedText, Citation } from "@/lib/types";
import { exportMemoPdf } from "@/lib/pdf-export";

interface MemoViewProps {
  memo: Memo;
  onCitationClick: (citation: Citation) => void;
  onNewDraft: () => void;
  warnings: { label: string; warning: string }[];
}

function countCitations(memo: Memo): number {
  let count = 0;
  for (const item of memo.relevantRulesAndGuidance) count += item.citations?.length ?? 0;
  const pa = memo.preliminaryAssessment;
  count += pa.purposeOfVisit.citations?.length ?? 0;
  count += pa.intentionToLeave.citations?.length ?? 0;
  count += pa.maintenanceAndAccommodation.citations?.length ?? 0;
  count += pa.documentSufficiency.citations?.length ?? 0;
  count += memo.conclusion.citations?.length ?? 0;
  return count;
}

export default function MemoView({ memo, onCitationClick, onNewDraft, warnings }: MemoViewProps) {
  const sourcesCount = memo.approvedSourcesReviewed.length;
  const citationsCount = countCitations(memo);
  const gapsCount = memo.missingEvidenceRisks.length;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-stone-200/60 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold text-slate-900">
              Internal Assessment Memo
            </h1>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                {sourcesCount} source{sourcesCount !== 1 ? "s" : ""}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.939a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.343 8.28" />
                </svg>
                {citationsCount} citation{citationsCount !== 1 ? "s" : ""}
              </span>
              {gapsCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
                  </svg>
                  {gapsCount} gap{gapsCount !== 1 ? "s" : ""}
                </span>
              )}
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">
            Standard Visitor Visa — AI-Assisted Draft
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => exportMemoPdf(memo)} className="btn-secondary text-sm">
            <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Download PDF
          </button>
          <button onClick={onNewDraft} className="btn-secondary text-sm">
            <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
            </svg>
            New Draft
          </button>
        </div>
      </div>

      {/* Memo content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-6">
        <div className="max-w-3xl mx-auto">
          {/* Missing source warnings */}
          {warnings.length > 0 && (
            <div className="mb-6 space-y-2">
              {warnings.map(({ label, warning }) => (
                <div
                  key={label}
                  className="flex items-start gap-2.5 px-4 py-3 bg-amber-50/80 border border-amber-200/80 rounded-xl"
                >
                  <svg
                    className="w-5 h-5 text-amber-500 shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                    />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-amber-800">
                      Limited assessment: {label} not selected
                    </p>
                    <p className="text-xs text-amber-700/80 mt-0.5">
                      {warning}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Issue */}
          <Section title="1. Issue">
            <p className="text-sm text-slate-700">{memo.issue}</p>
          </Section>

          {/* Client Details */}
          <Section title="2. Client / Applicant Details">
            <div className="grid grid-cols-2 gap-x-6 gap-y-1">
              {Object.entries(memo.clientDetails).map(([key, value]) => (
                <div key={key} className="flex text-sm">
                  <span className="text-slate-500 min-w-[140px] capitalize">
                    {key.replace(/([A-Z])/g, " $1").trim()}:
                  </span>
                  <span className="text-slate-800 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Facts Provided */}
          <Section title="3. Facts Provided">
            <ul className="space-y-1">
              {memo.factsProvided.map((fact, i) => (
                <li key={i} className="text-sm text-slate-700 flex gap-2">
                  <span className="text-slate-400 select-none">•</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Approved Sources */}
          <Section title="4. Approved Sources Reviewed">
            <ul className="space-y-1">
              {memo.approvedSourcesReviewed.map((source, i) => (
                <li key={i} className="text-sm text-slate-700 flex gap-2">
                  <span className="text-slate-400 select-none">•</span>
                  <span>{source}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Relevant Rules and Guidance */}
          <Section title="5. Relevant Rules and Guidance">
            {memo.relevantRulesAndGuidance.map((item, i) => (
              <CitedBlock key={i} item={item} onCitationClick={onCitationClick} />
            ))}
          </Section>

          {/* Evidence Documents */}
          <Section title="6. Evidence / Documents Provided">
            <ul className="space-y-1">
              {memo.evidenceDocumentsProvided.map((doc, i) => (
                <li key={i} className="text-sm text-slate-700 flex gap-2">
                  <span className="text-emerald-500 select-none">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Preliminary Assessment */}
          <Section title="7. Preliminary Assessment">
            <AssessmentSubsection
              title="A. Purpose of Visit"
              item={memo.preliminaryAssessment.purposeOfVisit}
              onCitationClick={onCitationClick}
            />
            <AssessmentSubsection
              title="B. Intention to Leave the UK"
              item={memo.preliminaryAssessment.intentionToLeave}
              onCitationClick={onCitationClick}
            />
            <AssessmentSubsection
              title="C. Maintenance and Accommodation"
              item={memo.preliminaryAssessment.maintenanceAndAccommodation}
              onCitationClick={onCitationClick}
            />
            <AssessmentSubsection
              title="D. Document Sufficiency"
              item={memo.preliminaryAssessment.documentSufficiency}
              onCitationClick={onCitationClick}
            />
          </Section>

          {/* Missing Evidence */}
          {memo.missingEvidenceRisks.length > 0 && (
            <Section title="8. Missing Evidence / Risks">
              <div className="space-y-2">
                {memo.missingEvidenceRisks.map((risk, i) => (
                  <div key={i} className="missing-evidence">
                    <div className="flex gap-2 items-start">
                      <svg className="w-4 h-4 text-red-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                      </svg>
                      <span className="text-sm">{risk}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Conclusion */}
          <Section title="9. Conclusion">
            <CitedBlock item={memo.conclusion} onCitationClick={onCitationClick} />
          </Section>

          {/* Next Steps */}
          <Section title="10. Next Steps">
            <ol className="space-y-1 list-decimal list-inside">
              {memo.nextSteps.map((step, i) => (
                <li key={i} className="text-sm text-slate-700">
                  {step}
                </li>
              ))}
            </ol>
          </Section>

          {/* Review Notice */}
          <div className="mt-8 p-4 bg-amber-50 border border-amber-300 rounded-lg">
            <div className="flex gap-2">
              <svg className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <p className="text-sm text-amber-800 font-medium">
                {memo.reviewNotice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="memo-section">
      <h2 className="memo-section-title">{title}</h2>
      {children}
    </div>
  );
}

function CitedBlock({
  item,
  onCitationClick,
}: {
  item: CitedText;
  onCitationClick: (c: Citation) => void;
}) {
  return (
    <div className="citation-highlight">
      <p className="text-sm text-slate-700">{item.text}</p>
      {item.citations && item.citations.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {item.citations.map((citation, i) => (
            <button
              key={i}
              onClick={() => onCitationClick(citation)}
              className="badge badge-citation"
              title={`View source: ${citation.sourceName}`}
            >
              <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.939a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.343 8.28" />
              </svg>
              {citation.sourceName}
              {citation.section && ` — ${citation.section}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function AssessmentSubsection({
  title,
  item,
  onCitationClick,
}: {
  title: string;
  item: CitedText;
  onCitationClick: (c: Citation) => void;
}) {
  return (
    <div className="mb-4">
      <h3 className="text-sm font-medium text-slate-600 mb-1">{title}</h3>
      <CitedBlock item={item} onCitationClick={onCitationClick} />
    </div>
  );
}
