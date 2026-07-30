"use client";
import LogoIcon from '../icons/Logo';

export interface ConversationSummary {
  id: string;
  title: string;
}

interface SidebarProps {
  conversations: ConversationSummary[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {/* Overlay - only shows on mobile when sidebar is open */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-[#fff] z-30 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40 bg-[#fff]
          flex w-72 shrink-0 flex-col border-r border-paper-border  h-screen
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="px-5 pt-3 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <LogoIcon />
          </div>
          {/* Close button - mobile only */}
          <button
            onClick={onClose}
            className="lg:hidden text-[#7C3AED] hover:text-dim p-1"
            aria-label="Close sidebar"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="px-4">
          <button
            onClick={onNew}
            className="w-full flex items-center gap-2 justify-center rounded-xl bg-signal hover:bg-signal-dim text-white text-sm font-medium py-2.5 shadow-soft transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            New chat
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 mt-5 space-y-1">
          {conversations.length === 0 && (
            <p className="text-xs text-ink-400 px-2 py-6 text-center leading-relaxed">
              No conversations yet.
              <br />
              Start one above.
            </p>
          )}
          {conversations.map((c) => (
            <div
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={`group relative flex items-center justify-between rounded-lg px-3 py-2.5 text-sm cursor-pointer transition-colors ${c.id === activeId
                ? "bg-signal-soft text-ink-950 font-medium"
                : "text-ink-600 hover:text-ink-900"
                }`}
            >
              {c.id === activeId && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-signal" />
              )}
              <span className="truncate pl-1">{c.title}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(c.id);
                }}
                className="opacity-0 group-hover:opacity-100 text-ink-400 hover:text-clay transition-opacity shrink-0 ml-2"
                aria-label="Delete conversation"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-paper-border text-[11px] text-ink-400">
          Powered by Sudeep Teja
        </div>
      </aside>
    </>
  );
}