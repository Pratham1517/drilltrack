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
        <div style={{ padding: '10px 14px', borderRadius: '12px', background: '#fef3c7', color: '#92400e', fontSize: '12px' }}>
          Visuals paused safely.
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
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (safePct / 100) * circ;
  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e4e4e7',
      borderRadius: '16px',
      padding: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      overflow: 'hidden',
      minWidth: 0
    }}>
      <div style={{ position: 'relative', width: '68px', height: '68px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 72 72" style={{ width: '68px', height: '68px', transform: 'rotate(-90deg)' }}>
          <circle cx="36" cy="36" r={r} fill="none" stroke="#e4e4e7" strokeWidth="6" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={accentHex} strokeWidth="6" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dashOffset} />
        </svg>
        <span style={{ position: 'absolute', fontSize: '11px', fontWeight: 800, color: '#18181b' }}>{safePct}%</span>
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#a16207', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
        <div style={{ fontSize: '15px', fontWeight: 800, color: '#18181b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{formatINR(amount)}</div>
        <div style={{ fontSize: '10px', color: '#71717a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{subtitle}</div>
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
  const bars = [20, 28, 24, 34, 30, 40, 35];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', minWidth: 0 }}>
      <DonutGauge title="Turnover Recovery" amount={b} subtitle={`Collected ${formatINR(col)} (${recPct}%)`} pct={recPct} accentHex="#10b981" />
      <DonutGauge title="Net Profit Ring" amount={profit} subtitle={`Margin ${profitPct}% · Exp ${formatINR(exp)}`} pct={profitPct} accentHex="#d4a024" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
        <div style={{ background: '#ffffff', border: '1px solid #e4e4e7', borderRadius: '14px', padding: '10px', minWidth: 0 }}>
          <div style={{ fontSize: '10px', fontWeight: 700, color: '#18181b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Collection vs Exp</div>
          <div style={{ fontSize: '12px', fontWeight: 800, color: '#059669', marginTop: '2px' }}>{recPct}%</div>
          <div style={{ height: '6px', background: '#e4e4e7', borderRadius: '99px', marginTop: '6px', overflow: 'hidden' }}>
            <div style={{ width: `${recPct}%`, height: '100%', background: '#10b981' }} />
          </div>
          <div style={{ fontSize: '9px', color: '#71717a', marginTop: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Exp: {formatINR(exp)}</div>
        </div>
        <div style={{ background: '#ffffff', border: '1px solid #e4e4e7', borderRadius: '14px', padding: '10px', minWidth: 0 }}>
          <div style={{ fontSize: '10px', fontWeight: 700, color: '#18181b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Group Share</div>
          <div style={{ fontSize: '12px', fontWeight: 800, color: '#b45309', marginTop: '2px' }}>{sharePct}%</div>
          <div style={{ height: '6px', background: '#e4e4e7', borderRadius: '99px', marginTop: '6px', overflow: 'hidden' }}>
            <div style={{ width: `${sharePct}%`, height: '100%', background: '#d4a024' }} />
          </div>
          <div style={{ fontSize: '9px', color: '#71717a', marginTop: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Group: {formatINR(grp)}</div>
        </div>
        <div style={{ background: '#ffffff', border: '1px solid #e4e4e7', borderRadius: '14px', padding: '10px', minWidth: 0 }}>
          <div style={{ fontSize: '10px', fontWeight: 700, color: '#18181b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Drilling</div>
          <div style={{ fontSize: '12px', fontWeight: 800, color: '#0284c7', marginTop: '2px' }}>{ft.toLocaleString('en-IN')} FT</div>
          <svg viewBox="0 0 140 28" style={{ width: '100%', height: '24px', marginTop: '4px' }}>
            {bars.map((h, i) => (
              <rect key={i} x={i * 20} y={28 - h * 0.65} width="13" height={h * 0.65} rx="2" fill={i === 5 ? '#0284c7' : '#cbd5e1'} />
            ))}
          </svg>
          <div style={{ fontSize: '9px', color: '#71717a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Avg: {formatINR(avgPerFt)}/ft</div>
        </div>
      </div>
    </div>
  );
}