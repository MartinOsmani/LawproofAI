"use client";

import type { AuditEntry } from "@/lib/types";

interface AuditLogProps {
  entries: AuditEntry[];
  onClose: () => void;
}

export default function AuditLog({ entries, onClose }: AuditLogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col mx-4">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Audit Log</h2>
            <p className="text-sm text-slate-500">
              Record of all drafting actions
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {entries.length === 0 ? (
            <div className="py-16 text-center">
              <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
              </svg>
              <p className="text-slate-400">No audit entries yet</p>
              <p className="text-xs text-slate-400 mt-1">
                Entries will appear here after drafting a memo
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {entries.map((entry) => (
                <AuditEntryRow key={entry.id} entry={entry} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AuditEntryRow({ entry }: { entry: AuditEntry }) {
  const date = new Date(entry.timestamp);
  const formattedTime = date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="px-6 py-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          {entry.memoGenerated ? (
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-red-500" />
          )}
          <span className="text-sm font-medium text-slate-800">
            {entry.action}
          </span>
        </div>
        <span className="text-xs text-slate-400">{formattedTime}</span>
      </div>

      <div className="ml-4 space-y-1.5">
        <div className="flex flex-wrap gap-1">
          {entry.sourcesUsed.map((source, i) => (
            <span key={i} className="badge bg-slate-100 text-slate-600">
              {source}
            </span>
          ))}
        </div>

        {entry.clientNotePreview && (
          <p className="text-xs text-slate-500 truncate max-w-md">
            Brief: {entry.clientNotePreview}
          </p>
        )}

        {entry.missingEvidence.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-red-600">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
            </svg>
            {entry.missingEvidence.length} evidence gap{entry.missingEvidence.length !== 1 ? "s" : ""} flagged
          </div>
        )}

        {entry.durationMs && (
          <p className="text-xs text-slate-400">
            Generated in {(entry.durationMs / 1000).toFixed(1)}s
          </p>
        )}
      </div>
    </div>
  );
}
