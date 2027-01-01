import React, { useEffect } from 'react';
export function ClientSidebarDrawer({
  open = false,
  onClose,
  title = 'Drilltrack Portal',
  subtitle = 'NTC • STC • GTC',
  items = [],
  activeId,
  onSelect,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape' && typeof onClose === 'function') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  return (
    <>
      <div
        onClick={onClose}
        className={`no-print fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[1px] transition-opacity duration-200 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!open}
      />
      <aside
        className={`no-print fixed top-0 left-0 z-50 h-full w-72 max-w-[85vw] bg-white border-r border-slate-200 shadow-2xl flex flex-col justify-between p-4 dt-drawer-slide ${
          open ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'
        }`}
        aria-label="Client navigation drawer"
      >
        <div className="space-y-4 overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <div className="text-sm font-bold text-slate-900">{title}</div>
              <div className="text-[11px] text-slate-500">{subtitle}</div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Close
            </button>
          </div>
          <nav className="space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (typeof onSelect === 'function') onSelect(item.id);
                    if (typeof onClose === 'function') onClose();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition ${
                    active
                      ? 'bg-slate-900 text-white font-semibold shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    {Icon && <Icon className="w-4 h-4 shrink-0" />}
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && (
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${
                        active ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-200/80 text-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="border-t border-slate-100 pt-3 text-[11px] text-slate-500 tabular-nums">
          14 Executed Bills • ₹48,08,915.18
        </div>
      </aside>
    </>
  );
}