"use client";

import { useRef } from "react";
import type { Source } from "@/lib/types";

interface SourceLibraryProps {
  sources: Omit<Source, "content">[];
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onUpload: (file: File) => void;
  isUploading: boolean;
}

const CATEGORY_ORDER = [
  "official-rule",
  "official-guidance",
  "supporting-evidence",
  "internal-template",
  "client-intake",
] as const;

const CATEGORY_GROUP_LABELS: Record<string, string> = {
  "official-rule": "Official Sources",
  "official-guidance": "Official Sources",
  "supporting-evidence": "Official Sources",
  "internal-template": "Firm Documents",
  "client-intake": "Firm Documents",
};

function getCategoryBadgeClass(category: string): string {
  if (category.startsWith("official") || category === "supporting-evidence") {
    return "badge badge-official";
  }
  if (category.startsWith("internal") || category === "client-intake") {
    return "badge badge-firm";
  }
  return "badge badge-uploaded";
}

export default function SourceLibrary({
  sources,
  selectedIds,
  onToggle,
  onSelectAll,
  onDeselectAll,
  onUpload,
  isUploading,
}: SourceLibraryProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Group sources
  const sorted = [...sources].sort(
    (a, b) =>
      CATEGORY_ORDER.indexOf(a.category as (typeof CATEGORY_ORDER)[number]) -
      CATEGORY_ORDER.indexOf(b.category as (typeof CATEGORY_ORDER)[number])
  );

  const groups: { label: string; sources: typeof sorted }[] = [];
  let currentGroup = "";
  for (const source of sorted) {
    const groupLabel = CATEGORY_GROUP_LABELS[source.category] ?? "Other";
    if (groupLabel !== currentGroup) {
      currentGroup = groupLabel;
      groups.push({ label: groupLabel, sources: [] });
    }
    groups[groups.length - 1].sources.push(source);
  }

  const allSelected = sources.every((s) => selectedIds.has(s.id));

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b border-stone-200/60">
        <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">
          Approved Sources
        </h2>
        <div className="flex gap-2 mt-2">
          <button
            onClick={allSelected ? onDeselectAll : onSelectAll}
            className="text-xs text-brand-600 hover:text-brand-800 font-medium"
          >
            {allSelected ? "Deselect all" : "Select all"}
          </button>
          <span className="text-xs text-slate-400">
            {selectedIds.size} / {sources.length} selected
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-3 py-2">
        {groups.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 px-1">
              {group.label}
            </p>
            {group.sources.map((source) => (
              <label
                key={source.id}
                className={`flex items-start gap-2.5 px-2 py-2 rounded-md cursor-pointer transition-colors ${
                  selectedIds.has(source.id)
                    ? "bg-brand-50 border border-brand-200"
                    : "hover:bg-slate-50 border border-transparent"
                } mb-1`}
              >
                <input
                  type="checkbox"
                  checked={selectedIds.has(source.id)}
                  onChange={() => onToggle(source.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800 leading-tight">
                    {source.name}
                  </p>
                  <span className={getCategoryBadgeClass(source.category) + " mt-1"}>
                    {source.categoryLabel}
                  </span>
                </div>
              </label>
            ))}
          </div>
        ))}
      </div>

      {/* Upload */}
      <div className="px-3 py-3 border-t border-stone-200/60">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.txt"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onUpload(file);
              e.target.value = "";
            }
          }}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="btn-secondary w-full text-sm"
        >
          {isUploading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Uploading...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Upload Document
            </>
          )}
        </button>
        <p className="text-xs text-slate-400 mt-1.5 text-center">
          PDF, DOCX, or TXT
        </p>
      </div>
    </div>
  );
}
