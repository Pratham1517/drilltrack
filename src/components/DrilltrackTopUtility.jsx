import React from 'react';
const CORPS = [
  { id: 'NTC', label: 'NTC • Narnarayan' },
  { id: 'STC', label: 'STC • Sahjanand' },
  { id: 'GTC', label: 'GTC • Gopinath' },
];
export function DrilltrackTopUtility({
  activeCorp = 'NTC',
  onSwitchCorp,
  onOpenDrawer,
  onLockPortal,
  pinLocked = true,
}) {
  return (
    <div className="no-print flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="flex items-center gap-2">
        {typeof onOpenDrawer === 'function' && (
          <button
            type="button"
            onClick={onOpenDrawer}
            className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition active:scale-95"
          >
            ☰ Menu
          </button>
        )}
        <div className="flex items-center gap-1.5">
          {CORPS.map((c) => (
            <button
              key={c.id}
              type="button"
              data-active={activeCorp === c.id}
              onClick={() => onSwitchCorp && onSwitchCorp(c.id)}
              className="dt-corp-pill"
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {typeof onLockPortal === 'function' && (
          <button
            type="button"
            onClick={onLockPortal}
            className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition active:scale-95"
          >
            {pinLocked ? '🔒 Lock / PIN 1503' : '🔓 Unlocked'}
          </button>
        )}
      </div>
    </div>
  );
}