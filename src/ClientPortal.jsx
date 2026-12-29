import React, { useMemo, useState } from 'react';
import { AiAssistantFab } from './erpExtensions';
const CORP_META = {
  NTC: {
    code: 'NTC',
    name: 'Narnarayan Tubewell Company',
    taxBadge: 'GST REGISTERED',
    gstin: '24IDMPP4157E1ZA',
    billingNote: 'GST Tax Invoice & Statutory E-Way / Challan Ready',
  },
  STC: {
    code: 'STC',
    name: 'Sahjanand Tubewell Company',
    taxBadge: 'NON-GST DIVISION',
    gstin: 'Division Billing',
    billingNote: 'Non-GST Contract & Labor Bill Format',
  },
  GTC: {
    code: 'GTC',
    name: 'Gopinath Tubewell Company',
    taxBadge: 'NON-GST DIVISION',
    gstin: 'Division Billing',
    billingNote: 'Non-GST Heavy Rig & Flushing Bill Format',
  },
};
const EXECUTED_PLANS = [
  {
    id: 'gidc-deep',
    title: 'GIDC & Industrial Borewells',
    area: 'Ahmedabad & Gujarat Corridors',
    depth: '1000+ ft',
    casing: 'MS / Slotted & Air-Lift',
    tankers: 'On-Site Fleet',
    amount: 'Turnkey Scope',
    ref: 'Verified Execution',
  },
  {
    id: 'casing-pack',
    title: 'Casing & Gravel Pack Works',
    area: 'Changodar / Sanand / Odhav Belt',
    depth: 'Custom Depth',
    casing: 'MS / UPVC / Cement Fiber',
    tankers: 'Logged Stages',
    amount: 'Contract Basis',
    ref: 'Field QA',
  },
  {
    id: 'flushing-pump',
    title: 'Compressor Flushing & Lowering',
    area: 'Multi-Division Operations',
    depth: 'Yield Tested',
    casing: '1200 / 300 CFM + Pump',
    tankers: 'Metered Supply',
    amount: 'Handover Ready',
    ref: 'NTC / STC / GTC',
  },
];
const SERVICES_LIST = [
  { title: 'Rotary & DTH Tubewell Drilling', spec: 'Deep-aquifer borewells up to 1000+ ft with strata logging.' },
  { title: 'MS / UPVC / Cement Fiber Casing', spec: 'Plain & slotted pipe lowering with graded gravel packing.' },
  { title: '1200 / 300 CFM Compressor Flushing', spec: 'High-discharge air-lift development & yield testing.' },
  { title: 'Submersible Pump Lowering', spec: 'Riser assembly, cable dressing, panel check & handover.' },
];
export function ClientPortal({ corp = 'NTC', onOpenAdminLogin, onOpenLogin, onNewLeadSubmit, onSaveLead }) {
  const [selectedCorp, setSelectedCorp] = useState(
    corp === 'STC' || corp === 'GTC' ? corp : 'NTC'
  );
  const [activeTab, setActiveTab] = useState('HOME');
  const [quoteForm, setQuoteForm] = useState({
    clientName: '',
    clientPhone: '',
    clientSite: '',
    depthFt: '810',
    pipeType: '8" MS / Slotted',
    tankers: '40',
    notes: '',
  });
  const [quoteError, setQuoteError] = useState('');
  const [quoteSent, setQuoteSent] = useState(false);
  const meta = CORP_META[selectedCorp] || CORP_META.NTC;
  const estimate = useMemo(() => {
    const ft = Math.max(200, Number(quoteForm.depthFt || 0));
    const tn = Math.max(0, Number(quoteForm.tankers || 0));
    const base = ft * 1280 + tn * 600;
    const gst = selectedCorp === 'NTC' ? Math.round(base * 0.18) : 0;
    return { base, gst, total: base + gst };
  }, [quoteForm.depthFt, quoteForm.tankers, selectedCorp]);
  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const digits = quoteForm.clientPhone.replace(/\D/g, '');
    if (!quoteForm.clientName.trim() || digits.length < 10 || !quoteForm.clientSite.trim()) {
      setQuoteError('Please enter Party/Company Name, valid 10-digit Mobile, and Site/Area.');
      setQuoteSent(false);
      return;
    }
    setQuoteError('');
    const saveLead = onNewLeadSubmit || onSaveLead; if (typeof saveLead === 'function') {
      saveLead({
        corp: selectedCorp,
        clientName: quoteForm.clientName.trim(),
        clientPhone: digits,
        clientSite: quoteForm.clientSite.trim(),
        pipeType: quoteForm.pipeType,
        notes: `${quoteForm.depthFt} ft • ${quoteForm.tankers} tankers • ${quoteForm.notes.trim()}`.trim(),
      });
    }
    setQuoteSent(true);
    setQuoteForm({
      clientName: '',
      clientPhone: '',
      clientSite: '',
      depthFt: '810',
      pipeType: '8" MS / Slotted',
      tankers: '40',
      notes: '',
    });
  };
  return (
    <div className="dt-unified-shell min-h-screen bg-[#f6f3ea] text-[#121214]">
      <div className="bg-[#121214] text-[#f5dc8b] text-[11px] font-mono-num py-2 px-4 text-center tracking-wide">
        DRILLTRACK ENGINEERING DESK • GHATLODIYA, AHMEDABAD • CALL: +91 81416 18229 / 6353045610
      </div>
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3 flex-nowrap overflow-x-auto">
          <div>
            <p className="text-sm font-extrabold tracking-tight">DRILLTRACK</p>
            <p className="text-[11px] text-zinc-500">
              {meta.name} • {meta.taxBadge} ({meta.gstin})
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            {[
              { id: 'HOME', label: 'Home' },
              { id: 'SERVICES', label: 'Services' },
              { id: 'EXECUTED', label: 'Executed Plans' },
              { id: 'QUOTE', label: 'Get Quote' },
              { id: 'ERP_DEMO', label: 'ERP License Demo' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl transition ${
                  activeTab === tab.id
                    ? 'bg-[#121214] text-[#f5dc8b]'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <select
              value={selectedCorp}
              onChange={(e) => setSelectedCorp(e.target.value)}
              aria-label="Billing Division"
              className="px-2.5 py-1.5 rounded-xl border border-black/15 bg-white text-xs font-bold"
            >
              <option value="NTC">NTC (GST)</option>
              <option value="STC">STC (Non-GST)</option>
              <option value="GTC">GTC (Non-GST)</option>
            </select>
            <button
              type="button"
              onClick={() => { const openGate = onOpenAdminLogin || onOpenLogin; if (typeof openGate === "function") openGate(selectedCorp); }}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-zinc-950 text-xs font-extrabold hover:bg-amber-400"
            >
              ERP / Supervisor Login
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {activeTab === 'HOME' && (
          <>
            <section className="dt-unified-card p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              <div className="lg:col-span-2 space-y-3">
                <span className="dt-field-badge">{meta.billingNote}</span>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  Industrial Tubewell Contracting &amp; Live ERP Platform
                </h1>
                <p className="text-sm text-zinc-600 max-w-2xl">
                  Built for owners and site engineers who need verifiable borewell execution, GST/Non-GST billing,
                  party ledgers, and rig telemetry in one system.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('QUOTE')}
                    className="px-4 py-2.5 rounded-xl bg-[#121214] text-[#f5dc8b] text-xs font-bold"
                  >
                    Request Site Quotation
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('ERP_DEMO')}
                    className="px-4 py-2.5 rounded-xl border border-black/15 text-xs font-bold"
                  >
                    Inspect ERP License Preview
                  </button>
                </div>
              </div>
              <div className="rounded-2xl bg-[#f6f3ea] p-4 border border-black/10 space-y-2 text-xs">
                <p className="font-bold text-amber-800 uppercase tracking-wider">Billing Desk Context</p>
                <p><span className="text-zinc-500">Firm:</span> <strong>{meta.name}</strong></p>
                <p><span className="text-zinc-500">Tax Mode:</span> <strong>{meta.taxBadge}</strong></p>
                <p><span className="text-zinc-500">Reference:</span> <strong>{meta.gstin}</strong></p>
                <p><span className="text-zinc-500">Authority:</span> <strong>Pratham Patel</strong></p>
              </div>
            </section>
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EXECUTED_PLANS.map((item) => (
                <div key={item.id} className="dt-unified-card p-5 space-y-1.5">
                  <p className="text-[11px] font-mono-num text-amber-700 font-bold">{item.ref}</p>
                  <h2 className="font-bold text-sm">{item.title}</h2>
                  <p className="text-xs text-zinc-500">{item.area} • {item.depth} • {item.tankers}</p>
                  <p className="text-sm font-extrabold font-mono-num pt-1">{item.amount}</p>
                </div>
              ))}
            </section>
          </>
        )}
        {activeTab === 'SERVICES' && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICES_LIST.map((srv) => (
              <div key={srv.title} className="dt-unified-card p-5 space-y-2">
                <span className="dt-field-badge">{selectedCorp} SCOPE</span>
                <h2 className="font-bold text-base">{srv.title}</h2>
                <p className="text-xs text-zinc-600">{srv.spec}</p>
              </div>
            ))}
          </section>
        )}
        {activeTab === 'EXECUTED' && (
          <section className="dt-unified-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold text-base">Executed Borewell &amp; Labor Records</h2>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-xl bg-[#121214] text-[#f5dc8b] text-xs font-bold"
              >
                Print Proof Sheet
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="dt-field-table w-full text-xs text-left">
                <thead>
                  <tr><th>Project</th><th>Location</th><th>Depth</th><th>Casing / Work</th><th>Tankers</th><th>Status / Value</th></tr>
                </thead>
                <tbody>
                  {EXECUTED_PLANS.map((p) => (
                    <tr key={p.id}>
                      <td className="font-bold">{p.title}</td>
                      <td>{p.area}</td>
                      <td className="font-mono-num">{p.depth}</td>
                      <td>{p.casing}</td>
                      <td className="font-mono-num">{p.tankers}</td>
                      <td className="font-mono-num font-bold text-emerald-700">{p.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {activeTab === 'QUOTE' && (
          <section className="dt-unified-card p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form onSubmit={handleQuoteSubmit} className="lg:col-span-2 space-y-3 text-xs">
              <h2 className="font-bold text-base">Validated Quotation Request ({meta.code})</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={quoteForm.clientName}
                  onChange={(e) => setQuoteForm({ ...quoteForm, clientName: e.target.value })}
                  placeholder="Party / Company Name *"
                  className="p-2.5 rounded-xl border border-black/15 bg-white"
                />
                <input
                  value={quoteForm.clientPhone}
                  onChange={(e) => setQuoteForm({ ...quoteForm, clientPhone: e.target.value })}
                  placeholder="10-Digit Mobile *"
                  className="p-2.5 rounded-xl border border-black/15 bg-white"
                />
                <input
                  value={quoteForm.clientSite}
                  onChange={(e) => setQuoteForm({ ...quoteForm, clientSite: e.target.value })}
                  placeholder="Site / GIDC / Village *"
                  className="p-2.5 rounded-xl border border-black/15 bg-white"
                />
                <select
                  value={quoteForm.pipeType}
                  onChange={(e) => setQuoteForm({ ...quoteForm, pipeType: e.target.value })}
                  className="p-2.5 rounded-xl border border-black/15 bg-white"
                >
                  <option value='8" MS / Slotted'>8&quot; MS / Slotted</option>
                  <option value='8" UPVC Heavy'>8&quot; UPVC Heavy</option>
                  <option value='Cement Fiber Casing'>Cement Fiber Casing</option>
                </select>
                <input
                  type="number"
                  min="200"
                  value={quoteForm.depthFt}
                  onChange={(e) => setQuoteForm({ ...quoteForm, depthFt: e.target.value })}
                  placeholder="Depth (FT)"
                  className="p-2.5 rounded-xl border border-black/15 bg-white font-mono-num"
                />
                <input
                  type="number"
                  min="0"
                  value={quoteForm.tankers}
                  onChange={(e) => setQuoteForm({ ...quoteForm, tankers: e.target.value })}
                  placeholder="Tankers (Nos.)"
                  className="p-2.5 rounded-xl border border-black/15 bg-white font-mono-num"
                />
              </div>
              <textarea
                rows={3}
                value={quoteForm.notes}
                onChange={(e) => setQuoteForm({ ...quoteForm, notes: e.target.value })}
                placeholder="Strata / compressor / delivery notes"
                className="w-full p-2.5 rounded-xl border border-black/15 bg-white"
              />
              {quoteError && <p className="text-rose-600 font-semibold">{quoteError}</p>}
              {quoteSent && <p className="text-emerald-700 font-bold">Inquiry saved to {meta.code} leads desk.</p>}
              <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-extrabold">
                Submit Validated Quote
              </button>
            </form>
            <div className="rounded-2xl bg-[#f6f3ea] p-5 border border-black/10 space-y-2 text-xs">
              <p className="font-bold uppercase tracking-wider text-amber-800">Indicative Estimate</p>
              <div className="flex justify-between"><span>Base Scope</span><strong className="font-mono-num">₹{estimate.base.toLocaleString('en-IN')}</strong></div>
              <div className="flex justify-between"><span>Tax ({selectedCorp === 'NTC' ? '18% GST' : 'Non-GST'})</span><strong className="font-mono-num">₹{estimate.gst.toLocaleString('en-IN')}</strong></div>
              <div className="border-t border-black/10 pt-2 flex justify-between text-sm">
                <span className="font-bold">Approx. Total</span>
                <strong className="font-mono-num">₹{estimate.total.toLocaleString('en-IN')}</strong>
              </div>
            </div>
          </section>
        )}
        {activeTab === 'ERP_DEMO' && (
          <section className="dt-unified-card p-6 space-y-4">
            <h2 className="font-bold text-base">Drilltrack ERP License Capabilities (Contractor Demo)</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              {[
                { k: 'Multi-Division Billing', v: 'NTC GST + STC/GTC Non-GST invoices & challans' },
                { k: 'Party & Vendor Ledger', v: 'Live receivables, payables, recovery ratio & aging' },
                { k: 'Supervisor Field Mode', v: 'PIN-locked rig logs, flushing & tanker entries' },
                { k: 'Print & Export Ready', v: 'Clean A4 bill sheets, quotes & CSV audit reports' },
              ].map((m) => (
                <div key={m.k} className="p-4 rounded-xl bg-[#f6f3ea] border border-black/10">
                  <p className="font-bold">{m.k}</p>
                  <p className="text-zinc-600 mt-1">{m.v}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <div className="no-print"><AiAssistantFab corp={selectedCorp} /></div>
    </div>
  );
}
export default ClientPortal;
export const ClientPortalPanel = ClientPortal;
