import React, { useMemo, useState } from 'react';

export function SkoteBarChart({ data = [42, 58, 65, 51, 79, 88], height = 54, color = '#556ee6' }) {
  const maxVal = Math.max(...data, 1);
  return (
    <div className="flex items-end justify-between gap-1.5 w-full select-none" style={{ height: `${height}px` }}>
      {data.map((val, idx) => {
        const pct = Math.max(12, Math.round((Number(val) / maxVal) * 100));
        return (
          <div key={idx} className="flex-1 h-full flex items-end group" title={`Period ${idx + 1}: ${val}`}>
            <div
              className="w-full rounded-t transition-all duration-300 group-hover:opacity-85"
              style={{
                height: `${pct}%`,
                backgroundColor: idx % 2 === 0 ? color : '#34c38f',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export function SkoteSparkline({ data = [12, 19, 15, 25, 22, 30], stroke = '#556ee6', height = 44 }) {
  const width = 140;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const points = data
    .map((d, i) => {
      const x = (i / Math.max(data.length - 1, 1)) * (width - 8) + 4;
      const y = height - 6 - ((d - min) / span) * (height - 12);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible" style={{ height: `${height}px` }}>
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function SkoteRadialRing({ percentage = 75, color = '#556ee6', size = 54, label = '' }) {
  const clamped = Math.max(0, Math.min(100, Number(percentage) || 0));
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="inline-flex items-center gap-2.5">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="transparent" stroke="#eff2f7" strokeWidth={strokeWidth} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <span className="absolute text-[11px] font-bold text-slate-700 num-tabular">{clamped}%</span>
      </div>
      {label ? <span className="text-xs font-medium text-slate-500">{label}</span> : null}
    </div>
  );
}

export function SkoteToggle({ checked = false, onChange, label, description }) {
  return (
    <label className="flex items-start justify-between gap-3 cursor-pointer select-none py-1">
      <div>
        {label ? <div className="text-sm font-semibold text-slate-700">{label}</div> : null}
        {description ? <div className="text-xs text-slate-500 mt-0.5">{description}</div> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        data-checked={checked ? 'true' : 'false'}
        onClick={() => onChange && onChange(!checked)}
        className="skote-toggle shrink-0 mt-0.5"
      >
        <span className="skote-toggle-thumb" />
      </button>
    </label>
  );
}

export function SkoteCheckbox({ checked = false, onChange, label, className = '' }) {
  return (
    <label className={`inline-flex items-center gap-2 cursor-pointer select-none text-sm text-slate-700 ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange && onChange(e.target.checked)}
        className="skote-checkbox rounded border-slate-300"
      />
      {label ? <span>{label}</span> : null}
    </label>
  );
}

export function SkoteRadioGroup({ name, value, onChange, options = [], inline = true }) {
  return (
    <div className={`flex ${inline ? 'flex-wrap items-center gap-3' : 'flex-col gap-2'}`}>
      {options.map((opt) => {
        const val = typeof opt === 'string' ? opt : opt.value;
        const lbl = typeof opt === 'string' ? opt : opt.label;
        const active = value === val;
        return (
          <label
            key={val}
            className={`inline-flex items-center gap-2 cursor-pointer select-none px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors ${
              active
                ? 'border-[#556ee6] bg-[#556ee6]/10 text-[#556ee6]'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={val}
              checked={active}
              onChange={() => onChange && onChange(val)}
              className="skote-radio"
            />
            <span>{lbl}</span>
          </label>
        );
      })}
    </div>
  );
}

export function SkoteDetailModal({ open, onClose, title, subtitle, badge, children, maxWidth = 'max-w-2xl' }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidth} bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden animate-skote-modal`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-100 bg-slate-50/70">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-base font-bold text-slate-800">{title}</h3>
              {badge ? (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold badge-soft-primary">{badge}</span>
              ) : null}
            </div>
            {subtitle ? <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>
        <div className="p-5 max-h-[78vh] overflow-y-auto">{children}</div>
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
  emptyMessage = 'No matching records found.',
}) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [sortKey, setSortKey] = useState(columns[0]?.key || null);
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  const handleSort = (key) => {
    if (!key) return;
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = rows.filter((row, idx) => {
      if (filterField && activeFilter !== 'ALL') {
        if (String(row[filterField] ?? '').toLowerCase() !== String(activeFilter).toLowerCase()) return false;
      }
      if (!q) return true;
      const keys = searchKeys.length > 0 ? searchKeys : columns.map((c) => c.key);
      const haystack = keys.map((k) => String(row[k] ?? '')).join(' ').toLowerCase();
      return haystack.includes(q) || String(idx + 1).includes(q);
    });

    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const numA = Number(String(av ?? '').replace(/[^0-9.-]+/g, ''));
      const numB = Number(String(bv ?? '').replace(/[^0-9.-]+/g, ''));
      let cmp = 0;
      if (!Number.isNaN(numA) && !Number.isNaN(numB) && String(av ?? '').trim() !== '' && String(bv ?? '').trim() !== '') {
        cmp = numA - numB;
      } else {
        cmp = String(av ?? '').localeCompare(String(bv ?? ''));
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rows, query, activeFilter, filterField, searchKeys, columns, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filteredAndSorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const visibleIds = pageRows.map((r, i) => r.id ?? `${currentPage}-${i}`);
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search party, bill, amount..."
              className="pl-3 pr-7 py-1.5 text-xs border border-slate-200 rounded-md bg-slate-50 focus:bg-white focus:outline-none focus:border-[#556ee6] w-56 transition-colors"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            ) : null}
          </div>

          {filterOptions.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {filterOptions.map((opt) => {
                const value = typeof opt === 'string' ? opt : opt.value;
                const label = typeof opt === 'string' ? opt : opt.label;
                const active = activeFilter === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setActiveFilter(value);
                      setPage(1);
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'bg-[#556ee6] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {selectedIds.length > 0 ? (
          <div className="text-xs font-semibold text-[#556ee6] bg-[#556ee6]/10 px-3 py-1 rounded-md num-tabular">
            {selectedIds.length} selected
          </div>
        ) : null}
      </div>

      <div className="overflow-x-auto border border-slate-100 rounded-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-3 w-9">
                <input type="checkbox" checked={allVisibleSelected} onChange={toggleSelectAll} className="skote-checkbox rounded" />
              </th>
              {columns.map((col) => {
                const isSorted = sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    onClick={() => col.sortable !== false && handleSort(col.key)}
                    className={`py-3 px-3 select-none ${col.sortable !== false ? 'cursor-pointer hover:text-slate-800' : ''} ${
                      col.align === 'right' ? 'text-right' : ''
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <span>{col.label}</span>
                      {col.sortable !== false ? (
                        <span className="text-[10px] opacity-70">{isSorted ? (sortDir === 'asc' ? '▲' : '▼') : '⇅'}</span>
                      ) : null}
                    </span>
                  </th>
                );
              })}
              {onRowInspect ? <th className="py-3 px-3 text-right">Details</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (onRowInspect ? 2 : 1)} className="py-8 text-center text-slate-400 font-medium">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              pageRows.map((row, idx) => {
                const rowId = row.id ?? `${currentPage}-${idx}`;
                const checked = selectedIds.includes(rowId);
                return (
                  <tr
                    key={rowId}
                    className={`transition-colors hover:bg-[#556ee6]/[0.03] ${checked ? 'bg-[#556ee6]/[0.05]' : 'bg-white'}`}
                  >
                    <td className="py-3 px-3">
                      <input type="checkbox" checked={checked} onChange={() => toggleSelectRow(rowId)} className="skote-checkbox rounded" />
                    </td>
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`py-3 px-3 ${col.align === 'right' ? 'text-right' : ''} ${
                          col.numeric ? 'num-tabular font-semibold' : ''
                        }`}
                      >
                        {col.render ? col.render(row) : row[col.key] ?? '—'}
                      </td>
                    ))}
                    {onRowInspect ? (
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => onRowInspect(row)}
                          className="px-3 py-1 rounded-full bg-[#556ee6] hover:bg-[#485ec4] text-white text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          View Details
                        </button>
                      </td>
                    ) : null}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 pt-1">
        <div className="num-tabular">
          Showing{' '}
          <span className="font-semibold text-slate-700">
            {filteredAndSorted.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
          </span>{' '}
          to{' '}
          <span className="font-semibold text-slate-700">
            {Math.min(currentPage * pageSize, filteredAndSorted.length)}
          </span>{' '}
          of <span className="font-semibold text-slate-700">{filteredAndSorted.length}</span> entries
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-2.5 py-1 rounded border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50 font-medium"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
            <button
              key={pg}
              type="button"
              onClick={() => setPage(pg)}
              className={`w-7 h-7 rounded text-xs font-semibold num-tabular transition-colors ${
                pg === currentPage ? 'bg-[#556ee6] text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {pg}
            </button>
          ))}
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-2.5 py-1 rounded border border-slate-200 bg-white disabled:opacity-40 hover:bg-slate-50 font-medium"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
