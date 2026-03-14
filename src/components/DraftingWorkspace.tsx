"use client";

interface DraftingWorkspaceProps {
  clientNote: string;
  onClientNoteChange: (note: string) => void;
  onDraft: () => void;
  isLoading: boolean;
  selectedSourceCount: number;
}

const LOADING_STAGES = [
  "Analysing source materials...",
  "Identifying relevant rules and guidance...",
  "Assessing client evidence...",
  "Drafting memo sections...",
  "Generating citations...",
];

export default function DraftingWorkspace({
  clientNote,
  onClientNoteChange,
  onDraft,
  isLoading,
  selectedSourceCount,
}: DraftingWorkspaceProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-stone-200/60">
        <h1 className="text-lg font-semibold text-slate-900">
          Standard Visitor Visa Assessment
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Draft Internal Memo from Approved Sources
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-4">
        {isLoading ? (
          <LoadingState />
        ) : (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Client Intake Note / Factual Brief
              </label>
              <textarea
                value={clientNote}
                onChange={(e) => onClientNoteChange(e.target.value)}
                rows={18}
                className="w-full px-4 py-3 border border-stone-200 rounded-xl text-sm text-slate-800
                           bg-white/80 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400
                           resize-y font-mono leading-relaxed shadow-sm"
                placeholder="Paste or type the client's intake note here..."
              />
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-400">
                {selectedSourceCount} approved source{selectedSourceCount !== 1 ? "s" : ""} selected
              </p>
              <button
                onClick={onDraft}
                disabled={!clientNote.trim() || selectedSourceCount === 0}
                className="btn-primary"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                  />
                </svg>
                Draft Memo
              </button>
            </div>

            {selectedSourceCount === 0 && (
              <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  Select at least one approved source from the Source Library to enable drafting.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative mb-8">
        <div className="w-16 h-16 border-4 border-brand-200 rounded-full" />
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-brand-600 rounded-full border-t-transparent animate-spin" />
      </div>
      <p className="text-lg font-medium text-slate-700 mb-3">
        Drafting your memo...
      </p>
      <div className="space-y-2 text-center">
        {LOADING_STAGES.map((stage, i) => (
          <p
            key={stage}
            className="text-sm text-slate-400 animate-pulse"
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            {stage}
          </p>
        ))}
      </div>
      <div className="mt-8 w-full max-w-md space-y-3">
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
        <div className="skeleton h-4 w-4/6" />
        <div className="skeleton h-20 w-full mt-4" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-3/4" />
      </div>
    </div>
  );
}
