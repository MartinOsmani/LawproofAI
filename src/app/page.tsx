"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import type { Source, SourceCategory, Memo, Citation, AuditEntry } from "@/lib/types";
import Header from "@/components/Header";
import SourceLibrary from "@/components/SourceLibrary";
import DraftingWorkspace from "@/components/DraftingWorkspace";
import MemoView from "@/components/MemoView";
import EvidencePanel from "@/components/EvidencePanel";
import AuditLog from "@/components/AuditLog";

export default function Home() {
  // Source state
  const [sources, setSources] = useState<Omit<Source, "content">[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [clientNote, setClientNote] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Drafting state
  const [memo, setMemo] = useState<Memo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draftWarnings, setDraftWarnings] = useState<{ label: string; warning: string }[]>([]);

  // UI state
  const [activeCitation, setActiveCitation] = useState<Citation | null>(null);
  const [showAuditLog, setShowAuditLog] = useState(false);
  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([]);

  // Load sources on mount
  useEffect(() => {
    async function load() {
      const res = await fetch("/api/sources");
      const data = await res.json();
      setSources(data.sources);
      setSelectedIds(new Set(data.sources.map((s: Omit<Source, "content">) => s.id)));
      setClientNote(data.clientNoteContent);
    }
    load();
  }, []);

  // Load audit log
  useEffect(() => {
    async function load() {
      const res = await fetch("/api/audit");
      const data = await res.json();
      setAuditEntries(data.entries);
    }
    load();
  }, []);

  // Source selection
  const toggleSource = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelectedIds(new Set(sources.map((s) => s.id)));
  }, [sources]);

  const deselectAll = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  // File upload
  const handleUpload = useCallback(async (file: File) => {
    setIsUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
        return;
      }
      const uploaded = data.source as Source;
      setSources((prev) => [...prev, uploaded]);
      setSelectedIds((prev) => new Set([...prev, uploaded.id]));
    } catch {
      setError("Failed to upload file");
    } finally {
      setIsUploading(false);
    }
  }, []);

  // Required official source categories
  const REQUIRED_CATEGORIES: { category: SourceCategory; label: string; warning: string }[] = useMemo(() => [
    { category: "official-rule", label: "Official rule source", warning: "Output will lack primary immigration rule references and may be unreliable." },
    { category: "official-guidance", label: "Official guidance source", warning: "Output may miss Home Office policy guidance relevant to the assessment." },
    { category: "supporting-evidence", label: "Supporting evidence guidance", warning: "Output may contain additional unresolved evidence gaps." },
  ], []);

  // Draft memo
  const handleDraft = useCallback(async () => {
    // Snapshot which categories are missing at draft time
    const missing = REQUIRED_CATEGORIES.filter(({ category }) => {
      const inCat = sources.filter((s) => s.category === category);
      return inCat.length > 0 && !inCat.some((s) => selectedIds.has(s.id));
    });
    setDraftWarnings(missing);

    setIsLoading(true);
    setError(null);
    setMemo(null);
    setActiveCitation(null);

    try {
      const res = await fetch("/api/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedSourceIds: Array.from(selectedIds),
          clientNote,
        }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
        return;
      }

      setMemo(data.memo);
      if (data.auditEntry) {
        setAuditEntries((prev) => [data.auditEntry, ...prev]);
      }
    } catch {
      setError("Failed to generate memo. Check your connection and API key.");
    } finally {
      setIsLoading(false);
    }
  }, [selectedIds, clientNote, sources, REQUIRED_CATEGORIES]);

  const handleNewDraft = useCallback(() => {
    setMemo(null);
    setActiveCitation(null);
    setError(null);
  }, []);

  const showEvidencePanel = activeCitation !== null;

  return (
    <div className="flex flex-col h-screen">
      <Header
        onToggleAuditLog={() => setShowAuditLog((v) => !v)}
        auditCount={auditEntries.length}
      />

      {/* Error banner */}
      {error && (
        <div className="bg-red-50 border-b border-red-200 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <p className="text-sm text-red-800">{error}</p>
          </div>
          <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel: Source Library */}
        <aside className="w-72 border-r border-stone-200/60 bg-white/70 backdrop-blur-sm flex-shrink-0">
          <SourceLibrary
            sources={sources}
            selectedIds={selectedIds}
            onToggle={toggleSource}
            onSelectAll={selectAll}
            onDeselectAll={deselectAll}
            onUpload={handleUpload}
            isUploading={isUploading}
          />
        </aside>

        {/* Center: Workspace or Memo */}
        <main className="flex-1 min-w-0 bg-white/60 backdrop-blur-sm">
          {memo ? (
            <MemoView
              memo={memo}
              onCitationClick={setActiveCitation}
              onNewDraft={handleNewDraft}
              warnings={draftWarnings}
            />
          ) : (
            <DraftingWorkspace
              clientNote={clientNote}
              onClientNoteChange={setClientNote}
              onDraft={handleDraft}
              isLoading={isLoading}
              selectedSourceCount={selectedIds.size}
            />
          )}
        </main>

        {/* Right panel: Evidence */}
        <aside
          className={`border-l border-stone-200/60 bg-white/70 backdrop-blur-sm flex-shrink-0 transition-all duration-300 ${
            showEvidencePanel ? "w-80" : "w-0"
          } overflow-hidden`}
        >
          <EvidencePanel
            citation={activeCitation}
            onClose={() => setActiveCitation(null)}
          />
        </aside>
      </div>

      {/* Audit Log Modal */}
      {showAuditLog && (
        <AuditLog
          entries={auditEntries}
          onClose={() => setShowAuditLog(false)}
        />
      )}
    </div>
  );
}
