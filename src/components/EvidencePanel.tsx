"use client";

import type { Citation } from "@/lib/types";

interface EvidencePanelProps {
  citation: Citation | null;
  onClose: () => void;
}

export default function EvidencePanel({ citation, onClose }: EvidencePanelProps) {
  if (!citation) return null;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-stone-200/60 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">
          Source Evidence
        </h2>
        <button
          onClick={onClose}
          className="p-1 hover:bg-slate-100 rounded transition-colors"
          aria-label="Close evidence panel"
        >
          <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4">
        {/* Source badge */}
        <div className="mb-4">
          <span className="badge badge-official">{citation.sourceName}</span>
          {citation.section && (
            <span className="badge bg-slate-100 text-slate-600 ml-2">
              {citation.section}
            </span>
          )}
        </div>

        {/* Excerpt */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex gap-2 mb-2">
            <svg className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
            </svg>
            <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">
              Source Excerpt
            </span>
          </div>
          <blockquote className="text-sm text-slate-700 leading-relaxed italic border-l-2 border-amber-300 pl-3">
            &ldquo;{citation.excerpt}&rdquo;
          </blockquote>
        </div>

        {/* Verification notice */}
        <div className="mt-4 p-3 bg-slate-50 rounded-lg">
          <p className="text-xs text-slate-500 leading-relaxed">
            This excerpt is retrieved from the approved source material. Verify
            against the original document before relying on this passage.
          </p>
        </div>
      </div>
    </div>
  );
}
