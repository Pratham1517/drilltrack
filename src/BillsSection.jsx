import React, { useMemo, useState } from 'react';
const formatINR = (val) => {
  const num = Number(val) || 0;
  return `₹${num.toLocaleString('en-IN')}`;
};
export function BillsSection({
  bills = [],
  corpName = 'NARNARAYAN TUBEWELL COMPANY',
  gstin = '24IDMPP4157E1ZA',
  searchQuery = '',
  onNewBill,
  onEditBill,
  onOpenLedger,
  onPrintBill,
  onDeleteBill,
  onMarkPaid,
  onExportGstr1,
  cardClass = 'bg-[#fffdf9]/95 border border-stone-300/90 shadow-md',
}) {
  const [statusFilter, setStatusFilter] = useState('all');
  const filtered = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();
    return (Array.isArray(bills) ? bills : []).filter((b) => {
      const due = Number(((b?.dueAmount ?? b?.balanceDue ?? 0)));
      if (statusFilter === 'pending' && due <= 0) return false;
      if (statusFilter === 'settled' && due > 0) return false;
      if (!q) return true;
      const hay = [
        b?.partyName,
        b?.clientName,
        b?.siteAddress,
        b?.partyGstin,
        ((b?.billNo ?? b?.refNo) ?? b?.refNo),
        b?.scopeSummary,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [bills, searchQuery, statusFilter]);
  return (
    <section className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-zinc-900">
            Official Bills • {corpName}
          </h2>
          <p className="text-xs text-stone-500">
            GSTIN: {gstin} • Click &ldquo;Mark Paid&rdquo; on any pending bill to settle it in 1 click
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-stone-300 bg-[#faf7f0] p-0.5 text-[11px] font-semibold">
            {[
              { id: 'all', label: 'All' },
              { id: 'pending', label: 'Pending' },
              { id: 'settled', label: 'Settled' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setStatusFilter(t.id)}
                className={`px-2.5 py-1 rounded-md transition ${
                  statusFilter === t.id ? 'bg-[#111215] text-white' : 'text-stone-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => typeof onExportGstr1 === 'function' && onExportGstr1(filtered)}
            className="px-3 py-2 rounded-lg border border-stone-300 bg-[#fffdf9] text-xs font-bold text-zinc-800 hover:bg-stone-100"
          >
            Download GSTR-1 Excel
          </button>
          <button
            type="button"
            onClick={() => typeof onNewBill === 'function' && onNewBill()}
            className="px-3.5 py-2 rounded-lg bg-[#111215] text-white text-xs font-bold hover:bg-zinc-800"
          >
            + New Bill
          </button>
        </div>
      </div>
      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className={`${cardClass} rounded-2xl p-8 text-center space-y-2`}>
          <div className="text-sm font-bold text-zinc-800">No bills match the current filter</div>
          <div className="text-xs text-stone-500">
            Clear search/filter or click &ldquo;+ New Bill&rdquo; to create an official invoice.
          </div>
        </div>
      ) : (
        /* 3-Column Bills Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((bill, idx) => {
            const gross = Number(bill?.grossAmount ?? bill?.totalAmount ?? bill?.amount ?? 0);
            const siteCost = Number(bill?.siteCost ?? bill?.expense ?? 0);
            const netProfit = Number(bill?.netProfit ?? gross - siteCost);
            const due = Number(bill?.dueAmount ?? bill?.balanceDue ?? 0);
            const isSettled = due <= 0 && gross > 0;
            const progress = gross > 0 ? Math.max(0, Math.min(100, Math.round(((gross - due) / gross) * 100))) : 0;
            const pageNum = String(bill?.pageNo ?? filtered.length - idx).padStart(2, '0');
            return (
              <article
                key={bill?.id ?? bill?.billNo ?? idx}
                className={`${cardClass} rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-wider uppercase">
                    {isSettled ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        SETTLED IN FULL
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => typeof onMarkPaid === 'function' && onMarkPaid(bill)}
                        className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100"
                      >
                        Mark Paid
                      </button>
                    )}
                    <span className="text-stone-400 dt-num">
                      {bill?.billNo || `2026-27/00${idx + 1}`} • Page {pageNum}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-zinc-900 uppercase leading-snug">
                      {bill?.partyName || bill?.clientName || 'Client Account'}
                    </h3>
                    <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">
                      {bill?.siteAddress || 'Ahmedabad, Gujarat'} {bill?.date ? `• ${bill.date}` : ''}
                    </p>
                    <p className="text-[10px] text-stone-400 font-mono mt-0.5">
                      Party GSTIN: {bill?.partyGstin || '-'}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#f7f4ec] border border-stone-200/80 px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-stone-700 font-medium truncate">
                      {bill?.scopeSummary || bill?.workScope || 'Borewell Drilling & Casing Labour'}
                    </span>
                    {bill?.qtyLabel && (
                      <span className="font-bold text-zinc-800 shrink-0 dt-num">{bill.qtyLabel}</span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-stone-500">
                      <span>Payment Progress</span>
                      <span className="font-bold text-emerald-700 dt-num">{progress}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1 text-left">
                    <div>
                      <div className="text-[10px] text-stone-400">Gross Bill</div>
                      <div className="text-xs font-bold text-zinc-900 dt-num">{formatINR(gross)}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-stone-400">Site Cost</div>
                      <div className="text-xs font-semibold text-stone-600 dt-num">{formatINR(siteCost)}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-stone-400">Net Profit</div>
                      <div className="text-xs font-bold text-emerald-700 dt-num">{formatINR(netProfit)}</div>
                    </div>
                  </div>
                </div>
                {/* Footer Totals + Actions */}
                <div className="pt-2.5 border-t border-stone-200/80 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-black text-zinc-950 dt-num">{formatINR(gross)}</div>
                    <div className={`text-[10px] font-semibold dt-num ${due > 0 ? 'text-amber-700' : 'text-stone-400'}`}>
                      Due: {formatINR(due)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => typeof onEditBill === 'function' && onEditBill(bill)}
                      className="px-2 py-1 rounded border border-stone-300 bg-white text-zinc-700 hover:bg-stone-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => typeof onOpenLedger === 'function' && onOpenLedger(bill)}
                      className="px-2 py-1 rounded border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                    >
                      Ledger ({bill?.ledgerCount ?? 1})
                    </button>
                    <button
                      type="button"
                      onClick={() => typeof onPrintBill === 'function' && onPrintBill(bill)}
                      className="px-2 py-1 rounded border border-stone-300 bg-white text-zinc-700 hover:bg-stone-100"
                    >
                      A4
                    </button>
                    <button
                      type="button"
                      onClick={() => typeof onDeleteBill === 'function' && onDeleteBill(bill)}
                      aria-label="Delete bill"
                      className="px-2 py-1 rounded border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
export default BillsSection;
