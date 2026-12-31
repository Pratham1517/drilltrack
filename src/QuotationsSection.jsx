import React, { useMemo, useState } from 'react';
const formatINR = (val) => {
  const num = Number(val) || 0;
  return `₹${num.toLocaleString('en-IN')}`;
};
export function QuotationsSection({
  quotations = [],
  corpName = 'NARNARAYAN TUBEWELL COMPANY',
  gstin = '24IDMPP4157E1ZA',
  searchQuery = '',
  onNewQuotation,
  onEditQuotation,
  onConvertToBill,
  onPrintQuotation,
  onDeleteQuotation,
  cardClass = 'bg-[#fffdf9]/95 border border-stone-300/90 shadow-md',
}) {
  const [statusFilter, setStatusFilter] = useState('all');
  const filtered = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();
    return (Array.isArray(quotations) ? quotations : []).filter((item) => {
      const status = String(item?.status || 'draft').toLowerCase();
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      if (!q) return true;
      const hay = [
        item?.partyName,
        item?.clientName,
        item?.siteAddress,
        item?.quoteNo,
        item?.refNo,
        item?.scopeSummary,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [quotations, searchQuery, statusFilter]);
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-zinc-900">
            Quotations • {corpName}
          </h2>
          <p className="text-xs text-stone-500">
            GSTIN: {gstin} • Borewell drilling, casing &amp; flushing estimates
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-stone-300 bg-[#faf7f0] p-0.5 text-[11px] font-semibold">
            {[
              { id: 'all', label: 'All' },
              { id: 'draft', label: 'Draft' },
              { id: 'approved', label: 'Approved' },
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
            onClick={() => typeof onNewQuotation === 'function' && onNewQuotation()}
            className="px-3.5 py-2 rounded-lg bg-[#111215] text-white text-xs font-bold hover:bg-zinc-800"
          >
            + New Quotation
          </button>
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className={`${cardClass} rounded-2xl p-8 text-center space-y-2`}>
          <div className="text-sm font-bold text-zinc-800">No quotations found</div>
          <div className="text-xs text-stone-500">
            Click &ldquo;+ New Quotation&rdquo; to create a borewell estimate.
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item, idx) => {
            const amount = Number(item?.totalAmount ?? item?.grossAmount ?? item?.amount ?? 0);
            const status = String(item?.status || 'Draft');
            return (
              <article
                key={item?.id ?? item?.quoteNo ?? item?.refNo ?? idx}
                className={`${cardClass} rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-wider uppercase">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                      {status}
                    </span>
                    <span className="text-stone-400 dt-num">
                      {item?.quoteNo || item?.refNo || `Q-2026-00${idx + 1}`}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-zinc-900 uppercase leading-snug">
                      {item?.partyName || item?.clientName || 'Client Account'}
                    </h3>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      {item?.siteAddress || 'Ahmedabad, Gujarat'} {item?.date ? `• ${item.date}` : ''}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#f7f4ec] border border-stone-200/80 px-3 py-2 text-[11px] text-stone-700">
                    {item?.scopeSummary || item?.workScope || 'Borewell drilling, casing & flushing estimate'}
                  </div>
                </div>
                <div className="pt-2.5 border-t border-stone-200/80 flex items-center justify-between gap-2">
                  <div className="text-sm font-black text-zinc-950 dt-num">{formatINR(amount)}</div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                    {typeof onEditQuotation === 'function' && (
                      <button
                        type="button"
                        onClick={() => onEditQuotation(item)}
                        className="px-2 py-1 rounded border border-stone-300 bg-white text-zinc-700 hover:bg-stone-100"
                      >
                        Edit
                      </button>
                    )}
                    {typeof onConvertToBill === 'function' && (
                      <button
                        type="button"
                        onClick={() => onConvertToBill(item)}
                        className="px-2 py-1 rounded border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                      >
                        To Bill
                      </button>
                    )}
                    {typeof onPrintQuotation === 'function' && (
                      <button
                        type="button"
                        onClick={() => onPrintQuotation(item)}
                        className="px-2 py-1 rounded border border-stone-300 bg-white text-zinc-700 hover:bg-stone-100"
                      >
                        A4
                      </button>
                    )}
                    {typeof onDeleteQuotation === 'function' && (
                      <button
                        type="button"
                        onClick={() => onDeleteQuotation(item)}
                        aria-label="Delete quotation"
                        className="px-2 py-1 rounded border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                      >
                        🗑
                      </button>
                    )}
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
export default QuotationsSection;
