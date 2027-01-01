import React, { useState } from 'react';
export const DT_NAV_GROUPS = [
  { id: 'ops', title: 'Core Operations', ids: ['overview', 'bills', 'quotations', 'rigs'] },
  { id: 'acct', title: 'Accounts & Parties', ids: ['parties', 'vendors', 'purchases'] },
  { id: 'gst', title: 'CA GST & Sharing', ids: ['ca-gst', 'whatsapp'] },
  { id: 'info', title: 'AI & Company', ids: ['leads', 'about'] },
];
export function DrilltrackSidebar({ items = [], activeNav, onSelect, collapsed = false, onToggleCollapse }) {
  const [openGroups, setOpenGroups] = useState({ ops: true, acct: true, gst: true, info: true });
  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  return (
    <div className="space-y-2 dt-drawer-slide">
      <div className="flex items-center justify-between px-2 py-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {collapsed ? 'Nav' : 'Workspace Groups'}
        </span>
        {typeof onToggleCollapse === 'function' && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="text-[11px] px-2 py-0.5 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100"
            title="Toggle sidebar"
          >
            {collapsed ? 'Expand' : 'Compact'}
          </button>
        )}
      </div>
      {DT_NAV_GROUPS.map((grp) => {
        const grpItems = grp.ids
          .map((id) => items.find((n) => n.id === id))
          .filter(Boolean);
        if (!grpItems.length) return null;
        const isOpen = openGroups[grp.id] !== false;
        return (
          <div key={grp.id} className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-1.5">
            <button
              type="button"
              onClick={() => toggleGroup(grp.id)}
              className="w-full dt-nav-group-label hover:text-slate-900"
            >
              <span>{collapsed ? grp.title.slice(0, 3) : grp.title}</span>
              <span className="text-[10px]">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="dt-nav-group-items mt-0.5">
                {grpItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelect(item.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition ${
                        active
                          ? 'bg-slate-900 text-white font-semibold shadow-sm'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        {Icon && <Icon className="w-4 h-4 shrink-0" />}
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </span>
                      {!collapsed && typeof item.count === 'number' && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md tabular-nums ${
                            active ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-200/80 text-slate-700'
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}