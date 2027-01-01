import { buildPartyLedger, docGrossTotal, docPaidTotal } from '../data/drilltrackStore';
import React, { useState } from 'react';
import { askDrilltrackAi, DRILLTRACK_CONTEXT } from '../ai/drilltrackAi';
const fmtINR = (n) =>
  `₹${Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
export function PartyLedgerPanel({ partySummaries = [], bills = [], purchases = [], corpFilter = 'ALL', onOpenBill }) {
  const [selectedKey, setSelectedKey] = useState(null);
  const [entityTab, setEntityTab] = useState(corpFilter || 'ALL');
  const [q, setQ] = useState('');
  const ledgerRows = React.useMemo(() => {
    const built = buildPartyLedger(bills, purchases, entityTab);
    if (built.length > 0) return built;
    return (partySummaries || []).map((p, i) => ({
      key: `SUM-${i}`,
      corp: p.corp || 'NTC',
      partyName: p.name || p.partyName || `Party ${i + 1}`,
      gstin: p.gstin || '-',
      location: p.location || 'Ahmedabad, Gujarat',
      totalBilled: Number(p.totalBilled ?? p.billed ?? 0),
      paid: Number(p.paid ?? 0),
      due: Number(p.due ?? p.balance ?? 0),
      billCount: Number(p.billCount ?? 0),
      bills: [],
      lastDate: p.lastDate || '',
      lastRefNo: p.lastRefNo || '',
    }));
  }, [bills, purchases, entityTab, partySummaries]);
  const filtered = ledgerRows.filter((p) => {
    const hay = `${p.partyName} ${p.corp} ${p.gstin} ${p.location}`.toLowerCase();
    return !q.trim() || hay.includes(q.trim().toLowerCase());
  });
  const activeParty = filtered.find((p) => p.key === selectedKey) || filtered[0] || null;
  const totals = React.useMemo(() => {
    return filtered.reduce(
      (acc, r) => {
        acc.billed += Number(r.totalBilled || 0);
        acc.paid += Number(r.paid || 0);
        acc.due += Number(r.due || 0);
        return acc;
      },
      { billed: 0, paid: 0, due: 0 }
    );
  }, [filtered]);
  return (
    <div className="space-y-4">
      <div className="dt-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Party Ledger (Live Synced)</h2>
          <p className="text-xs text-slate-500 tabular-nums">
            {filtered.length} accounts • Billed {fmtINR(totals.billed)} • Paid {fmtINR(totals.paid)} • Due {fmtINR(totals.due)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {['ALL', 'NTC', 'STC', 'GTC'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setEntityTab(code)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
                entityTab === code ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              {code}
            </button>
          ))}
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search party, GST, site..."
            className="px-3 py-1.5 text-sm rounded-lg border border-slate-300 bg-white w-56"
          />
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="dt-card p-8 text-center text-sm text-slate-500">
          No party entries match the current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 dt-card divide-y divide-slate-100 max-h-[560px] overflow-y-auto">
            {filtered.map((p) => {
              const isSel = activeParty && activeParty.key === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setSelectedKey(p.key)}
                  className={`w-full text-left p-3.5 transition ${
                    isSel ? 'bg-amber-50/80 border-l-4 border-amber-600' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-slate-900 truncate">
                      <span className="text-[10px] mr-1.5 px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">{p.corp}</span>
                      {p.partyName}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-rose-600">
                      Due: {fmtINR(p.due)}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                    <span>Billed: {fmtINR(p.totalBilled)}</span>
                    <span>Paid: {fmtINR(p.paid)}</span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="lg:col-span-7 dt-card p-4 space-y-3">
            {activeParty ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{activeParty.partyName}</h3>
                    <p className="text-xs text-slate-500">
                      {activeParty.corp} • GST: {activeParty.gstin} • {activeParty.location}
                    </p>
                  </div>
                  <div className="text-right tabular-nums">
                    <div className="text-xs text-slate-500">Pending Due</div>
                    <div className="text-sm font-bold text-rose-600">{fmtINR(activeParty.due)}</div>
                  </div>
                </div>
                <div className="space-y-2 max-h-[440px] overflow-y-auto">
                  {(activeParty.bills || []).length === 0 ? (
                    <div className="text-xs text-slate-500 py-6 text-center">
                      Summary entry - add or edit bills to see itemized vouchers here.
                    </div>
                  ) : (
                    activeParty.bills.map((b, i) => {
                      const gross = docGrossTotal(b);
                      const paid = docPaidTotal(b);
                      return (
                        <div
                          key={b.id || b.refNo || i}
                          className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              {b.refNo || b.billNo || `Voucher #${i + 1}`} • {b.stage || b.type || 'Invoice'}
                            </div>
                            <div className="text-xs text-slate-500">
                              {b.date || '-'} • Paid: {fmtINR(paid)}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 tabular-nums">
                            <span className="text-sm font-bold text-slate-900">{fmtINR(gross)}</span>
                            {typeof onOpenBill === 'function' && (
                              <button
                                type="button"
                                onClick={() => onOpenBill(b)}
                                className="text-xs px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-slate-100"
                              >
                                Open
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}export function DrilltrackAiConsole({ entityLabel = 'Drilltrack' }) {
  const [prompt, setPrompt] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const sendQuery = async (e) => {
    e.preventDefault();
    const q = prompt.trim();
    if (!q || loading) return;
    const snap = history;
    setPrompt('');
    setLoading(true);
    setHistory((prev) => [...prev, { q, a: 'Thinking...' }]);
    const ans = await askDrilltrackAi(q, {
      history: snap,
      context: `${entityLabel} • ${DRILLTRACK_CONTEXT}`,
      onStream: (chunk) => {
        setHistory((prev) => {
          const next = [...prev];
          if (next.length) next[next.length - 1] = { q, a: chunk };
          return next;
        });
      },
    });
    setHistory((prev) => {
      const next = [...prev];
      if (next.length) next[next.length - 1] = { q, a: ans };
      return next;
    });
    setLoading(false);
  };
  return (
    <div className="dt-card p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Drilltrack AI Engineer (Open Domain)</h3>
          <p className="text-xs text-slate-500">
            Ask any borewell, casing, strata, logging, compressor, pump, or billing question
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setHistory([]); setPrompt(''); }}
          className="text-xs px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100"
        >
          New Chat
        </button>
      </div>
      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {history.length === 0 ? (
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600">
            No restricted question list. Type any technical or site query in Gujarati, Hinglish, or English.
          </div>
        ) : (
          history.map((m, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-3 text-xs space-y-1">
              <div className="font-semibold text-slate-900">Q: {m.q}</div>
              <div className="text-slate-700 whitespace-pre-wrap">A: {m.a}</div>
            </div>
          ))
        )}
      </div>
      <form onSubmit={sendQuery} className="flex gap-2">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask anything about drilling, strata, MS/PVC casing, yield, rates..."
          className="flex-1 px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="dt-btn-primary px-4 py-2 rounded-xl text-sm font-semibold disabled:opacity-60"
        >
          {loading ? 'Asking...' : 'Ask AI'}
        </button>
      </form>
    </div>
  );
}
export function AboutUsPanel() {
  return (
    <div className="space-y-4">
      <div className="dt-card p-6 space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">About Drilltrack</div>
        <h2 className="text-xl font-bold text-slate-900">
          Narnarayan Tubewell Company &amp; Sahjanand Tubewell Company
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Industrial and commercial borewell, tubewell, pilot-hole logging, casing, gravel packing, and
          compressor flushing operations across Ahmedabad and Gujarat.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 tabular-nums">
          <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50">
            <div className="text-xs text-slate-500">Executed Bills</div>
            <div className="text-lg font-bold text-slate-900">14</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50">
            <div className="text-xs text-slate-500">Locked Turnover</div>
            <div className="text-lg font-bold text-slate-900">₹48,08,915.18</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50">
            <div className="text-xs text-slate-500">Entities</div>
            <div className="text-lg font-bold text-slate-900">NTC • STC • GTC</div>
          </div>
        </div>
      </div>
    </div>
  );
}
export function WhatsAppReminderPanel({ bills = [] }) {
  const [phone, setPhone] = useState('91');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const bill = bills[selectedIdx] || bills[0] || {};
  const billNo = bill.billNo || bill.invoiceNo || 'DT-BILL';
  const party = bill.partyName || bill.clientName || bill.party || 'Client';
  const amt = fmtINR(bill.total || bill.amount || 0);
  const msg = encodeURIComponent(
    `Namaste ${party}, Bill ${billNo} (${amt}) is ready. Please attach the downloaded A4 PDF copy. Payment reminder: kindly clear dues on schedule.`
  );
  const waUrl = `https://wa.me/${String(phone || '').replace(/\D/g, '')}?text=${msg}`;
  return (
    <div className="dt-card p-5 space-y-4">
      <div>
        <h2 className="text-base font-bold text-slate-900">WhatsApp Bill, PDF &amp; Reminder</h2>
        <p className="text-xs text-slate-500">
          Generate A4 PDF via Print, then send bill summary + payment reminder on WhatsApp
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select
          value={selectedIdx}
          onChange={(e) => setSelectedIdx(Number(e.target.value))}
          className="px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white sm:col-span-2"
        >
          {bills.length === 0 ? (
            <option value={0}>Sample Bill • {amt}</option>
          ) : (
            bills.map((b, i) => (
              <option key={i} value={i}>
                {(b.billNo || `Bill #${i + 1}`)} - {(b.partyName || b.party || 'Party')} ({fmtINR(b.total || b.amount || 0)})
              </option>
            ))
          )}
        </select>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="9198XXXXXXXX"
          className="px-3 py-2 text-sm rounded-xl border border-slate-300 bg-white"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold hover:bg-slate-50"
        >
          Download / Print A4 PDF
        </button>
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="dt-btn-primary px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center"
        >
          Send Bill &amp; Reminder on WhatsApp
        </a>
      </div>
    </div>
  );
}
export function CaGstPortalPanel({ bills = [], purchases = [] }) {
  const [entity, setEntity] = useState('ALL');
  const [period, setPeriod] = useState('2026-12');
  const salesTotal = bills.reduce((s, b) => s + Number(b.total || b.amount || 0), 0);
  const purchaseTotal = purchases.reduce((s, p) => s + Number(p.total || p.amount || 0), 0);
  const estOutputGst = salesTotal * 0.18;
  const estItc = purchaseTotal * 0.18;
  const netPayable = Math.max(0, estOutputGst - estItc);
  const exportCsv = () => {
    const rows = [
      ['Entity', 'Period', 'Sales', 'Purchases', 'Est Output GST (18%)', 'Est ITC (18%)', 'Net Payable'],
      [entity, period, salesTotal.toFixed(2), purchaseTotal.toFixed(2), estOutputGst.toFixed(2), estItc.toFixed(2), netPayable.toFixed(2)],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `drilltrack-gst-${entity}-${period}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="dt-card p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">CA Monthly GST Portal</h2>
          <p className="text-xs text-slate-500">Purchase vs Sales register, ITC summary &amp; GSTR-1/3B export</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={entity}
            onChange={(e) => setEntity(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
          >
            <option value="ALL">ALL (NTC + STC + GTC)</option>
            <option value="NTC">NTC</option>
            <option value="STC">STC</option>
            <option value="GTC">GTC</option>
          </select>
          <input
            type="month"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
          />
          <button
            type="button"
            onClick={exportCsv}
            className="dt-btn-primary px-3 py-1.5 rounded-lg text-xs font-semibold"
          >
            Export CA CSV
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 tabular-nums">
        <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50">
          <div className="text-xs text-slate-500">Sales Base</div>
          <div className="text-base font-bold text-slate-900">{fmtINR(salesTotal)}</div>
        </div>
        <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50">
          <div className="text-xs text-slate-500">Purchase Base</div>
          <div className="text-base font-bold text-slate-900">{fmtINR(purchaseTotal)}</div>
        </div>
        <div className="rounded-xl border border-slate-200 p-3.5 bg-slate-50">
          <div className="text-xs text-slate-500">Est. ITC (18%)</div>
          <div className="text-base font-bold text-emerald-700">{fmtINR(estItc)}</div>
        </div>
        <div className="rounded-xl border border-slate-200 p-3.5 bg-amber-50">
          <div className="text-xs text-amber-800">Net GST Payable</div>
          <div className="text-base font-bold text-amber-900">{fmtINR(netPayable)}</div>
        </div>
      </div>
    </div>
  );
}