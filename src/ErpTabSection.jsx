import React, { useMemo, useState } from 'react';
const formatINR = (val) => `₹${(Number(val) || 0).toLocaleString('en-IN')}`;
export function ErpTabSection({
  tabKey = 'ledger',
  title = 'Section',
  subtitle = 'Narnarayan Tubewell Company • 24IDMPP4157E1ZA',
  items = [],
  searchQuery = '',
  onAdd,
  onEdit,
  onDelete,
  cardClass = 'bg-[#fffdf9]/95 border border-stone-300/90 shadow-md',
}) {
  const [filterText, setFilterText] = useState('');
  const filtered = useMemo(() => {
    const q = (filterText || searchQuery || '').trim().toLowerCase();
    const arr = Array.isArray(items) ? items : [];
    if (!q) return arr;
    return arr.filter((it) => JSON.stringify(it || {}).toLowerCase().includes(q));
  }, [items, filterText, searchQuery]);
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-zinc-900">{title}</h2>
          <p className="text-xs text-stone-500">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder={`Filter ${title.toLowerCase()}...`}
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-zinc-900"
          />
          {typeof onAdd === 'function' && (
            <button
              type="button"
              onClick={onAdd}
              className="px-3.5 py-2 rounded-lg bg-[#111215] text-white text-xs font-bold hover:bg-zinc-800"
            >
              + Add Record
            </button>
          )}
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className={`${cardClass} rounded-2xl p-8 text-center space-y-2`}>
          <div className="text-sm font-bold text-zinc-800">No records found in {title}</div>
          <div className="text-xs text-stone-500">
            Click &ldquo;+ Add Record&rdquo; or switch division to view entries.
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item, idx) => {
            const label =
              item?.partyName ||
              item?.clientName ||
              item?.name ||
              item?.title ||
              item?.itemName ||
              item?.rigName ||
              `Record #${idx + 1}`;
            const amount =
              item?.totalAmount ?? item?.grossAmount ?? item?.amount ?? item?.balance ?? item?.rate ?? null;
            const meta =
              item?.siteAddress ||
              item?.phone ||
              item?.gstin ||
              item?.refNo ||
              item?.status ||
              item?.category ||
              'Ahmedabad, Gujarat';
            return (
              <article
                key={item?.id ?? item?.refNo ?? idx}
                className={`${cardClass} rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    <span>{tabKey}</span>
                    <span>#{idx + 1}</span>
                  </div>
                  <h3 className="text-sm font-black text-zinc-900">{label}</h3>
                  <p className="text-xs text-stone-500">{meta}</p>
                </div>
                <div className="pt-2.5 border-t border-stone-200/80 flex items-center justify-between gap-2">
                  <div className="text-sm font-black text-zinc-950 dt-num">
                    {amount !== null && amount !== undefined ? formatINR(amount) : 'Active'}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                    {typeof onEdit === 'function' && (
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="px-2.5 py-1 rounded border border-stone-300 bg-white text-zinc-800 hover:bg-stone-100"
                      >
                        Edit
                      </button>
                    )}
                    {typeof onDelete === 'function' && (
                      <button
                        type="button"
                        onClick={() => onDelete(item)}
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
export default ErpTabSection;
