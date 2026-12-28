import React, { useState } from 'react';
import { AiAssistantFab } from './erpExtensions';
const AREA_DEPTH_GUIDE = {
  ghatlodiya: '650–900 FT (heavy compressor flushing recommended)',
  odhav: '600–1,010 FT (8" MS/Fiber casing + logging)',
  bopal: '700–950 FT (multi-stage submersible advised)',
  satellite: '750–1,000 FT (gravel pack + high-CFM air)',
};
export function ClientPortalPanel({
  corp = 'STC',
  isDark = false,
  toggleTheme,
  maintenanceMode = false,
  onOpenAdminLogin,
  onNewLeadSubmit,
}) {
  const [section, setSection] = useState('AI_ENGINEER');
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
              { id: 'HOME', label: 'HOME' },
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
        <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
          {maintenanceMode && (
            <div className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/15 text-xs font-semibold">
              Notice: ERP updates are in progress; client consultation &amp; quote requests remain active.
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
          {(section === 'HOME' || section === 'SERVICES' || section === 'EXECUTED' || section === 'CARD') && (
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