import React, { useMemo, useState } from 'react';
import { buildAllReports, REPORT_CATEGORIES } from './reportsRegistry';
import {
  SkoteBarChart,
  SkoteCheckbox,
  SkoteDataTable,
  SkoteDetailModal,
  SkoteDrawer,
  SkoteHeroAreaChart,
  SkoteRadioGroup,
  SkoteRadialRing,
  SkoteSparkline,
  SkoteToggle,
} from './SkoteUI';
import SkoteProfileView from './SkoteProfileView';

const NAV_GROUPS = [
  {
    id: 'command',
    label: 'Command Center',
    icon: '◈',
    items: [
      { id: 'overview', label: 'Executive Stage' },
      { id: 'reports-hub', label: '36-Report Matrix' },
      { id: 'profile', label: 'Entity & Bank Vault' },
    ],
  },
  {
    id: 'commerce',
    label: 'Billing & Recovery',
    icon: '₹',
    items: [
      { id: 'ledger', label: 'Invoices & RTGS Ledger' },
      { id: 'quotations', label: 'Borewell Estimates' },
    ],
  },
  {
    id: 'field',
    label: 'Rig & Field Ops',
    icon: '⚙',
    items: [
      { id: 'rigs', label: 'Rigs, Bits & Footage' },
      { id: 'controls', label: 'UI & Form Controls' },
    ],
  },
];

export default function SkoteAdminWorkspace({
  bills = [],
  quotations = [],
  purchases = [],
  expenses = [],
  activeCompany = 'NTC',
  onCompanyChange,
  onLock,
}) {
  const [openGroups, setOpenGroups] = useState({ command: true, commerce: true, field: true });
  const [railCompact, setRailCompact] = useState(false);
  const [section, setSection] = useState('overview');
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('FY26-27');
  const [drawerItem, setDrawerItem] = useState(null);
  const [controlsOpen, setControlsOpen] = useState(false);

  const [compactCards, setCompactCards] = useState(false);
  const [showGstOverlay, setShowGstOverlay] = useState(true);
  const [alertMode, setAlertMode] = useState('instant');

  const safeBills = useMemo(() => (Array.isArray(bills) ? bills : []), [bills]);
  const safeQuotations = useMemo(() => (Array.isArray(quotations) ? quotations : []), [quotations]);
  const safePurchases = useMemo(() => (Array.isArray(purchases) ? purchases : []), [purchases]);
  const safeExpenses = useMemo(() => (Array.isArray(expenses) ? expenses : []), [expenses]);

  const allReports = useMemo(
    () =>
      buildAllReports({
        bills: safeBills,
        quotations: safeQuotations,
        purchases: safePurchases,
        expenses: safeExpenses,
        companyCode: activeCompany,
      }),
    [safeBills, safeQuotations, safePurchases, safeExpenses, activeCompany]
  );

  const filteredReports = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allReports.filter((r) => {
      const cOk = category === 'all' || r.category === category;
      const sOk =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.metric.toLowerCase().includes(q);
      return cOk && sOk;
    });
  }, [allReports, category, search]);

  const rows = useMemo(() => {
    if (safeBills.length) {
      return safeBills.map((b, i) => ({
        id: b.id || `B-${i}`,
        code: `#DT${2545 - i}`,
        party: b.partyName || b.clientName || 'Odhav Estate Infrastructure Dev. Ltd',
        date: b.date || '16 Dec 2026',
        total: b.grandTotal || b.total || 0,
        status: b.status || 'Paid',
        method: b.paymentMode || 'HDFC RTGS',
        footage: b.footage || b.depth || 1010,
      }));
    }
    return [
      { id: '1', code: '#DT2545', party: 'Odhav Estate Infrastructure Dev. Ltd', date: '16 Dec 2026', total: 1390380, status: 'Paid', method: 'HDFC RTGS', footage: 1010 },
      { id: '2', code: '#DT2544', party: 'Naroda Industrial Castings', date: '14 Dec 2026', total: 485000, status: 'Paid', method: 'NEFT', footage: 620 },
      { id: '3', code: '#DT2543', party: 'Sanand Pharma Packaging Unit', date: '11 Dec 2026', total: 792500, status: 'Pending', method: 'Cheque', footage: 880 },
      { id: '4', code: '#DT2542', party: 'Vatva Dyeing & Processing Co.', date: '08 Dec 2026', total: 318000, status: 'Paid', method: 'UPI / HDFC', footage: 510 },
      { id: '5', code: '#DT2541', party: 'Changodar Agro Cold Storage', date: '04 Dec 2026', total: 645000, status: 'Paid', method: 'HDFC RTGS', footage: 760 },
      { id: '6', code: '#DT2540', party: 'Sarkhej Commercial Plaza', date: '01 Dec 2026', total: 274000, status: 'Pending', method: 'NEFT', footage: 450 },
    ];
  }, [safeBills]);

  const columns = [
    { key: 'code', label: 'Invoice', numeric: true },
    { key: 'party', label: 'Client / Estate' },
    { key: 'date', label: 'Date' },
    { key: 'total', label: 'Value', numeric: true, render: (r) => <span>₹{Number(r.total || 0).toLocaleString('en-IN')}</span> },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${r.status === 'Paid' ? 'badge-soft-success' : 'badge-soft-warning'}`}>
          {r.status}
        </span>
      ),
    },
    { key: 'method', label: 'Mode' },
  ];

  const miniViz = (rep) =>
    rep.chartType === 'radial' ? (
      <SkoteRadialRing percentage={rep.progress ?? 76} />
    ) : rep.chartType === 'sparkline' ? (
      <SkoteSparkline data={rep.series} />
    ) : (
      <SkoteBarChart data={rep.series} />
    );

  return (
    <div data-dt-shell="erp" className="min-h-screen flex">
      <aside className={`${railCompact ? 'w-20' : 'w-64'} shrink-0 bg-[#151b2b] text-slate-300 transition-all duration-200 hidden md:flex flex-col justify-between`}>
        <div>
          <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#556ee6] to-[#12b886] text-white font-black flex items-center justify-center text-xs shrink-0">
                DT
              </div>
              {!railCompact ? (
                <div>
                  <div className="text-white font-black tracking-wide text-sm">DRILLTRACK</div>
                  <div className="text-[10px] text-emerald-300/90 font-semibold">Executive Studio</div>
                </div>
              ) : null}
            </div>
            <button type="button" onClick={() => setRailCompact((v) => !v)} className="text-xs text-slate-400 hover:text-white cursor-pointer">
              {railCompact ? '»' : '«'}
            </button>
          </div>

          <div className="p-3 space-y-2">
            {NAV_GROUPS.map((g) => {
              const open = !!openGroups[g.id];
              return (
                <div key={g.id}>
                  <button
                    type="button"
                    onClick={() => setOpenGroups((p) => ({ ...p, [g.id]: !p[g.id] }))}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-white/5 hover:text-white cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-[#748ffc]">{g.icon}</span>
                      {!railCompact ? <span>{g.label}</span> : null}
                    </span>
                    {!railCompact ? <span className="text-[10px]">{open ? '▾' : '▸'}</span> : null}
                  </button>
                  {!railCompact ? (
                    <div className={`submenu-collapse ${open ? 'open' : ''}`}>
                      <div className="submenu-inner pl-8 pr-1 py-1 space-y-1">
                        {g.items.map((it) => (
                          <button
                            key={it.id}
                            type="button"
                            onClick={() => setSection(it.id)}
                            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
                              section === it.id ? 'bg-[#556ee6] text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            {it.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {!railCompact ? (
          <div className="m-3 p-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-[11px] space-y-1">
            <div className="text-white font-bold">
              {activeCompany === 'STC'
                ? 'Sahjanand Tubewell Co.'
                : activeCompany === 'GTC'
                ? 'Gopinath Tubewell Co.'
                : 'Narnarayan Tubewell Co.'}
            </div>
            <div className="text-slate-400 num-tabular">{activeCompany === 'NTC' ? 'GSTIN: 24IDMPP4157E1ZA' : 'Non-GST Division'}</div>
            <div className="text-emerald-400 font-semibold">{activeCompany === 'GTC' ? 'IDFC ••••9495 Synced' : activeCompany === 'STC' ? 'HDFC ••••6080 Synced' : 'HDFC ••••6101 Synced'}</div>
          </div>
        ) : null}
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-6 bg-white/85 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-2.5 flex-1 max-w-lg">
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-500">⌘K</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search across 36 ERP reports, rigs, parties..."
              className="w-full px-3.5 py-1.5 text-xs rounded-xl bg-slate-100/80 border border-transparent focus:bg-white focus:border-[#556ee6] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={activeCompany}
              onChange={(e) => onCompanyChange && onCompanyChange(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold cursor-pointer"
            >
              <option value="NTC">NTC · Narnarayan</option>
              <option value="STC">STC · Sahjanand</option>
              <option value="GTC">GTC · Gopinath</option>
            </select>
            <button
              type="button"
              onClick={() => setControlsOpen(true)}
              className="px-3.5 py-1.5 rounded-xl bg-[#151b2b] hover:bg-[#556ee6] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Controls
            </button>
            {onLock ? (
              <button
                type="button"
                onClick={onLock}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Lock
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setSection('profile')}
              className="w-9 h-9 rounded-xl bg-[#556ee6] text-white text-xs font-extrabold cursor-pointer"
              title="Executive Profile"
            >
              PP
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-6 space-y-6 max-w-[1460px] w-full mx-auto">
          {section === 'profile' ? (
            <SkoteProfileView activeCompany={activeCompany} onCompanyChange={onCompanyChange} />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {allReports.slice(0, 4).map((kpi, idx) => (
                  <div key={kpi.id} onClick={() => setDrawerItem(kpi)} className="dt-glass dt-lift p-5 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        0{idx + 1} · {kpi.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold badge-soft-success num-tabular">
                        {kpi.delta}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-600 mt-2">{kpi.title}</div>
                    <div className="text-2xl font-black text-slate-900 mt-1 num-tabular">{kpi.metric}</div>
                    <div className="mt-3">{miniViz(kpi)}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="xl:col-span-8 dt-glass p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <h2 className="text-sm font-black text-slate-900">Revenue vs Realized Settlement Velocity</h2>
                      <p className="text-xs text-slate-500">Hover any month to inspect drilling turnover &amp; bank clearance</p>
                    </div>
                    <SkoteRadioGroup name="period" value={period} onChange={setPeriod} options={['6M', 'FY26-27', 'ALL']} />
                  </div>
                  <SkoteHeroAreaChart />
                </div>

                <div className="xl:col-span-4 dt-glass p-5 flex flex-col justify-between bg-gradient-to-br from-[#151b2b] to-[#26314f] text-white border-0">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">Command Brief</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-bold">{activeCompany}</span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug">Pratham Patel · Borewell &amp; Tubewell ERP</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      36 operational, GST, rig-footage, and party-recovery metrics synchronized for Ahmedabad industrial belt.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 my-4">
                    <div className="p-3 rounded-xl bg-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">Active Reports</div>
                      <div className="text-xl font-black num-tabular mt-0.5">36 / 36</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/10">
                      <div className="text-[10px] text-slate-300 uppercase">GST Overlay</div>
                      <div className="text-xl font-black text-emerald-300 num-tabular mt-0.5">
                        {showGstOverlay ? '18% ON' : 'OFF'}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerItem(allReports[0])}
                    className="w-full py-2.5 rounded-xl bg-[#556ee6] hover:bg-[#4258c9] text-xs font-extrabold cursor-pointer"
                  >
                    Open Executive Drawer →
                  </button>
                </div>
              </div>

              <div className="dt-glass p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-black text-slate-900">
                      All 36 Operational &amp; Financial Reports ({filteredReports.length})
                    </h2>
                    <p className="text-xs text-slate-500">Filter by domain or click any metric for slide-over inspection</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {REPORT_CATEGORIES.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCategory(c.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                          category === c.id ? 'bg-[#556ee6] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                  {filteredReports.map((rep) => (
                    <div
                      key={rep.id}
                      onClick={() => setDrawerItem(rep)}
                      className={`rounded-xl border border-slate-200/75 bg-white hover:border-[#556ee6]/40 dt-lift cursor-pointer flex flex-col justify-between ${
                        compactCards ? 'p-3' : 'p-4'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#556ee6]">{rep.category}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold num-tabular ${
                              rep.trend === 'down' ? 'badge-soft-warning' : 'badge-soft-success'
                            }`}
                          >
                            {rep.delta}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-600 mt-1.5">{rep.title}</div>
                        <div className="text-base font-black text-slate-900 mt-0.5 num-tabular">{rep.metric}</div>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-slate-100">{miniViz(rep)}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="dt-glass p-5 space-y-3">
                <div>
                  <h2 className="text-sm font-black text-slate-900">Invoice &amp; Settlement Ledger</h2>
                  <p className="text-xs text-slate-500">Multi-select, filter, sort, paginate, and inspect site bills</p>
                </div>
                <SkoteDataTable
                  rows={rows}
                  columns={columns}
                  searchKeys={['code', 'party', 'method', 'status']}
                  filterField="status"
                  filterOptions={['ALL', 'Paid', 'Pending']}
                  pageSize={5}
                  onRowInspect={(r) => setDrawerItem(r)}
                />
              </div>
            </>
          )}
        </main>
      </div>

      <SkoteDrawer
        open={!!drawerItem}
        onClose={() => setDrawerItem(null)}
        title={drawerItem?.title || drawerItem?.party || 'Record Inspector'}
        subtitle={drawerItem?.subtitle || (drawerItem?.code ? `${drawerItem.code} · ${drawerItem.date}` : '')}
        badge={drawerItem?.metric || drawerItem?.status}
      >
        {drawerItem ? (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 grid grid-cols-2 gap-3">
              <div>
                <div className="text-slate-400">Primary Figure</div>
                <div className="text-base font-black text-slate-900 num-tabular mt-0.5">
                  {drawerItem.metric || `₹${Number(drawerItem.total || 0).toLocaleString('en-IN')}`}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Division</div>
                <div className="text-sm font-bold text-slate-800 mt-1">{activeCompany} · Ahmedabad</div>
              </div>
              {drawerItem.footage ? (
                <div>
                  <div className="text-slate-400">Drilled Depth</div>
                  <div className="text-sm font-bold text-slate-800 num-tabular mt-0.5">{drawerItem.footage} FT</div>
                </div>
              ) : null}
              {drawerItem.method ? (
                <div>
                  <div className="text-slate-400">Settlement</div>
                  <div className="text-sm font-bold text-slate-800 mt-0.5">{drawerItem.method}</div>
                </div>
              ) : null}
            </div>
            <button type="button" onClick={() => setDrawerItem(null)} className="w-full py-2.5 rounded-xl bg-[#151b2b] text-white font-bold cursor-pointer">
              Done
            </button>
          </div>
        ) : null}
      </SkoteDrawer>

      <SkoteDetailModal open={controlsOpen} onClose={() => setControlsOpen(false)} title="Workspace Controls" subtitle="Toggles, radios & checkboxes">
        <div className="space-y-4">
          <SkoteToggle checked={compactCards} onChange={setCompactCards} label="Compact Matrix Density" description="Tighter padding across all 36 cards" />
          <div>
            <div className="text-xs font-bold text-slate-700 mb-1.5">Alert Cadence</div>
            <SkoteRadioGroup
              name="alert"
              value={alertMode}
              onChange={setAlertMode}
              options={[
                { value: 'instant', label: 'Instant RTGS' },
                { value: 'daily', label: 'Daily Digest' },
              ]}
            />
          </div>
          <SkoteCheckbox checked={showGstOverlay} onChange={setShowGstOverlay} label="Highlight 18% GST & HDFC settlement badges" />
        </div>
      </SkoteDetailModal>
    </div>
  );
}

