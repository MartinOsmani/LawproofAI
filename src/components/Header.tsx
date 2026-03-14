"use client";

interface HeaderProps {
  onToggleAuditLog: () => void;
  auditCount: number;
}

export default function Header({ onToggleAuditLog, auditCount }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-brand-950 to-brand-900 text-white shadow-md">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <svg
              className="w-8 h-8 text-amber-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
            </svg>
            <span className="text-xl font-bold tracking-tight">LAWPROOF</span>
          </div>
          <span className="text-sm text-slate-300 hidden sm:inline">
            Source-Bound Legal Drafting
          </span>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-400 hidden md:inline">
            UK Immigration — Standard Visitor Visa
          </span>
          <button
            onClick={onToggleAuditLog}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-brand-900 hover:bg-brand-800 rounded-md transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
              />
            </svg>
            Audit Log
            {auditCount > 0 && (
              <span className="bg-amber-500 text-brand-950 text-xs font-bold px-1.5 py-0.5 rounded-full">
                {auditCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
