import React from 'react';
export function OverviewSections24({
  ui,
  corp,
  todayIso,
  currentComp,
  currentBank,
  totalBilled,
  totalReceived,
  totalDue,
  totalExpensesAll,
  netProfit,
  profitMargin,
  totalFootage,
  groupTotalBilled,
  groupTotalDue,
  collectionPercent,
  todayBilled,
  corpInvoices,
  corpQuotes,
  corpVendors,
  corpPurchases,
  rigsList,
  stockList,
  leads,
  maintenanceMode,
  authRole,
  quickAuditForm,
  setQuickAuditForm,
  quickAuditSaved,
  setQuickAuditSaved,
  setExpenses,
  setActiveNav,
}) {
  const rigsCount = Array.isArray(rigsList) ? rigsList.length : 0;
  const stockCount = Array.isArray(stockList) ? stockList.length : 0;
  const leadsCount = Array.isArray(leads) ? leads.filter((l) => !l.corp || l.corp === corp).length : 0;
  const purchaseSum = Array.isArray(corpPurchases)
    ? corpPurchases.reduce((s, p) => s + Number(p.amount || 0), 0)
    : 0;
  const exportAuditCsv = () => {
    const rows = [
      ['Section', 'Module', 'Division', 'Value'],
      ['SEC 01', 'Billed Turnover', corp, `INR ${Number(totalBilled || 0)}`],
      ['SEC 02', 'Received Payments', corp, `INR ${Number(totalReceived || 0)}`],
      ['SEC 03', 'Pending Due', corp, `INR ${Number(totalDue || 0)}`],
      ['SEC 04', 'Site Expenses', corp, `INR ${Number(totalExpensesAll || 0)}`],
      ['SEC 05', 'Net Pocket Profit', corp, `INR ${Number(netProfit || 0)}`],
      ['SEC 06', 'Drilled Footage', corp, `${Number(totalFootage || 0)} FT`],
      ['SEC 07', 'Group Billed', 'ALL', `INR ${Number(groupTotalBilled || 0)}`],
      ['SEC 08', 'Group Due', 'ALL', `INR ${Number(groupTotalDue || 0)}`],
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `drilltrack-${String(corp || 'ntc').toLowerCase()}-24sec-audit.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  const secCard =
    'rounded-2xl p-4 border border-amber-500/20 shadow-[0_8px_24px_-18px_rgba(18,18,20,0.45)] transition hover:border-amber-500/45';
  return (
    <div className="space-y-5">
      <section className={`rounded-2xl p-5 border border-amber-500/25 flex flex-wrap items-center justify-between gap-4 ${ui.cardBg}`}>
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-wider text-amber-500 font-bold">
            <span>Drilltrack Executive Suite</span>
            <span>•</span>
            <span>24-Section Audit Matrix</span>
          </div>
          <h1 className="font-display font-bold text-xl tracking-tight mt-1">
            {currentComp?.name || 'Narnarayan Tubewell Company'} Dashboard
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            {corp} • {currentComp?.hasGst ? `GSTIN: ${currentComp.gst}` : (currentComp?.badge || 'ERP')} • {todayIso}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num">
          <span className={`px-3 py-1.5 rounded-xl font-bold border border-zinc-500/15 ${ui.innerBoxBg}`}>
            Group: ₹{Number(groupTotalBilled || 0).toLocaleString('en-IN')}
          </span>
          <button
            type="button"
            onClick={exportAuditCsv}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-500"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-xl bg-[#121214] text-[#F5DC8B] font-bold border border-amber-500/30"
          >
            Print Audit
          </button>
        </div>
      </section>
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { code: 'SEC 01', label: 'Billed Turnover', val: `₹${Number(totalBilled || 0).toLocaleString('en-IN')}`, sub: `Collected: ₹${Number(totalReceived || 0).toLocaleString('en-IN')}`, tone: 'text-indigo-500' },
          { code: 'SEC 02', label: 'Site Expenses', val: `₹${Number(totalExpensesAll || 0).toLocaleString('en-IN')}`, sub: `Purchases: ₹${purchaseSum.toLocaleString('en-IN')}`, tone: 'text-amber-500' },
          { code: 'SEC 03', label: 'Net Pocket Profit', val: `₹${Number(netProfit || 0).toLocaleString('en-IN')}`, sub: `Margin: ${profitMargin}%`, tone: 'text-emerald-500' },
          { code: 'SEC 04', label: 'Drilled Footage', val: `${Number(totalFootage || 0).toLocaleString('en-IN')} FT`, sub: `${corpInvoices.length} Bills • ${corpQuotes.length} Quotes`, tone: 'text-sky-500' },
        ].map((k) => (
          <div key={k.code} className={`${secCard} ${ui.cardBg}`}>
            <div className="flex items-center justify-between text-[10px] font-mono-num text-amber-500 font-bold">
              <span>{k.code}</span>
              <span className="text-zinc-400">{corp}</span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">{k.label}</p>
            <p className={`text-xl font-extrabold font-mono-num mt-1 ${k.tone}`}>{k.val}</p>
            <p className="text-[11px] text-zinc-400 font-mono-num mt-1">{k.sub}</p>
          </div>
        ))}
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <section className={`${secCard} space-y-2.5 ${ui.cardBg}`}>
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-sm">SEC 05 • Division Ledger Bars</h2>
            <span className="text-[11px] font-mono-num text-zinc-400">{corp}</span>
          </div>
          {[
            { label: 'Billed', val: totalBilled, color: 'bg-indigo-500' },
            { label: 'Received', val: totalReceived, color: 'bg-emerald-500' },
            { label: 'Due', val: totalDue, color: 'bg-rose-500' },
            { label: 'Expenses', val: totalExpensesAll, color: 'bg-amber-500' },
          ].map((r) => {
            const pct = totalBilled > 0 ? Math.min(100, Math.round((Number(r.val || 0) / totalBilled) * 100)) : 0;
            return (
              <div key={r.label} className="space-y-1 text-xs">
                <div className="flex justify-between font-mono-num">
                  <span>{r.label}</span>
                  <span>₹{Number(r.val || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-500/15 overflow-hidden">
                  <div className={`h-full ${r.color}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </section>
        <section className={`${secCard} flex flex-col items-center justify-center ${ui.cardBg}`}>
          <h2 className="font-bold text-sm mb-2">SEC 06 • Collection Gauge</h2>
          <svg viewBox="0 0 120 70" className="w-36 h-20">
            <path d="M10 60 A50 50 0 0 1 110 60" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="12" />
            <path
              d="M10 60 A50 50 0 0 1 110 60"
              fill="none"
              stroke="#10b981"
              strokeWidth="12"
              strokeDasharray={`${Math.min(157, Math.round((Number(collectionPercent || 0) / 100) * 157))} 157`}
            />
          </svg>
          <p className="text-xl font-extrabold font-mono-num">{collectionPercent}%</p>
        </section>
        <section className={`${secCard} space-y-2 ${ui.cardBg}`}>
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-sm">SEC 07 • SVG Billing Chart</h2>
            <span className="text-[11px] font-mono-num text-zinc-400">Today ₹{Number(todayBilled || 0).toLocaleString('en-IN')}</span>
          </div>
          <svg viewBox="0 0 240 108" className="w-full h-24">
            <line x1="10" y1="88" x2="230" y2="88" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
            {[
              { x: 18, h: Math.max(18, Number(collectionPercent || 0)), f: '#6366f1', t: 'Bill' },
              { x: 76, h: Math.max(14, Math.min(100, Number(collectionPercent || 0))), f: '#10b981', t: 'Paid' },
              { x: 134, h: totalBilled > 0 ? Math.max(10, Math.min(100, Math.round((totalDue / totalBilled) * 100))) : 12, f: '#f43f5e', t: 'Due' },
              { x: 192, h: totalBilled > 0 ? Math.max(10, Math.min(100, Math.round((totalExpensesAll / totalBilled) * 100))) : 14, f: '#f59e0b', t: 'Exp' },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y={88 - Math.round(b.h * 0.68)} width="28" height={Math.round(b.h * 0.68)} rx="4" fill={b.f} />
                <text x={b.x + 14} y="102" textAnchor="middle" fontSize="9" fill="#9ca3af">{b.t}</text>
              </g>
            ))}
          </svg>
        </section>
        <section className={`${secCard} space-y-2 ${ui.cardBg}`}>
          <h2 className="font-bold text-sm">SEC 08 • Group Division Table</h2>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-500/20 text-zinc-400">
                <th className="py-1">Div</th><th>Bills</th><th>Quotes</th><th>Vendors</th>
              </tr>
            </thead>
            <tbody className="font-mono-num">
              <tr className="odd:bg-zinc-500/5">
                <td className="py-1.5 font-bold text-amber-500">{corp}</td>
                <td>{corpInvoices.length}</td><td>{corpQuotes.length}</td><td>{corpVendors.length}</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section className={`${secCard} space-y-2 ${ui.cardBg}`}>
          <h2 className="font-bold text-sm">SEC 09 • Compressor &amp; Flushing Log</h2>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-500/20 text-zinc-400">
                <th className="py-1">Unit</th><th>Spec</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="odd:bg-zinc-500/5">
                <td className="py-1.5">Air Lift</td>
                <td className="font-mono-num">1200/300 CFM</td>
                <td className="text-emerald-500 font-semibold">Ready</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section className={`${secCard} space-y-2 ${ui.cardBg}`}>
          <h2 className="font-bold text-sm">SEC 10 • Casing Inventory Table</h2>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-500/20 text-zinc-400">
                <th className="py-1">SKUs</th><th>Purchases</th><th>Audit</th>
              </tr>
            </thead>
            <tbody className="font-mono-num">
              <tr className="odd:bg-zinc-500/5">
                <td className="py-1.5">{stockCount}</td><td>{corpPurchases.length}</td><td className="text-emerald-500">OK</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section className={`${secCard} space-y-2 ${ui.cardBg}`}>
          <h2 className="font-bold text-sm">SEC 11 • Quick Audit Entry Form</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const amt = Number(quickAuditForm?.amount || 0);
              if (!String(quickAuditForm?.note || '').trim() && amt <= 0) return;
              if (typeof setExpenses === 'function' && amt > 0) {
                setExpenses((prev) => [
                  ...(Array.isArray(prev) ? prev : []),
                  {
                    id: Date.now(),
                    corp,
                    category: quickAuditForm.category || 'Flushing / Compressor',
                    note: String(quickAuditForm.note || '').trim() || 'Audit Entry',
                    amount: amt,
                    date: todayIso,
                  },
                ]);
              }
              setQuickAuditForm({ category: 'Flushing / Compressor', note: '', amount: '' });
              setQuickAuditSaved(true);
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs"
          >
            <input
              value={quickAuditForm?.note || ''}
              onChange={(e) => { setQuickAuditSaved(false); setQuickAuditForm((p) => ({ ...p, note: e.target.value })); }}
              placeholder="Site / Rig note"
              className={`p-2 rounded-lg border border-zinc-500/20 ${ui.innerBoxBg}`}
            />
            <input
              type="number"
              min="0"
              value={quickAuditForm?.amount || ''}
              onChange={(e) => { setQuickAuditSaved(false); setQuickAuditForm((p) => ({ ...p, amount: e.target.value })); }}
              placeholder="₹ Amount"
              className={`p-2 rounded-lg border border-zinc-500/20 font-mono-num ${ui.innerBoxBg}`}
            />
            <button type="submit" className="p-2 rounded-lg bg-amber-500 text-zinc-950 font-extrabold">Save</button>
          </form>
          {quickAuditSaved && <p className="text-[11px] text-emerald-500 font-bold">Saved to {corp}.</p>}
        </section>
        <section className={`${secCard} space-y-2 ${ui.cardBg}`}>
          <h2 className="font-bold text-sm">SEC 12 • Cash Surplus Sparkline</h2>
          <svg viewBox="0 0 200 44" className="w-full h-11">
            <line x1="0" y1="36" x2="200" y2="36" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
            <polyline fill="none" stroke="#10b981" strokeWidth="3" points="0,34 50,25 100,29 150,15 200,8" />
          </svg>
        </section>
        {[
          { s: '13', t: 'Bank & UPI Settlement', v: currentBank?.bankName || 'HDFC Bank', nav: 'overview' },
          { s: '14', t: 'Active Rigs', v: `${rigsCount} Rigs`, nav: 'rigs' },
          { s: '15', t: 'Bills Summary', v: `${corpInvoices.length} Bills`, nav: 'bills' },
          { s: '16', t: 'Quotations & BOQ', v: `${corpQuotes.length} Quotes`, nav: 'quotations' },
          { s: '17', t: 'Party Dues Aging', v: `₹${Number(totalDue || 0).toLocaleString('en-IN')}`, nav: 'parties' },
          { s: '18', t: 'Vendor Payables', v: `${corpVendors.length} Vendors`, nav: 'vendors' },
          { s: '19', t: 'Group Due Rollup', v: `₹${Number(groupTotalDue || 0).toLocaleString('en-IN')}`, nav: 'overview' },
          { s: '20', t: 'Leads & AI Inquiries', v: `${leadsCount} Leads`, nav: 'leads' },
          { s: '21', t: 'Firebase Cloud Sync', v: 'Live', nav: 'overview' },
          { s: '22', t: 'Role & PIN Guard', v: authRole || 'Admin', nav: 'overview' },
          { s: '23', t: 'Maintenance Guard', v: maintenanceMode ? 'ON' : 'OFF', nav: 'overview' },
          { s: '24', t: 'Authority Sign-Off', v: 'Pratham Patel', nav: 'overview' },
        ].map((x) => (
          <section key={x.s} className={`${secCard} flex items-center justify-between ${ui.cardBg}`}>
            <div>
              <h2 className="font-bold text-sm">SEC {x.s} • {x.t}</h2>
              <p className="text-xs font-mono-num text-zinc-400 mt-0.5">{x.v}</p>
            </div>
            <button type="button" onClick={() => setActiveNav(x.nav)} className="text-xs font-bold text-amber-500 hover:underline">
              Open →
            </button>
          </section>
        ))}
      </div>
    </div>
  );
}