import React, { useState } from 'react';
import { AiAssistantFab } from './erpExtensions';
const AREA_DEPTH_GUIDE = {
  ghatlodiya: '650–900 FT (heavy compressor flushing recommended)',
  odhav: '600–1,010 FT (8" MS/Fiber casing + logging)',
  bopal: '700–950 FT (multi-stage submersible advised)',
  satellite: '750–1,000 FT (gravel pack + high-CFM air)',
};
const HOME_SECTIONS = [
  { id: '01', title: 'Hero & Deep-Aquifer Mandate', tag: 'Overview', body: 'High-capacity rotary and DTH borewell engineering for industrial, commercial, and residential sites.' },
  { id: '02', title: 'Division Selector (NTC / STC / GTC)', tag: 'Divisions', body: 'Switch active operating division for GST/Non-GST billing context, rig dispatch, and support.' },
  { id: '03', title: 'Rotary Rig Operations', tag: 'Drilling', body: 'Deep alluvial and semi-hard formation drilling with mud circulation control.' },
  { id: '04', title: 'DTH Hammer Drilling', tag: 'Drilling', body: 'Fast penetration through hard rock strata with high-pressure air hammers.' },
  { id: '05', title: '8"–12" Casing & Pipe Program', tag: 'Materials', body: 'MS, UPVC, and ISI Cement Fiber casing installations tailored to bore depth.' },
  { id: '06', title: 'Electrical Strata Logging', tag: 'Diagnostics', body: 'Resistivity and gamma logging to pinpoint water-bearing aquifers before casing.' },
  { id: '07', title: 'Graded Gravel Packing', tag: 'Filtration', body: 'Washed quartz gravel pack to prevent sand ingress and extend pump life.' },
  { id: '08', title: '1200/300 CFM Air Flushing', tag: 'Development', body: 'Heavy compressor air-lift development and silt removal for maximum yield.' },
  { id: '09', title: 'Submersible Pump Pairing', tag: 'MEP', body: 'Stage calculation, riser pipe selection, and starter panel coordination.' },
  { id: '10', title: 'Ghatlodiya & West Zone Guide', tag: 'Area Notes', body: 'Typical 650–900 FT depth window with post-drilling flushing.' },
  { id: '11', title: 'Odhav & GIDC Corridor', tag: 'Area Notes', body: 'Industrial estates supported with multi-stage casing and tanker backup.' },
  { id: '12', title: 'Bopal & South-West Growth', tag: 'Area Notes', body: 'Township and high-rise borewells with yield testing.' },
  { id: '13', title: 'Satellite & Prahlad Nagar', tag: 'Area Notes', body: 'Commercial complexes requiring low-noise mobilization.' },
  { id: '14', title: 'Sanand, Changodar & Bavla', tag: 'Gujarat Belt', body: 'Factory utility bores with heavy-duty casing schedules.' },
  { id: '15', title: 'Executed Project Benchmarks', tag: 'Track Record', body: 'Verified footage delivery across housing societies, estates, and farms.' },
  { id: '16', title: 'Sample BOQ & Rate Structure', tag: 'Transparency', body: 'Clear per-foot drilling, casing, logging, tanker, and flushing line items.' },
  { id: '17', title: 'Pre-Drilling Site Checklist', tag: 'Preparation', body: 'Rig entry width, overhead line clearance, water source, and power check.' },
  { id: '18', title: 'Yield & Silt Test Protocol', tag: 'Quality', body: 'Step-by-step discharge verification before handover.' },
  { id: '19', title: 'Safety & Crew Discipline', tag: 'HSE', body: 'PPE compliance, perimeter barricading, and shift supervisor logs.' },
  { id: '20', title: 'Digital Visiting Card & GST Info', tag: 'Credentials', body: 'Instant company verification and direct desk numbers.' },
  { id: '21', title: 'Client Testimonials', tag: 'Trust', body: 'Repeat builders and industrial operators across Ahmedabad.' },
  { id: '22', title: 'Common Borewell FAQs', tag: 'Support', body: 'Answers on depth variance, re-flushing, pipe classes, and payment milestones.' },
  { id: '23', title: 'AI Engineer Consultation Strip', tag: 'Interactive', body: 'Ask Gujarati or English questions on depth, compressor CFM, and budgets.' },
  { id: '24', title: 'Direct Quote & Dispatch Desk', tag: 'Action', body: 'Submit site coordinates for same-day survey scheduling.' },
];
export function ClientPortalPanel({
  corp = 'STC',
  isDark = false,
  toggleTheme,
  maintenanceMode = false,
  onOpenAdminLogin,
  onNewLeadSubmit,
}) {
  const [section, setSection] = useState('HOME');
  const [selectedCorp, setSelectedCorp] = useState(
    corp === 'NTC' ? 'NTC' : corp === 'GTC' ? 'GTC' : 'STC'
  );
  const [mobile, setMobile] = useState('');
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'નમસ્તે! હું DRILLTRACK AI Borewell Engineer છું. તમે બોરવેલ, વિસ્તાર મુજબ ઊંડાઈ, પાઈપ, પંપ, ફ્લશિંગ કે ભાવને લગતો કોઈ પણ સવાલ ગુજરાતી કે English માં પૂછી શકો છો!',
    },
  ]);
  const [quoteForm, setQuoteForm] = useState({
    clientName: '',
    clientPhone: '',
    clientSite: '',
    pipeType: '8" Cement Fiber ISI Class 20',
    notes: '',
  });
  const [quoteSent, setQuoteSent] = useState(false);
  const companyName =
    selectedCorp === 'STC'
      ? 'Sahjanand Tubewell Company'
      : selectedCorp === 'GTC'
        ? 'Gopinath Tubewell Company'
        : 'Narnarayan Tubewell Company';
  function replyForQuestion(q) {
    const low = q.toLowerCase();
    const matchedArea = Object.keys(AREA_DEPTH_GUIDE).find((k) => low.includes(k));
    if (matchedArea) {
      return `${matchedArea.toUpperCase()} વિસ્તાર માટે સામાન્ય અંદાજ: ${AREA_DEPTH_GUIDE[matchedArea]}. ચોક્કસ strata માટે GET QUOTE માં site details મોકલો.`;
    }
    if (low.includes('compressor') || low.includes('flushing') || low.includes('880')) {
      return '800–900+ FT બોરવેલમાં 1200/300 CFM heavy air compressor flushing અને 3" airline જરૂરી પડે છે જેથી silt અને sand સાફ થાય.';
    }
    return `${companyName} (${selectedCorp}) તરફથી: વિસ્તાર, depth અને casing pipe મુજબ exact quotation માટે ઉપર GET QUOTE tab પર inquiry મોકલો અથવા +91 81416 18229 પર સંપર્ક કરો.`;
  }
  function handleAskAi(e) {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = replyForQuestion(trimmed);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }, { role: 'ai', text: reply }]);
    setQuestion('');
    if (typeof onNewLeadSubmit === 'function') {
      onNewLeadSubmit({
        id: Date.now(),
        corp: selectedCorp,
        clientName: 'AI Visitor',
        clientPhone: mobile.trim() || 'Not Provided',
        clientSite: 'Ahmedabad',
        projectType: 'AI Consultation',
        pipeType: 'General Query',
        notes: trimmed,
        status: 'AI_QUERY',
        date: new Date().toISOString().split('T')[0],
      });
    }
  }
  function handleQuoteSubmit(e) {
    e.preventDefault();
    if (!quoteForm.clientName.trim() || !quoteForm.clientSite.trim()) return;
    if (typeof onNewLeadSubmit === 'function') {
      onNewLeadSubmit({
        id: Date.now(),
        corp: selectedCorp,
        clientName: quoteForm.clientName.trim(),
        clientPhone: quoteForm.clientPhone.trim() || 'Not Provided',
        clientSite: quoteForm.clientSite.trim(),
        projectType: 'Borewell Quotation',
        pipeType: quoteForm.pipeType,
        notes: quoteForm.notes.trim(),
        status: 'NEW_LEAD',
        date: new Date().toISOString().split('T')[0],
      });
    }
    setQuoteSent(true);
    setQuoteForm({ clientName: '', clientPhone: '', clientSite: '', pipeType: '8" Cement Fiber ISI Class 20', notes: '' });
  }
  return (
    <div
      className={`min-h-screen flex flex-col justify-between ${
        isDark ? 'bg-[#09090B] text-zinc-100' : 'bg-[#F6F3EC] text-zinc-900'
      }`}
    >
      <div>
        <div className="bg-[#121316] text-amber-300 text-[10px] sm:text-xs font-mono-num tracking-wider text-center py-1.5 px-3">
          DRILLTRACK ENGINEERING DESK • AHMEDABAD &amp; GUJARAT • CALL: +91 81416 18229
        </div>
        <header
          className={`sticky top-0 z-30 border-b px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 ${
            isDark ? 'bg-[#111216]/95 border-zinc-800' : 'bg-white/95 border-stone-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#121214] text-[#F5DC8B] font-extrabold flex items-center justify-center border border-amber-500/40">
              DT
            </div>
            <div>
              <p className="font-extrabold text-sm tracking-tight">DRILLTRACK</p>
              <p className="text-[11px] opacity-70">Deep-Aquifer Drilling &amp; Tubewell Engineering</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            {[
              { id: 'HOME', label: 'HOME (24)' },
              { id: 'SERVICES', label: 'SERVICES' },
              { id: 'EXECUTED', label: 'EXECUTED PLANS' },
              { id: 'AI_ENGINEER', label: 'AI ENGINEER' },
              { id: 'GET_QUOTE', label: 'GET QUOTE' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition ${
                  section === tab.id
                    ? 'bg-[#121214] text-[#F5DC8B]'
                    : 'opacity-75 hover:opacity-100 hover:bg-zinc-500/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2 text-xs">
            <select
              value={selectedCorp}
              onChange={(e) => setSelectedCorp(e.target.value)}
              className={`px-2.5 py-1.5 rounded-lg font-mono-num font-bold border outline-none ${
                isDark ? 'bg-[#181A20] border-zinc-700 text-amber-300' : 'bg-[#F6F3EC] border-stone-300 text-zinc-900'
              }`}
            >
              <option value="NTC">NTC</option>
              <option value="STC">STC</option>
              <option value="GTC">GTC</option>
            </select>
            <button
              type="button"
              onClick={() => setSection('CARD')}
              className={`px-3 py-1.5 rounded-lg font-semibold border ${
                isDark ? 'border-zinc-700 bg-[#181A20]' : 'border-stone-300 bg-white'
              }`}
            >
              Digital Card
            </button>
            {typeof toggleTheme === 'function' && (
              <button
                type="button"
                onClick={toggleTheme}
                className={`px-2.5 py-1.5 rounded-lg border font-bold ${
                  isDark ? 'border-zinc-700 bg-[#181A20]' : 'border-stone-300 bg-white'
                }`}
                title="Toggle Theme"
              >
                {isDark ? '☀' : '☾'}
              </button>
            )}
            {typeof onOpenAdminLogin === 'function' && (
              <button
                type="button"
                onClick={onOpenAdminLogin}
                className="px-3.5 py-1.5 rounded-lg bg-[#121214] text-[#F5DC8B] font-extrabold border border-amber-500/40 hover:bg-zinc-800 transition"
              >
                Admin
              </button>
            )}
          </div>
        </header>
        <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-5">
          {maintenanceMode && (
            <div className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/15 text-xs font-semibold">
              Notice: ERP updates are in progress; client consultation &amp; quote requests remain active.
            </div>
          )}
          {section === 'HOME' && (
            <div className="space-y-5">
              <section
                className={`rounded-2xl border p-6 flex flex-wrap items-center justify-between gap-4 ${
                  isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'
                }`}
              >
                <div className="space-y-1 max-w-2xl">
                  <p className="text-[11px] font-mono-num uppercase tracking-wider text-amber-600 font-bold">
                    {companyName} ({selectedCorp}) • {HOME_SECTIONS.length} Home Sections
                  </p>
                  <h1 className="text-2xl font-extrabold">
                    Complete Borewell &amp; Tubewell Engineering Portal
                  </h1>
                  <p className="text-xs sm:text-sm opacity-80">
                    Every operational, technical, area-wise, and billing-reference section is laid out below for client review.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSection('AI_ENGINEER')}
                    className="px-4 py-2.5 rounded-xl bg-[#121214] text-[#F5DC8B] text-xs font-extrabold"
                  >
                    Open AI Engineer
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection('GET_QUOTE')}
                    className="px-4 py-2.5 rounded-xl bg-amber-500 text-zinc-950 text-xs font-extrabold"
                  >
                    Get Quote
                  </button>
                </div>
              </section>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {HOME_SECTIONS.map((sec) => (
                  <article
                    key={sec.id}
                    className={`rounded-2xl border p-4 space-y-2 ${
                      isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono-num">
                      <span className="font-bold text-amber-600">SECTION {sec.id}</span>
                      <span className="opacity-65">{sec.tag}</span>
                    </div>
                    <h2 className="font-bold text-sm">{sec.title}</h2>
                    <p className="text-xs opacity-80 leading-relaxed">{sec.body}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
          {section === 'AI_ENGINEER' && (
            <section
              className={`rounded-2xl border p-5 sm:p-7 space-y-4 shadow-sm ${
                isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono-num uppercase tracking-wider text-amber-600 font-bold">
                    DRILLTRACK AI ENGINEER • {selectedCorp} ({companyName})
                  </p>
                  <h1 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                    Borewell &amp; Aquifer Consultation
                  </h1>
                </div>
                <input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Optional Mobile No."
                  className={`px-3.5 py-2 rounded-xl border text-xs outline-none ${
                    isDark ? 'bg-[#0C0D11] border-zinc-700' : 'bg-[#FAF8F4] border-stone-300'
                  }`}
                />
              </div>
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl px-4 py-3 text-xs sm:text-sm max-w-3xl ${
                      m.role === 'user'
                        ? 'ml-auto bg-[#121214] text-white font-semibold'
                        : isDark
                          ? 'bg-[#1C1E26] border border-zinc-800 text-zinc-100'
                          : 'bg-[#F8F6F1] border border-stone-200 text-zinc-800'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>
              <form onSubmit={handleAskAi} className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="તમારો કોઈ પણ સવાલ અહીં લખો (ગુજરાતી અથવા English)..."
                  className={`flex-1 px-4 py-3 rounded-xl border text-xs sm:text-sm outline-none ${
                    isDark ? 'bg-[#0C0D11] border-zinc-700' : 'bg-white border-stone-300'
                  }`}
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#121214] text-[#F5DC8B] font-extrabold text-xs sm:text-sm hover:bg-zinc-800 transition"
                >
                  Ask AI
                </button>
              </form>
            </section>
          )}
          {section === 'GET_QUOTE' && (
            <section
              className={`rounded-2xl border p-5 sm:p-7 space-y-4 ${
                isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'
              }`}
            >
              <h2 className="text-xl font-extrabold">Request Borewell Quotation ({selectedCorp})</h2>
              <form onSubmit={handleQuoteSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input
                  required
                  value={quoteForm.clientName}
                  onChange={(e) => setQuoteForm({ ...quoteForm, clientName: e.target.value })}
                  placeholder="Party / Builder Name *"
                  className={`p-3 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-700' : 'bg-[#FAF8F4] border-stone-300'}`}
                />
                <input
                  value={quoteForm.clientPhone}
                  onChange={(e) => setQuoteForm({ ...quoteForm, clientPhone: e.target.value })}
                  placeholder="Phone / WhatsApp No."
                  className={`p-3 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-700' : 'bg-[#FAF8F4] border-stone-300'}`}
                />
                <input
                  required
                  value={quoteForm.clientSite}
                  onChange={(e) => setQuoteForm({ ...quoteForm, clientSite: e.target.value })}
                  placeholder="Site Location (e.g. Ghatlodiya, Odhav) *"
                  className={`p-3 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-700' : 'bg-[#FAF8F4] border-stone-300'}`}
                />
                <input
                  value={quoteForm.pipeType}
                  onChange={(e) => setQuoteForm({ ...quoteForm, pipeType: e.target.value })}
                  placeholder="Pipe / Casing Spec"
                  className={`p-3 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-700' : 'bg-[#FAF8F4] border-stone-300'}`}
                />
                <textarea
                  rows={3}
                  value={quoteForm.notes}
                  onChange={(e) => setQuoteForm({ ...quoteForm, notes: e.target.value })}
                  placeholder="Depth estimate, logging, gravel pack, compressor flushing notes..."
                  className={`sm:col-span-2 p-3 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-700' : 'bg-[#FAF8F4] border-stone-300'}`}
                />
                <button
                  type="submit"
                  className="sm:col-span-2 py-3 rounded-xl bg-amber-500 text-zinc-950 font-extrabold hover:bg-amber-400 transition"
                >
                  Submit Quotation Request
                </button>
              </form>
              {quoteSent && (
                <p className="text-xs font-bold text-emerald-500">
                  Inquiry submitted to {companyName} ERP Leads!
                </p>
              )}
            </section>
          )}
          {(section === 'SERVICES' || section === 'EXECUTED' || section === 'CARD') && (
            <section
              className={`rounded-2xl border p-5 sm:p-7 space-y-4 ${
                isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'
              }`}
            >
              <h2 className="text-xl font-extrabold">{companyName} ({selectedCorp})</h2>
              <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
                Rotary &amp; DTH tubewell drilling, MS/UPVC/Cement Fiber casing, electrical strata logging,
                gravel packing, high-CFM air compressor flushing, and submersible pump installation across
                Ahmedabad &amp; Gujarat.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#FAF8F4] border-stone-200'}`}>
                  <p className="font-bold text-amber-500">Head Office</p>
                  <p className="mt-1">Ghatlodiya, Ahmedabad - 380061</p>
                </div>
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#FAF8F4] border-stone-200'}`}>
                  <p className="font-bold text-amber-500">Direct Desk</p>
                  <p className="mt-1 font-mono-num">+91 81416 18229 / 6353045610</p>
                </div>
                <div className={`p-4 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#FAF8F4] border-stone-200'}`}>
                  <p className="font-bold text-amber-500">Authority</p>
                  <p className="mt-1">Pratham Patel</p>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
      <footer
        className={`border-t px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs ${
          isDark ? 'bg-[#111216] border-zinc-800 text-zinc-400' : 'bg-white border-stone-300 text-zinc-600'
        }`}
      >
        <span>DRILLTRACK • Ghatlodiya, Ahmedabad - 380061</span>
        <span>Sole Authority: <strong>Pratham Patel</strong></span>
      </footer>
      <AiAssistantFab corp={selectedCorp} isDark={Boolean(isDark)} />
    </div>
  );
}
export default ClientPortalPanel;