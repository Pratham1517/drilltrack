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
        <div className="rounded-xl border border-amber-300/60 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 my-3">
          Charts temporarily unavailable - ERP numbers remain intact.
        </div>
      );
    }
    return this.props.children;
  }
}
function RingCard({ label, valueText, subText, pct, stroke }) {
  const safePct = Number.isFinite(Number(pct)) ? Math.max(0, Math.min(100, Number(pct))) : 0;
  const r = 32;
  const circ = 2 * Math.PI * r;
  const offset = circ - (safePct / 100) * circ;
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 flex items-center gap-4">
      <svg viewBox="0 0 84 84" className="w-20 h-20 shrink-0" role="img" aria-label={label}>
        <circle cx="42" cy="42" r={r} fill="none" stroke="#e4e4e7" strokeWidth="8" />
        <circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform="rotate(-90 42 42)"
        />
        <text x="42" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#09090b">
          {safePct}%
        </text>
      </svg>
      <div className="min-w-0 space-y-1">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{label}</div>
        <div className="text-base font-bold font-mono text-zinc-900 truncate">{valueText}</div>
        <div className="text-[11px] text-zinc-500 truncate">{subText}</div>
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
  const bars = [22, 34, 28, 42, 36, 50, 44];
  return (
    <div className="space-y-4 my-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RingCard
          label="Turnover Recovery"
          valueText={`INR ${b.toLocaleString('en-IN')}`}
          subText={`Collected INR ${col.toLocaleString('en-IN')} (${recPct}%)`}
          pct={recPct}
          stroke="#10b981"
        />
        <RingCard
          label="Net Profit Gauge"
          valueText={`INR ${profit.toLocaleString('en-IN')}`}
          subText={`Margin ${profitPct}% | Exp INR ${exp.toLocaleString('en-IN')}`}
          pct={profitPct}
          stroke="#2563eb"
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-600">
            <span>Billed vs Collected vs Expense</span>
            <span className="font-mono text-emerald-700">{recPct}% rec</span>
          </div>
          <svg viewBox="0 0 300 56" className="w-full h-14" role="img" aria-label="Billed vs collected vs expense">
            <rect x="0" y="6" width="300" height="12" rx="6" fill="#f4f4f5" />
            <rect x="0" y="6" width={Math.max(6, (recPct / 100) * 300)} height="12" rx="6" fill="#10b981" />
            <rect x="0" y="28" width="300" height="10" rx="5" fill="#f4f4f5" />
            <rect x="0" y="28" width={Math.max(4, (expPct / 100) * 300)} height="10" rx="5" fill="#f59e0b" />
            <text x="0" y="53" fontSize="10" fill="#52525b">Collected: {recPct}% | Expense: {expPct}%</text>
          </svg>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-600">
            <span>Group Turnover Share</span>
            <span className="font-mono text-zinc-900">{sharePct}%</span>
          </div>
          <svg viewBox="0 0 300 56" className="w-full h-14" role="img" aria-label="Group turnover share">
            <rect x="0" y="10" width="300" height="14" rx="7" fill="#e4e4e7" />
            <rect x="0" y="10" width={Math.max(8, (sharePct / 100) * 300)} height="14" rx="7" fill="#0f172a" />
            <text x="0" y="44" fontSize="10" fill="#52525b">Division vs Group Total</text>
          </svg>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-600">
            <span>Drilling Efficiency</span>
            <span className="font-mono text-blue-700">{ft.toLocaleString('en-IN')} FT</span>
          </div>
          <svg viewBox="0 0 300 56" className="w-full h-14" role="img" aria-label="Drilling efficiency">
            {bars.map((h, idx) => (
              <rect
                key={idx}
                x={idx * 42}
                y={54 - h}
                width="26"
                height={h}
                rx="4"
                fill={idx === 5 ? '#2563eb' : '#cbd5e1'}
              />
            ))}
          </svg>
          <div className="text-[11px] text-zinc-500 font-mono">Avg Realization: INR {avgPerFt.toLocaleString('en-IN')}/ft</div>
        </div>
      </div>
    </div>
  );
}