import { DrilltrackFieldPages } from './DrilltrackFieldPages';
import React, { useEffect, useMemo, useState } from 'react';
const STORAGE_KEY = 'drilltrack_sec20_24_telemetry_v1';
const DEFAULT_SEC_SERIES = {
  20: [12, 18, 15, 22, 26, 24],
  21: [80, 86, 84, 92, 95, 98],
  22: [90, 90, 95, 95, 100, 100],
  23: [5, 4, 3, 2, 1, 0],
  24: [70, 75, 82, 88, 94, 100],
};
function MiniBarGraph({ values, color = '#d97706' }) {
  const safe = Array.isArray(values) && values.length ? values : [1, 2, 3];
  const max = Math.max(1, ...safe.map((n) => Number(n) || 0));
  return (
    <svg viewBox="0 0 180 54" className="w-full h-14">
      <line x1="0" y1="48" x2="180" y2="48" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      {safe.map((v, idx) => {
        const h = Math.max(4, Math.round((Number(v || 0) / max) * 40));
        const x = idx * 30 + 6;
        return <rect key={idx} x={x} y={48 - h} width="18" height={h} rx="3" fill={color} />;
      })}
    </svg>
  );
}
function MiniLineGraph({ values, stroke = '#10b981' }) {
  const safe = Array.isArray(values) && values.length > 1 ? values : [10, 20];
  const max = Math.max(1, ...safe.map((n) => Number(n) || 0));
  const step = 170 / (safe.length - 1);
  const pts = safe
    .map((v, i) => {
      const x = 5 + i * step;
      const y = 46 - Math.round((Number(v || 0) / max) * 38);
      return `${x},${y}`;
    })
    .join(' ');
  return (
    <svg viewBox="0 0 180 54" className="w-full h-14">
      <line x1="0" y1="48" x2="180" y2="48" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      <polyline fill="none" stroke={stroke} strokeWidth="2.5" points={pts} />
    </svg>
  );
}
export function OverviewSections24(props) {
  const {
    ui,
    corp = 'NTC',
    todayIso = '',
    currentComp,
    currentBank,
    totalBilled = 0,
    totalReceived = 0,
    totalDue = 0,
    totalExpensesAll = 0,
    netProfit = 0,
    profitMargin = 0,
    totalFootage = 0,
    groupTotalBilled = 0,
    groupTotalDue = 0,
    collectionPercent = 0,
    todayBilled = 0,
    corpInvoices = [],
    corpQuotes = [],
    corpVendors = [],
    corpPurchases = [],
    rigsList = [],
    stockList = [],
    leads = [],
    maintenanceMode = false,
    authRole = 'Admin',
    setActiveNav,
  } = props;
  const [selectedSec, setSelectedSec] = useState(20);
  const [entryValue, setEntryValue] = useState('');
  const [entryNote, setEntryNote] = useState('');
  const [telemetry, setTelemetry] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT_SEC_SERIES, ...JSON.parse(raw) } : DEFAULT_SEC_SERIES;
    } catch {
      return DEFAULT_SEC_SERIES;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(telemetry));
    } catch {
      // ignore storage quota errors
    }
  }, [telemetry]);
  const sections = useMemo(() => {
    const billsCount = Array.isArray(corpInvoices) ? corpInvoices.length : 0;
    const quotesCount = Array.isArray(corpQuotes) ? corpQuotes.length : 0;
    const vendorsCount = Array.isArray(corpVendors) ? corpVendors.length : 0;
    const purchasesCount = Array.isArray(corpPurchases) ? corpPurchases.length : 0;
    const rigsCount = Array.isArray(rigsList) ? rigsList.length : 0;
    const stockCount = Array.isArray(stockList) ? stockList.length : 0;
    const leadsCount = Array.isArray(leads) ? leads.filter((l) => !l.corp || l.corp === corp).length : 0;
    const baseSeries = [
      Math.max(10, Math.round(Number(totalBilled || 0) / 50000)),
      Math.max(8, Math.round(Number(totalReceived || 0) / 50000)),
      Math.max(4, Math.round(Number(totalDue || 0) / 50000)),
      Math.max(5, Math.round(Number(totalExpensesAll || 0) / 25000)),
      Math.max(6, Math.round(Number(netProfit || 0) / 50000)),
      Math.max(10, Number(collectionPercent || 0)),
    ];
    const defs = [
      { id: 1, title: 'Billed Turnover', metric: `₹${Number(totalBilled || 0).toLocaleString('en-IN')}`, nav: 'bills', kind: 'bar', color: '#6366f1' },
      { id: 2, title: 'Received Payments', metric: `₹${Number(totalReceived || 0).toLocaleString('en-IN')}`, nav: 'parties', kind: 'line', color: '#10b981' },
      { id: 3, title: 'Pending Due', metric: `₹${Number(totalDue || 0).toLocaleString('en-IN')}`, nav: 'parties', kind: 'bar', color: '#f43f5e' },
      { id: 4, title: 'Site Expenses', metric: `₹${Number(totalExpensesAll || 0).toLocaleString('en-IN')}`, nav: 'overview', kind: 'bar', color: '#f59e0b' },
      { id: 5, title: 'Net Profit', metric: `₹${Number(netProfit || 0).toLocaleString('en-IN')}`, nav: 'overview', kind: 'line', color: '#059669' },
      { id: 6, title: 'Profit Margin', metric: `${profitMargin}%`, nav: 'overview', kind: 'line', color: '#0ea5e9' },
      { id: 7, title: 'Drilled Footage', metric: `${Number(totalFootage || 0).toLocaleString('en-IN')} FT`, nav: 'rigs', kind: 'bar', color: '#0284c7' },
      { id: 8, title: 'Group Billed', metric: `₹${Number(groupTotalBilled || 0).toLocaleString('en-IN')}`, nav: 'overview', kind: 'line', color: '#4f46e5' },
      { id: 9, title: 'Group Due', metric: `₹${Number(groupTotalDue || 0).toLocaleString('en-IN')}`, nav: 'parties', kind: 'bar', color: '#e11d48' },
      { id: 10, title: 'Collection Ratio', metric: `${collectionPercent}%`, nav: 'bills', kind: 'line', color: '#10b981' },
      { id: 11, title: 'Today Billed', metric: `₹${Number(todayBilled || 0).toLocaleString('en-IN')}`, nav: 'bills', kind: 'bar', color: '#8b5cf6' },
      { id: 12, title: 'Active Bills', metric: `${billsCount} Bills`, nav: 'bills', kind: 'bar', color: '#6366f1' },
      { id: 13, title: 'Quotations & BOQ', metric: `${quotesCount} Quotes`, nav: 'quotations', kind: 'line', color: '#d97706' },
      { id: 14, title: 'Leads & AI', metric: `${leadsCount} Leads`, nav: 'leads', kind: 'bar', color: '#06b6d4' },
      { id: 15, title: 'Vendors', metric: `${vendorsCount} Vendors`, nav: 'vendors', kind: 'bar', color: '#f97316' },
      { id: 16, title: 'Purchases', metric: `${purchasesCount} Logs`, nav: 'purchases', kind: 'line', color: '#eab308' },
      { id: 17, title: 'Active Rigs', metric: `${rigsCount} Rigs`, nav: 'rigs', kind: 'bar', color: '#14b8a6' },
      { id: 18, title: 'Casing Stock', metric: `${stockCount} SKUs`, nav: 'purchases', kind: 'line', color: '#3b82f6' },
      { id: 19, title: 'Bank Settlement', metric: currentBank?.bankName || 'HDFC Bank', nav: 'overview', kind: 'line', color: '#22c55e' },
      { id: 20, title: 'PIN & Security Graph', metric: 'Guarded', nav: 'overview', kind: 'line', color: '#d97706' },
      { id: 21, title: 'Cloud Sync Trend', metric: 'Live', nav: 'overview', kind: 'line', color: '#10b981' },
      { id: 22, title: 'Maintenance Guard', metric: maintenanceMode ? 'ON' : 'OFF', nav: 'overview', kind: 'bar', color: '#f43f5e' },
      { id: 23, title: 'Role Escalations', metric: authRole || 'Admin', nav: 'overview', kind: 'bar', color: '#6366f1' },
      { id: 24, title: 'Authority Sign-Off', metric: 'Pratham Patel', nav: 'overview', kind: 'line', color: '#eab308' },
    ];
    return defs.map((d) => ({
      ...d,
      series: Array.isArray(telemetry[d.id]) ? telemetry[d.id] : baseSeries,
    }));
  }, [
    corp, corpInvoices, corpQuotes, corpVendors, corpPurchases, rigsList, stockList, leads,
    currentBank, totalBilled, totalReceived, totalDue, totalExpensesAll, netProfit, profitMargin,
    totalFootage, groupTotalBilled, groupTotalDue, collectionPercent, todayBilled,
    maintenanceMode, authRole, telemetry,
  ]);
  const activeSection = sections.find((s) => s.id === selectedSec) || sections[19];
  const handleSaveTelemetry = (e) => {
    e.preventDefault();
    const num = Number(entryValue);
    if (Number.isNaN(num)) return;
    setTelemetry((prev) => {
      const current = Array.isArray(prev[selectedSec]) ? prev[selectedSec] : [0];
      return { ...prev, [selectedSec]: [...current.slice(-5), num] };
    });
    setEntryValue('');
    setEntryNote('');
  };
  return (
    <div className="space-y-5">
      <section className={`rounded-2xl p-4 border border-amber-500/25 flex flex-wrap items-center justify-between gap-3 ${ui.cardBg}`}>
        <div>
          <p className="text-[11px] font-mono-num uppercase text-amber-500 font-bold">
            24-Module Visual Telemetry • {corp} • {todayIso}
          </p>
          <h2 className="font-display font-bold text-base">
            {currentComp?.name || 'Narnarayan Tubewell Company'} — Charts &amp; Graphs
          </h2>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="px-3 py-1.5 rounded-xl bg-[#121214] text-[#F5DC8B] text-xs font-bold"
        >
          Print Graphs
        </button>
      </section>
      <section className={`rounded-2xl p-4 border border-amber-500/30 space-y-3 ${ui.cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-mono-num text-amber-500 font-bold">
              ACTIVE GRAPH • SEC {String(activeSection.id).padStart(2, '0')}
            </p>
            <h3 className="font-bold text-sm">
              {activeSection.title} — {activeSection.metric}
            </h3>
          </div>
          {activeSection.nav !== 'overview' && typeof setActiveNav === 'function' && (
            <button
              type="button"
              onClick={() => setActiveNav(activeSection.nav)}
              className="px-3 py-1 rounded-lg bg-amber-500 text-zinc-950 text-xs font-bold"
            >
              Open {activeSection.nav}
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-center">
          <div className="lg:col-span-2">
            {activeSection.kind === 'line' ? (
              <MiniLineGraph values={activeSection.series} stroke={activeSection.color} />
            ) : (
              <MiniBarGraph values={activeSection.series} color={activeSection.color} />
            )}
          </div>
          <form onSubmit={handleSaveTelemetry} className="flex flex-col gap-2 text-xs">
            <input
              type="number"
              step="any"
              value={entryValue}
              onChange={(e) => setEntryValue(e.target.value)}
              placeholder={`Plot SEC ${String(selectedSec).padStart(2, '0')} value`}
              className={`p-2 rounded-lg border border-zinc-500/20 font-mono-num ${ui.innerBoxBg}`}
            />
            <div className="flex gap-2">
              <input
                value={entryNote}
                onChange={(e) => setEntryNote(e.target.value)}
                placeholder="Note (optional)"
                className={`flex-1 p-2 rounded-lg border border-zinc-500/20 ${ui.innerBoxBg}`}
              />
              <button type="submit" className="px-3 py-2 rounded-lg bg-emerald-600 text-white font-bold">
                Plot
              </button>
            </div>
          </form>
        </div>
      </section>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {sections.map((sec) => {
          const isSelected = sec.id === selectedSec;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSelectedSec(sec.id)}
              className={`text-left rounded-2xl p-3.5 border transition ${ui.cardBg} ${
                isSelected ? 'border-amber-500 ring-1 ring-amber-500/40' : 'border-zinc-500/15 hover:border-amber-500/40'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono-num">
                <span className="text-amber-500 font-bold">SEC {String(sec.id).padStart(2, '0')}</span>
                <span className="text-zinc-400">{sec.metric}</span>
              </div>
              <p className="font-bold text-xs mt-1">{sec.title}</p>
              <div className="mt-2">
                {sec.kind === 'line' ? (
                  <MiniLineGraph values={sec.series} stroke={sec.color} />
                ) : (
                  <MiniBarGraph values={sec.series} color={sec.color} />
                )}
              </div>
            </button>
          );
        })}
      </section>
      <DrilltrackFieldPages ui={ui} corp={corp} currentComp={currentComp} />
    </div>
  );
}