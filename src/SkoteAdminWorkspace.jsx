import React, { useMemo, useState } from 'react';
import { buildAllReports, REPORT_CATEGORIES } from '../data/reportsRegistry';
import {
  SkoteBarChart,
  SkoteCheckbox,
  SkoteDataTable,
  SkoteDetailModal,
  SkoteRadioGroup,
  SkoteRadialRing,
  SkoteSparkline,
  SkoteToggle,
} from './SkoteUI';
import SkoteProfileView from './SkoteProfileView';

const PARENT_MENUS = [
  {
    id: 'dashboards',
    label: 'Dashboards',
    icon: '◈',
    children: [
      { id: 'overview', label: 'Executive Dashboard (36 Reports)' },
      { id: 'reports-hub', label: 'All 36 Analytical Reports' },
      { id: 'profile', label: 'Executive Profile & Bank' },
    ],
  },
  {
    id: 'billing',
    label: 'Billing & Quotes',
    icon: '₹',
    children: [
      { id: 'bills', label: 'Tax Bills & Invoices' },
      { id: 'quotations', label: 'Borewell Quotations' },
      { id: 'recovery', label: 'Party Recovery & Ledger' },
    ],
  },
  {
    id: 'operations',
    label: 'Drilling & Stock',
    icon: '⚙',
    children: [
      { id: 'purchases', label: 'Pipe & Material Purchases' },
      { id: 'rigs', label: 'Rigs, Bits & Compressor Stock' },
      { id: 'leads', label: 'Leads, Revival & AI Engineer' },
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
}) {
  const [openMenus, setOpenMenus] = useState({ dashboards: true, billing: true, operations: false });
  const [activeSection, setActiveSection] = useState('overview');
  const [reportCategory, setReportCategory] = useState('all');
  const [topSearch, setTopSearch] = useState('');
  const [inspectedItem, setInspectedItem] = useState(null);
  const [showQuickFormModal, setShowQuickFormModal] = useState(false);

  const [compactCards, setCompactCards] = useState(false);
  const [includeGstInSummary, setIncludeGstInSummary] = useState(true);
  const [viewScope, setViewScope] = useState('current');

  const toggleParentMenu = (id) => {
    setOpenMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allReports = useMemo(
    () =>
      buildAllReports({
        bills,
        quotations,
        purchases,
        expenses,
        companyCode: activeCompany,
      }),
    [bills, quotations, purchases, expenses, activeCompany]
  );

  const visibleReports = useMemo(() => {
    const q = topSearch.trim().toLowerCase();
    return allReports.filter((r) => {
      const catMatch = reportCategory === 'all' || r.category === reportCategory;
      const searchMatch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.metric.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [allReports, reportCategory, topSearch]);

  const ledgerRows = useMemo(() => {
    if (bills.length > 0) {
      return bills.map((b, i) => ({
        id: b.id || `BILL-${101 + i}`,
        code: `#DT${2540 + i}`,
        party: b.partyName || b.clientName || 'Odhav Estate Infrastructure Dev. Ltd',
        date: b.date || '16 Dec 2026',
        total: b.grandTotal || b.total || 0,
        status: b.status || 'Paid',
        method: b.paymentMode || 'HDFC RTGS',
        footage: b.footage || b.depth || 845,
      }));
    }
    return [
      { id: 'DT-1', code: '#DT2545', party: 'Odhav Estate Infrastructure Dev. Ltd', date: '16 Dec 2026', total: 1390380, status: 'Paid', method: 'HDFC RTGS', footage: 1010 },
      { id: 'DT-2', code: '#DT2544', party: 'Naroda Industrial Castings', date: '14 Dec 2026', total: 485000, status: 'Paid', method: 'NEFT', footage: 620 },
      { id: 'DT-3', code: '#DT2543', party: 'Sanand Pharma Packaging Unit', date: '11 Dec 2026', total: 792500, status: 'Pending', method: 'Cheque', footage: 880 },
      { id: 'DT-4', code: '#DT2542', party: 'Vatva Dyeing & Processing Co.', date: '08 Dec 2026', total: 318000, status: 'Paid', method: 'UPI / HDFC', footage: 510 },
      { id: 'DT-5', code: '#DT2541', party: 'Changodar Agro Cold Storage', date: '04 Dec 2026', total: 645000, status: 'Paid', method: 'HDFC RTGS', footage: 760 },
      { id: 'DT-6', code: '#DT2540', party: 'Sarkhej Commercial Plaza', date: '01 Dec 2026', total: 274000, status: 'Pending', method: 'NEFT', footage: 450 },
      { id: 'DT-7', code: '#DT2539', party: 'Kadi Precision Engineering', date: '27 Nov 2026', total: 530000, status: 'Paid', method: 'HDFC RTGS', footage: 690 },
    ];
  }, [bills]);

  const columns = [
    { key: 'code', label: 'Invoice ID', numeric: true },
    { key: 'party', label: 'Billing Party' },
    { key: 'date', label: 'Date' },
    {
      key: 'total',
      label: 'Amount',
      numeric: true,
      render: (r) => <span className="num-tabular font-bold text-slate-800">₹{Number(r.total || 0).toLocaleString('en-IN')}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (r) => {
        const isPaid = String(r.status).toLowerCase() === 'paid';
        return (
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
              isPaid ? 'badge-soft-success' : 'badge-soft-warning'
            }`}
          >
            {r.status}
          </span>
        );
      },
    },
    { key: 'method', label: 'Settlement Mode' },
  ];

  const renderReportMiniChart = (rep) => {
    if (rep.chartType === 'radial') {
      return <SkoteRadialRing percentage={rep.progress ?? 75} color="#556ee6" size={50} />;
    }
    if (rep.chartType === 'sparkline') {
      return <SkoteSparkline data={rep.series} stroke="#34c38f" height={42} />;
    }
    return <SkoteBarChart data={rep.series} height={46} color="#556ee6" />;
  };

  return (
    <div className="min-h-screen flex bg-[#f8f8fb] text-[#495057]">
      <aside className="w-64 shrink-0 bg-[#2a3042] text-[#a6b0cf] hidden md:flex flex-col justify-between">
        <div>
          <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-md bg-[#556ee6] text-white font-extrabold flex items-center justify-center text-xs">
                DT
              </div>
              <div>
                <div className="text-white font-extrabold tracking-wide text-sm">DRILLTRACK</div>
                <div className="text-[10px] text-[#a6b0cf]/80">Executive ERP</div>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white">
              {activeCompany}
            </span>
          </div>

          <div className="p-3 space-y-1.5">
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6a7187]">
              Menu
            </div>

            {PARENT_MENUS.map((parent) => {
              const isOpen = !!openMenus[parent.id];
              return (
                <div key={parent.id} className="rounded-md overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleParentMenu(parent.id)}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-[#a6b0cf] hover:text-white hover:bg-[#32394e] rounded-md transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-4 text-center text-[#556ee6] font-bold">{parent.icon}</span>
                      <span>{parent.label}</span>
                    </span>
                    <span className={`text-[10px] transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
                      ▸
                    </span>
                  </button>

                  <div className={`submenu-collapse ${isOpen ? 'open' : ''}`}>
                    <div className="submenu-inner pl-7 pr-2 py-1 space-y-1">
                      {parent.children.map((child) => {
                        const active = activeSection === child.id;
                        return (
                          <button
                            key={child.id}
                            type="button"
                            onClick={() => setActiveSection(child.id)}
                            className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors cursor-pointer ${
                              active
                                ? 'text-white font-semibold bg-[#556ee6]/20'
                                : 'text-[#a6b0cf] hover:text-white hover:bg-white/5'
                            }`}
                          >
                            {child.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-4 border-t border-white/10 text-[11px] space-y-1">
          <div className="font-semibold text-white">Narnarayan Tubewell Co.</div>
          <div className="text-[#a6b0cf]/80 num-tabular">GSTIN: 24IDMPP4157E1ZA</div>
          <div className="text-[#34c38f] font-semibold">36 Live Reports Active</div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#eff2f7] px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <input
              type="text"
              value={topSearch}
              onChange={(e) => setTopSearch(e.target.value)}
              placeholder="Search 36 reports, metrics, rigs..."
              className="w-full px-3.5 py-1.5 text-xs bg-[#f8f8fb] border border-slate-200 rounded-full focus:bg-white focus:outline-none focus:border-[#556ee6]"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <select
              value={activeCompany}
              onChange={(e) => onCompanyChange && onCompanyChange(e.target.value)}
              className="px-2.5 py-1.5 text-xs font-bold rounded-md border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer"
            >
              <option value="NTC">NTC (Narnarayan)</option>
              <option value="STC">STC (Sahjanand)</option>
            </select>

            <button
              type="button"
              onClick={() => setShowQuickFormModal(true)}
              className="px-3 py-1.5 rounded-md bg-[#556ee6] hover:bg-[#485ec4] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              + Controls &amp; Filters
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('profile')}
              className="flex items-center gap-2 px-2.5 py-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-[#556ee6] text-white text-xs font-bold flex items-center justify-center">
                PP
              </span>
              <span className="hidden sm:inline text-xs font-semibold text-slate-700">Pratham</span>
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              {activeSection === 'profile' ? 'Executive Profile' : 'Dashboard — 36 ERP Reports'}
            </h1>
            <div className="text-xs text-slate-400">
              DRILLTRACK <span className="mx-1">›</span> <span className="text-slate-600 font-semibold">Dashboard</span>
            </div>
          </div>

          {activeSection === 'profile' ? (
            <SkoteProfileView activeCompany={activeCompany} onCompanyChange={onCompanyChange} />
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-4 skote-card skote-card-hover overflow-hidden flex flex-col justify-between">
                  <div className="bg-[#556ee6]/15 px-5 py-4 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-[#556ee6]">Welcome Back !</div>
                      <div className="text-xs text-[#556ee6]/85">DRILLTRACK Executive Suite</div>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-white text-[#556ee6] text-[11px] font-extrabold shadow-xs">
                      {activeCompany}
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <div className="w-11 h-11 rounded-full bg-[#2a3042] text-white font-bold flex items-center justify-center text-sm mb-2">
                        PP
                      </div>
                      <div className="text-sm font-bold text-slate-800">Pratham Patel</div>
                      <div className="text-xs text-slate-500">Ahmedabad Borewell ERP</div>
                    </div>
                    <div className="text-right space-y-2">
                      <div>
                        <div className="text-sm font-extrabold text-slate-800 num-tabular">36</div>
                        <div className="text-[11px] text-slate-400">Live Reports</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveSection('profile')}
                        className="px-3 py-1 rounded-md bg-[#556ee6] hover:bg-[#485ec4] text-white text-[11px] font-semibold cursor-pointer"
                      >
                        View Profile →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {allReports.slice(0, 3).map((kpi) => (
                    <div
                      key={kpi.id}
                      onClick={() => setInspectedItem(kpi)}
                      className="skote-card skote-card-hover p-5 flex flex-col justify-between cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-medium text-slate-500">{kpi.title}</div>
                          <div className="text-lg font-extrabold text-slate-800 mt-1.5 num-tabular">{kpi.metric}</div>
                        </div>
                        <span className="w-9 h-9 rounded-full bg-[#556ee6] text-white flex items-center justify-center text-xs font-bold shrink-0">
                          ₹
                        </span>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-xs">
                        <span className="px-2 py-0.5 rounded font-semibold badge-soft-success num-tabular">
                          {kpi.delta}
                        </span>
                        <span className="text-slate-400">Click for details</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="skote-card p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-slate-800">
                      Borewell &amp; Tubewell Analytics Reports ({visibleReports.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Click any report card to open its detailed popup breakdown
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {REPORT_CATEGORIES.map((cat) => {
                      const active = reportCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setReportCategory(cat.id)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                            active ? 'bg-[#556ee6] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {visibleReports.map((rep) => (
                    <div
                      key={rep.id}
                      onClick={() => setInspectedItem(rep)}
                      className={`border border-slate-100 rounded-lg bg-white hover:border-[#556ee6]/40 skote-card-hover cursor-pointer flex flex-col justify-between ${
                        compactCards ? 'p-3' : 'p-4'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#556ee6]">
                            {rep.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold num-tabular ${
                              rep.trend === 'down' ? 'badge-soft-warning' : 'badge-soft-success'
                            }`}
                          >
                            {rep.delta}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-600 mt-1.5">{rep.title}</div>
                        <div className="text-base font-extrabold text-slate-800 mt-1 num-tabular">{rep.metric}</div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-50">{renderReportMiniChart(rep)}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="skote-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-slate-800">Billing &amp; Settlement Ledger</h2>
                    <p className="text-xs text-slate-500">Search, filter by status, sort columns, or inspect invoice details</p>
                  </div>
                </div>

                <SkoteDataTable
                  rows={ledgerRows}
                  columns={columns}
                  searchKeys={['code', 'party', 'method', 'status']}
                  filterField="status"
                  filterOptions={[
                    { value: 'ALL', label: 'All' },
                    { value: 'Paid', label: 'Paid' },
                    { value: 'Pending', label: 'Pending' },
                  ]}
                  pageSize={5}
                  onRowInspect={(row) => setInspectedItem(row)}
                />
              </div>
            </>
          )}
        </main>
      </div>

      <SkoteDetailModal
        open={!!inspectedItem}
        onClose={() => setInspectedItem(null)}
        title={inspectedItem?.title || inspectedItem?.party || 'Record Details'}
        subtitle={inspectedItem?.subtitle || (inspectedItem?.code ? `Invoice ${inspectedItem.code} • ${inspectedItem.date}` : '')}
        badge={inspectedItem?.metric || inspectedItem?.status}
      >
        {inspectedItem ? (
          <div className="space-y-3 text-xs text-slate-700">
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-lg border border-slate-100">
              <div>
                <div className="text-slate-400">Primary Value</div>
                <div className="text-sm font-extrabold text-slate-800 mt-0.5 num-tabular">
                  {inspectedItem.metric || `₹${Number(inspectedItem.total || 0).toLocaleString('en-IN')}`}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Division</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5">{activeCompany} — Ahmedabad</div>
              </div>
              {inspectedItem.footage ? (
                <div>
                  <div className="text-slate-400">Drilled Footage</div>
                  <div className="text-sm font-bold text-slate-800 mt-0.5 num-tabular">{inspectedItem.footage} FT</div>
                </div>
              ) : null}
              {inspectedItem.method ? (
                <div>
                  <div className="text-slate-400">Payment Mode</div>
                  <div className="text-sm font-bold text-slate-800 mt-0.5">{inspectedItem.method}</div>
                </div>
              ) : null}
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setInspectedItem(null)}
                className="px-4 py-1.5 rounded-md bg-[#556ee6] text-white font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </SkoteDetailModal>

      <SkoteDetailModal
        open={showQuickFormModal}
        onClose={() => setShowQuickFormModal(false)}
        title="Dashboard Display & Form Controls"
        subtitle="Customize report density, scope, and summary toggles"
      >
        <div className="space-y-4">
          <div>
            <div className="text-xs font-bold text-slate-700 mb-1.5">Reporting Period Scope</div>
            <SkoteRadioGroup
              name="viewScope"
              value={viewScope}
              onChange={setViewScope}
              options={[
                { value: 'current', label: 'Current FY (2026-27)' },
                { value: 'quarter', label: 'Q3 Industrial Belt' },
                { value: 'all', label: 'All-Time Cumulative' },
              ]}
            />
          </div>

          <SkoteToggle
            checked={compactCards}
            onChange={setCompactCards}
            label="Compact Report Cards"
            description="Reduce vertical padding inside the 36-report grid"
          />

          <div className="pt-2 border-t border-slate-100">
            <SkoteCheckbox
              checked={includeGstInSummary}
              onChange={setIncludeGstInSummary}
              label="Include GST & HDFC settlement metrics in executive view"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowQuickFormModal(false)}
              className="px-4 py-1.5 rounded-md bg-[#556ee6] text-white text-xs font-bold cursor-pointer"
            >
              Apply
            </button>
          </div>
        </div>
      </SkoteDetailModal>
    </div>
  );
}
