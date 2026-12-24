import React from 'react';
export class DtChartErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 my-4">
          Visuals paused safely - ERP numbers remain intact.
        </div>
      );
    }
    return this.props.children;
  }
}
function formatINR(v) {
  const n = Number(v);
  const safe = Number.isFinite(n) ? Math.round(n) : 0;
  return '\u20B9' + safe.toLocaleString('en-IN');
}
function DonutGauge({ title, amount, subtitle, pct, accentHex }) {
  const safePct = Number.isFinite(Number(pct)) ? Math.max(0, Math.min(100, Number(pct))) : 0;
  const r = 32;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (safePct / 100) * circ;
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-zinc-900 dark:text-slate-100 p-4 flex items-center gap-4 shadow-sm min-w-0">
      <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 84 84" className="w-20 h-20 -rotate-90" role="img" aria-label={title}>
          <circle cx="42" cy="42" r={r} fill="none" stroke="currentColor" className="text-zinc-200 dark:text-slate-800" strokeWidth="7" />
          <circle
            cx="42"
            cy="42"
            r={r}
            fill="none"
            stroke={accentHex}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-black font-mono tabular-nums whitespace-nowrap">{safePct}%</span>
        </div>
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 whitespace-nowrap">
          {title}
        </div>
        <div className="text-lg sm:text-xl font-extrabold font-mono tabular-nums whitespace-nowrap">
          {formatINR(amount)}
        </div>
        <div className="text-[11px] text-zinc-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
          {subtitle}
        </div>
      </div>
    </div>
  );
}
export function DtOverviewCharts({
  billed = 1539017,
  collected = 1539017,
  expenses = 0,
  footage = 1280,
  groupTotal = 5919377,
}) {
  const num = (v, fb = 0) => (Number.isFinite(Number(v)) ? Math.max(0, Number(v)) : fb);
  const b = num(billed, 1539017);
  const col = num(collected, b);
  const exp = num(expenses, 0);
  const ft = num(footage, 1280);
  const grp = Math.max(b, num(groupTotal, b), 1);
  const recPct = b > 0 ? Math.min(100, Math.round((col / b) * 100)) : 0;
  const expPct = b > 0 ? Math.min(100, Math.round((exp / b) * 100)) : 0;
  const profit = Math.max(0, b - exp);
  const profitPct = b > 0 ? Math.min(100, Math.round((profit / b) * 100)) : 0;
  const sharePct = Math.min(100, Math.round((b / grp) * 100));
  const avgPerFt = ft > 0 ? Math.round(b / ft) : 0;
  const bars = [24, 34, 28, 40, 35, 48, 42];
  return (
    <section className="w-full space-y-3 my-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <DonutGauge
          title="Turnover Recovery"
          amount={b}
          subtitle={`Collected ${formatINR(col)} (${recPct}%)`}
          pct={recPct}
          accentHex="#10b981"
        />
        <DonutGauge
          title="Net Profit Ring"
          amount={profit}
          subtitle={`Margin ${profitPct}% · Exp ${formatINR(exp)}`}
          pct={profitPct}
          accentHex="#d4a024"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-zinc-900 dark:text-slate-100 p-4 space-y-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="whitespace-nowrap">Collection vs Expense</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400 shrink-0 whitespace-nowrap">{recPct}%</span>
          </div>
          <svg viewBox="0 0 300 40" className="w-full h-10" role="img" aria-label="Collection vs expense">
            <rect x="0" y="4" width="300" height="9" rx="4.5" fill="currentColor" className="text-zinc-200 dark:text-slate-800" />
            <rect x="0" y="4" width={Math.max(8, (recPct / 100) * 300)} height="9" rx="4.5" fill="#10b981" />
            <rect x="0" y="22" width="300" height="9" rx="4.5" fill="currentColor" className="text-zinc-200 dark:text-slate-800" />
            <rect x="0" y="22" width={Math.max(6, (expPct / 100) * 300)} height="9" rx="4.5" fill="#f59e0b" />
          </svg>
          <div className="text-[11px] text-zinc-500 dark:text-slate-400 font-mono tabular-nums whitespace-nowrap">
            Exp: {formatINR(exp)} ({expPct}%)
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-zinc-900 dark:text-slate-100 p-4 space-y-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="whitespace-nowrap">Group Share</span>
            <span className="font-mono text-amber-700 dark:text-amber-400 shrink-0 whitespace-nowrap">{sharePct}%</span>
          </div>
          <svg viewBox="0 0 300 40" className="w-full h-10" role="img" aria-label="Group share">
            <rect x="0" y="13" width="300" height="12" rx="6" fill="currentColor" className="text-zinc-200 dark:text-slate-800" />
            <rect x="0" y="13" width={Math.max(10, (sharePct / 100) * 300)} height="12" rx="6" fill="#d4a024" />
          </svg>
          <div className="text-[11px] text-zinc-500 dark:text-slate-400 font-mono tabular-nums whitespace-nowrap">
            Group: {formatINR(grp)}
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-zinc-900 dark:text-slate-100 p-4 space-y-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="whitespace-nowrap">Drilling Efficiency</span>
            <span className="font-mono text-sky-700 dark:text-sky-400 shrink-0 whitespace-nowrap">{ft.toLocaleString('en-IN')} FT</span>
          </div>
          <svg viewBox="0 0 300 44" className="w-full h-10" role="img" aria-label="Drilling efficiency">
            {bars.map((h, idx) => (
              <rect
                key={idx}
                x={idx * 42}
                y={42 - h}
                width="26"
                height={h}
                rx="4"
                fill={idx === 5 ? '#0284c7' : '#94a3b8'}
              />
            ))}
          </svg>
          <div className="text-[11px] text-zinc-500 dark:text-slate-400 font-mono tabular-nums whitespace-nowrap">
            Avg: {formatINR(avgPerFt)}/ft
          </div>
        </div>
      </div>
    </section>
  );
}