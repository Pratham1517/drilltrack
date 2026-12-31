import React, { useMemo, useState } from 'react';

export function SkoteHeroAreaChart({
  primary = [38, 52, 49, 68, 76, 92, 86, 104, 98, 118, 112, 134],
  secondary = [24, 31, 35, 42, 46, 54, 51, 63, 59, 69, 67, 79],
  labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  height = 220,
}) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const w = 680;
  const padL = 12;
  const padR = 12;
  const padT = 18;
  const padB = 28;
  const maxVal = Math.max(...primary, ...secondary, 1);

  const toPt = (val, i, total) => {
    const x = padL + (i / Math.max(total - 1, 1)) * (w - padL - padR);
    const y = padT + (1 - val / maxVal) * (height - padT - padB);
    return [x, y];
  };

  const makePath = (arr) =>
    arr
      .map((v, i) => {
        const [x, y] = toPt(v, i, arr.length);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  const areaPath = (arr) => {
    const baseY = height - padB;
    const first = toPt(arr[0], 0, arr.length);
    const last = toPt(arr[arr.length - 1], arr.length - 1, arr.length);
    return `${makePath(arr)} L ${last[0].toFixed(1)} ${baseY} L ${first[0].toFixed(1)} ${baseY} Z`;
  };

  const activeI = hoverIdx ?? primary.length - 1;
  const [ax, ay] = toPt(primary[activeI] ?? 0, activeI, primary.length);

  return (
    <div className="relative select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-[#556ee6]" />
            Gross Billing (₹L)
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
            <span className="w-2.5 h-2.5 rounded-full bg-[#12b886]" />
            Realized Cashflow
          </span>
        </div>
        <div className="text-xs font-bold text-[#4258c9] bg-[#556ee6]/10 px-2.5 py-1 rounded-full num-tabular">
          {labels[activeI]}: ? {primary[activeI]}L billed · ? {secondary[activeI]}L settled
        </div>
      </div>

      <svg
        viewBox={`0 0 ${w} ${height}`}
        className="w-full overflow-visible"
        style={{ height }}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="dtAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#556ee6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#556ee6" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((r) => {
          const gy = padT + (1 - r) * (height - padT - padB);
          return <line key={r} x1={padL} x2={w - padR} y1={gy} y2={gy} stroke="#e9eef6" strokeDasharray="4 4" />;
        })}

        <path d={areaPath(primary)} fill="url(#dtAreaGrad)" />
        <path d={makePath(secondary)} fill="none" stroke="#12b886" strokeWidth="2.2" strokeDasharray="5 4" />
        <path d={makePath(primary)} fill="none" stroke="#556ee6" strokeWidth="3" strokeLinecap="round" />

        <line x1={ax} x2={ax} y1={padT} y2={height - padB} stroke="#556ee6" strokeOpacity="0.35" strokeDasharray="3 3" />
        <circle cx={ax} cy={ay} r="5.5" fill="#556ee6" stroke="#fff" strokeWidth="2.5" />

        {primary.map((_, i) => {
          const [x] = toPt(primary[i], i, primary.length);
          const colW = (w - padL - padR) / primary.length;
          return (
            <g key={i}>
              <text
                x={x}
                y={height - 6}
                textAnchor="middle"
                className="fill-slate-400 text-[10px] font-semibold"
              >
                {labels[i]}
              </text>
              <rect
                x={x - colW / 2}
                y={0}
                width={colW}
                height={height}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(i)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SkoteBarChart({ data = [42, 58, 65, 51, 79, 88], height = 46, color = '#556ee6' }) {
  const maxVal = Math.max(...data, 1);
  return (
    <div className="flex items-end gap-1.5 w-full select-none" style={{ height }}>
      {data.map((val, i) => (
        <div key={i} className="flex-1 h-full flex items-end rounded-sm bg-slate-100/80 overflow-hidden">
          <div
            className="w-full rounded-t transition-all duration-300"
            style={{
              height: `${Math.max(14, Math.round((Number(val) / maxVal) * 100))}%`,
              background: i === data.length - 1 ? '#12b886' : color,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export function SkoteSparkline({ data = [12, 19, 15, 25, 22, 30], stroke = '#12b886', height = 42 }) {
  const width = 160;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const pts = data
    .map((d, i) => {
      const x = 4 + (i / Math.max(data.length - 1, 1)) * (width - 8);
      const y = height - 6 - ((d - min) / span) * (height - 12);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }}>
      <polyline fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={pts} />
    </svg>
  );
}

export function SkoteRadialRing({ percentage = 75, color = '#556ee6', size = 48 }) {
  const clamped = Math.max(0, Math.min(100, Number(percentage) || 0));
  const sw = 5.5;
  const r = (size - sw) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e9eef6" strokeWidth={sw} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeDasharray={c}
          strokeDashoffset={c - (clamped / 100) * c}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-[10px] font-extrabold text-slate-700 num-tabular">{clamped}%</span>
    </div>
  );
}

export function SkoteToggle({ checked = false, onChange, label, description }) {
  return (
    <label className="flex items-start justify-between gap-3 cursor-pointer py-1">
      <div>
        {label ? <div className="text-sm font-semibold text-slate-800">{label}</div> : null}
        {description ? <div className="text-xs text-slate-500 mt-0.5">{description}</div> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        data-checked={checked ? 'true' : 'false'}
        onClick={() => onChange && onChange(!checked)}
        className="skote-toggle shrink-0"
      >
        <span className="skote-toggle-thumb" />
      </button>
    </label>
  );
}

export function SkoteCheckbox({ checked = false, onChange, label }) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
      <input type="checkbox" checked={checked} onChange={(e) => onChange && onChange(e.target.checked)} className="skote-checkbox rounded" />
      {label ? <span>{label}</span> : null}
    </label>
  );
}

export function SkoteRadioGroup({ name, value, onChange, options = [] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const v = typeof opt === 'string' ? opt : opt.value;
        const l = typeof opt === 'string' ? opt : opt.label;
        const active = value === v;
        return (
          <label
            key={v}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
              active ? 'border-[#556ee6] bg-[#556ee6]/10 text-[#4258c9]' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <input type="radio" name={name} checked={active} onChange={() => onChange && onChange(v)} className="skote-radio" />
            <span>{l}</span>
          </label>
        );
      })}
    </div>
  );
}

export function SkoteDrawer({ open, onClose, title, subtitle, badge, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col dt-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between gap-3 bg-slate-50/80">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
              {badge ? <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold badge-soft-primary">{badge}</span> : null}
            </div>
            {subtitle ? <p className="text-xs text-slate-500 mt-1">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-200/70 text-slate-500 font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

export function SkoteDetailModal({ open, onClose, title, subtitle, badge, children, maxWidth = 'max-w-xl' }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-[2px] p-4" onClick={onClose}>
      <div className={`w-full ${maxWidth} bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden dt-pop-in`} onClick={(e) => e.stopPropagation()}>
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-900">{title}</h3>
              {badge ? <span className="px-2 py-0.5 rounded-full text-[10px] font-bold badge-soft-primary">{badge}</span> : null}
            </div>
            {subtitle ? <p className="text-xs text-slate-500">{subtitle}</p> : null}
          </div>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-200/70 text-slate-500 cursor-pointer">✕</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function SkoteDataTable({
  rows = [],
  columns = [],
  searchKeys = [],
  filterField = null,
  filterOptions = [],
  pageSize = 6,
  onRowInspect,
}) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [sortKey, setSortKey] = useState(columns[0]?.key || null);
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);

  const handleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  const processed = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = rows.filter((r, i) => {
      if (filterField && activeFilter !== 'ALL' && String(r[filterField]).toLowerCase() !== String(activeFilter).toLowerCase()) return false;
      if (!q) return true;
      const keys = searchKeys.length ? searchKeys : columns.map((c) => c.key);
      return keys.map((k) => String(r[k] ?? '')).join(' ').toLowerCase().includes(q) || String(i + 1).includes(q);
    });
    if (!sortKey) return list;
    return [...list].sort((a, b) => {
      const nA = Number(String(a[sortKey] ?? '').replace(/[^0-9.-]+/g, ''));
      const nB = Number(String(b[sortKey] ?? '').replace(/[^0-9.-]+/g, ''));
      const cmp = !Number.isNaN(nA) && !Number.isNaN(nB) && String(a[sortKey] ?? '').trim() !== ''
        ? nA - nB
        : String(a[sortKey] ?? '').localeCompare(String(b[sortKey] ?? ''));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rows, query, activeFilter, filterField, searchKeys, columns, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(processed.length / pageSize));
  const cur = Math.min(page, totalPages);
  const slice = processed.slice((cur - 1) * pageSize, cur * pageSize);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search party, invoice, mode..."
            className="px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:border-[#556ee6] w-60"
          />
          {filterOptions.map((o) => {
            const val = typeof o === 'string' ? o : o.value;
            const lbl = typeof o === 'string' ? o : o.label;
            const active = activeFilter === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => { setActiveFilter(val); setPage(1); }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  active ? 'bg-[#151b2b] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {lbl}
              </button>
            );
          })}
        </div>
        {selected.length > 0 ? (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#556ee6]/10 text-[#4258c9] text-xs font-bold num-tabular">
            <span>{selected.length} selected</span>
            <button type="button" onClick={() => setSelected([])} className="underline cursor-pointer">Clear</button>
          </div>
        ) : null}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200/80">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-slate-50/95 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="py-3 px-3 w-9">
                <input
                  type="checkbox"
                  className="skote-checkbox rounded"
                  checked={slice.length > 0 && slice.every((r, i) => selected.includes(r.id ?? `${cur}-${i}`))}
                  onChange={(e) => {
                    const ids = slice.map((r, i) => r.id ?? `${cur}-${i}`);
                    setSelected(e.target.checked ? Array.from(new Set([...selected, ...ids])) : selected.filter((x) => !ids.includes(x)));
                  }}
                />
              </th>
              {columns.map((c) => (
                <th key={c.key} onClick={() => handleSort(c.key)} className="py-3 px-3 cursor-pointer hover:text-slate-900 select-none">
                  {c.label} <span className="text-[10px] opacity-60">{sortKey === c.key ? (sortDir === 'asc' ? '▲' : '▼') : '⇅'}</span>
                </th>
              ))}
              {onRowInspect ? <th className="py-3 px-3 text-right">Action</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs bg-white">
            {slice.length === 0 ? (
              <tr><td colSpan={columns.length + 2} className="py-8 text-center text-slate-400">No matching records.</td></tr>
            ) : slice.map((row, i) => {
              const id = row.id ?? `${cur}-${i}`;
              const isSel = selected.includes(id);
              return (
                <tr key={id} className={`hover:bg-[#556ee6]/[0.04] transition-colors ${isSel ? 'bg-[#556ee6]/[0.07]' : ''}`}>
                  <td className="py-3 px-3">
                    <input type="checkbox" className="skote-checkbox rounded" checked={isSel} onChange={() => setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))} />
                  </td>
                  {columns.map((c) => (
                    <td key={c.key} className={`py-3 px-3 ${c.numeric ? 'num-tabular font-bold text-slate-800' : 'text-slate-600'}`}>
                      {c.render ? c.render(row) : row[c.key] ?? '—'}
                    </td>
                  ))}
                  {onRowInspect ? (
                    <td className="py-3 px-3 text-right">
                      <button type="button" onClick={() => onRowInspect(row)} className="px-3 py-1 rounded-lg bg-[#151b2b] hover:bg-[#556ee6] text-white text-[11px] font-bold transition-colors cursor-pointer">
                        Inspect
                      </button>
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 num-tabular">
        <span>{processed.length} total records · Page {cur} of {totalPages}</span>
        <div className="flex gap-1">
          <button type="button" disabled={cur <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 rounded-lg border border-slate-200 bg-white disabled:opacity-40 cursor-pointer">Prev</button>
          <button type="button" disabled={cur >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1 rounded-lg border border-slate-200 bg-white disabled:opacity-40 cursor-pointer">Next</button>
        </div>
      </div>
    </div>
  );
}
