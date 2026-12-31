import { EXECUTED_BILLS, TURNOVER_SUMMARY } from './data/executedBills';
import React, { useMemo, useState } from 'react';
import './drilltrack-field.css';
const AQUIFER_ZONES = [
  {
    id: 'gidc',
    label: 'Industrial GIDC',
    zone: 'Industrial Zones (Odhav, Naroda, Vatva, Changodar)',
    depth: '650 - 1,010 FT',
    casing: '8" x 6.35mm Jindal MS Steel or Class-20 Cement Fiber + Strainer',
    note: 'High continuous discharge required for industrial plants; multi-stage gravel packing & high-pressure air development mandatory.',
  },
  {
    id: 'city',
    label: 'City & Society',
    zone: 'Ghatlodiya, SG Highway, Bodakdev, Satellite & Prahlad Nagar',
    depth: '450 - 820 FT',
    casing: '6" / 8" ISI Class-20 Cement Fiber + MS Collar Joints',
    note: 'Low-noise rig positioning, clean mud-pit circulation, and neat society handover documentation.',
  },
  {
    id: 'agri',
    label: 'Outstation & Agri',
    zone: 'Sanand, Kalol, Prantij, Mehsana & Highway Corridors',
    depth: '550 - 1,350 FT',
    casing: '8" / 10" Heavy DTH Casing + Slotted Pipe Assembly',
    note: 'Deep-aquifer yield testing, compressor flushing, and submersible pump alignment.',
  },
];
const SERVICES_LIST = [
  { title: 'Rotary & DTH Borewell Drilling', desc: 'Deep-aquifer drilling up to 1,500 FT with geological depth logging.' },
  { title: 'MS & ISI Cement-Fiber Casing', desc: 'Jindal MS steel pipes, ISI Class-20 casing, gravel packing & sealing.' },
  { title: 'High-Pressure Air Flushing', desc: 'Yield recovery, silt clearing, and discharge verification.' },
  { title: 'Submersible Pump & Panel Setup', desc: 'KSB/CRI alignment, riser piping, control panels & site handover.' },
];
const EXECUTED_PLANS = EXECUTED_BILLS.map((b) => ({ id: b.id, title: `${b.party} (${b.company})`, area: b.area, scope: b.work, date: b.date, amount: b.total, invNo: b.invNo }));
export function ClientPortalPanel(props = {}) {
  const {
    onOpenAdminLogin,
    onSubmitLead,
    executedCount = TURNOVER_SUMMARY.totalExecutedCount,
    corpConfig,
    isDark: controlledDark,
    onToggleTheme,
  } = props;
  const [localDark, setLocalDark] = useState(false);
  const isDark = typeof controlledDark === 'boolean' ? controlledDark : localDark;
  const [activeTab, setActiveTab] = useState('home');
  const [zoneId, setZoneId] = useState('gidc');
  const [showCardModal, setShowCardModal] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  
  const [aiHistory, setAiHistory] = useState([]);
  
  const [leadForm, setLeadForm] = useState({ name: '', phone: '', area: 'Ghatlodiya, Ahmedabad', notes: '' });
  const [leadSent, setLeadSent] = useState(false);
  const activeZone = useMemo(
    () => AQUIFER_ZONES.find((z) => z.id === zoneId) || AQUIFER_ZONES[0],
    [zoneId]
  );
  const signatoryName = corpConfig?.signatory ?? 'Pratham Patel';
  const handleToggleTheme = () => {
    if (typeof onToggleTheme === 'function') {
      onToggleTheme();
    } else {
      setLocalDark((prev) => !prev);
      document.documentElement.classList.toggle('dark');
    }
  };
    const handleAskAi = async (e) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    const rawQ =
      (typeof aiQuestion !== 'undefined' ? aiQuestion : '') ||
      (typeof aiPrompt !== 'undefined' ? aiPrompt : '') ||
      (typeof question !== 'undefined' ? question : '');
    const q = String(rawQ || '').trim();
    /* DT_HELLO_GREETING */
    if (!q) {
      setAiAnswer('નમસ્તે! Borewell depth, casing (MS/PVC), gravel pack, કે Odhav/Ghatlodiya/Bopal/Sanand site estimate વિશે પૂછો.');
      return;
    }
    const lower = q.toLowerCase();
    if (lower.includes('casing') || lower.includes('pipe') || lower.includes('ms')) {
      setAiAnswer('For GIDC & deep bores, 8" x 6.35mm Jindal MS Steel or ISI Class-20 Cement Fiber with proper gravel pack is recommended.');
    }
    // 1) Primary: Vercel /api/ai streaming proxy
    try {
      setAiAnswer('Streaming...');
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: q, context: 'Drilltrack Client Portal • Narnarayan & Sahjanand Tubewell, Ahmedabad' })
      });
      if (res.ok && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = '';
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          if (acc.trim()) setAiAnswer(acc);
        }
        if (acc.trim()) return;
      }
    } catch {
      // fall through to direct key or local estimator
    }
    // 2) Secondary: Browser Gemini key (if set)
    const apiKey =
      (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) ||
      (typeof window !== 'undefined' && window.localStorage && window.localStorage.getItem('dt_gemini_key')) ||
      '';
    if (apiKey) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `You are Drilltrack AI Borewell Engineer (Ahmedabad). Answer concisely in user language: ${q}` }] }]
          })
        });
        const d = await r.json();
        const txt = d?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (txt) {
          setAiAnswer(txt.trim());
          return;
        }
      } catch {
        // fall through to local estimator
      }
    }
    // 3) Guaranteed local borewell engineering estimate
    const area =
      lower.includes('odhav') ? 'Odhav (GIDC / Industrial)' :
      lower.includes('ghatlodiya') ? 'Ghatlodiya (West Ahmedabad)' :
      lower.includes('bopal') ? 'Bopal / South Bopal' :
      lower.includes('sanand') ? 'Sanand Corridor' : 'Ahmedabad / Gujarat';
    const depthMatch = lower.match(/(\d{3,4})\s*(ft|feet|f)/);
    const depthFt = depthMatch ? Number(depthMatch[1]) : 650;
    const estLow = depthFt * 380;
    const estHigh = depthFt * 620;
    setAiAnswer(
      `Area: ${area} • Depth: ~${depthFt} ft (city 450-820 ft, industrial 650-1,010+ ft)\n` +
      `Indicative Drilling + Casing Estimate: ₹${estLow.toLocaleString('en-IN')} - ₹${estHigh.toLocaleString('en-IN')}\n` +
      `Recommended: Pilot hole + electrical logging, MS/PVC slotted casing, gravel pack & compressor flushing.`
    );
  };
  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.phone.trim()) return;
    if (typeof onSubmitLead === 'function') {
      await onSubmitLead(leadForm);
    }
    setLeadSent(true);
    setLeadForm({ name: '', phone: '', area: 'Ghatlodiya, Ahmedabad', notes: '' });
  };
  const openAdmin = () => {
    if (typeof onOpenAdminLogin === 'function') {
      onOpenAdminLogin();
    }
  };
  return (
    <div
      data-dt-shell="client"
      className={`min-h-screen flex flex-col ${isDark ? 'dt-poster-dark text-zinc-100' : 'dt-poster-light text-zinc-900'}`}
    >
      {/* Top Announcement Strip */}
      <div className="w-full bg-[#111215] text-zinc-200 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase py-1.5 px-4 text-center font-medium">
        DRILLTRACK ENGINEERING DESK • AHMEDABAD &amp; GUJARAT • CALL: +91 81416 18229
      </div>
      {/* Main Header */}
      <header className="sticky top-0 z-30 border-b border-stone-300/70 bg-[#f7f4ed]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="w-9 h-9 rounded-lg bg-[#111215] text-[#f5dc8b] font-black text-xs flex items-center justify-center border border-amber-500/40">
              DT
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-black tracking-wide text-zinc-900">DRILLTRACK</span>
              <span className="block text-[10px] text-stone-500">Deep-Aquifer Drilling &amp; Tubewell Engineering</span>
            </span>
          </button>
          <nav className="hidden md:flex items-center gap-1 text-[11px] font-bold tracking-[0.08em] uppercase">
            {[
              { id: 'home', label: 'HOME' },
              { id: 'services', label: 'SERVICES' },
              { id: 'executed', label: 'EXECUTED PLANS' },
              { id: 'ai', label: 'AI ENGINEER' },
              { id: 'quote', label: 'GET QUOTE' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-md transition ${
                  activeTab === item.id
                    ? 'bg-[#111215] text-white'
                    : 'text-stone-600 hover:text-zinc-900 hover:bg-stone-200/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCardModal(true)}
              className="px-3 py-1.5 rounded-md text-xs font-semibold border border-stone-300 bg-white/90 text-zinc-800 hover:bg-stone-100"
            >
              Digital Card
            </button>
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-md border border-stone-300 bg-white/90 text-zinc-800 flex items-center justify-center text-xs hover:bg-stone-100"
            >
              ◐
            </button>
            <button
              type="button"
              onClick={openAdmin}
              className="px-3 py-1.5 rounded-md text-xs font-bold bg-[#111215] text-white hover:bg-zinc-800"
            >
              Admin (0)
            </button>
          </div>
        </div>
      </header>
      {/* Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 space-y-6">
        {activeTab === 'home' && (
          <>
            {/* Hero Card */}
            <section className="dt-box-grid dt-client-shell dt-unified-card bg-[#fffdf9]/95 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center px-2.5 py-1 rounded bg-[#f4efe4] border border-stone-300/70 text-[10px] font-bold tracking-[0.14em] uppercase text-stone-700">
                  DRILLTRACK • GUJARAT INFRASTRUCTURE
                </div>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 leading-[1.06]">
                  Precision Deep-Aquifer Drilling &amp; Tubewell Engineering
                </h1>
                <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
                  ઇન્ડસ્ટ્રીયલ GIDC પ્લાન્ટ્સ, કોમર્શિયલ પ્રોજેક્ટ્સ અને રહેણાંક સોસાયટીઓ માટે હાઈ-પ્રેશર DTH અને Rotary રિગ મશીનરી દ્વારા સંપૂર્ણ ISI/ISO ધોરણો મુજબ ટ્યુબવેલ ડ્રિલિંગ, કેસિંગ અને કોમ્પ્રેસર ફ્લશિંગ સોલ્યુશન્સ.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('quote')}
                    className="px-4 py-2.5 rounded-md text-xs font-bold bg-[#111215] text-white hover:bg-zinc-800"
                  >
                    REQUEST SITE SURVEY ↗
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('executed')}
                    className="px-4 py-2.5 rounded-md text-xs font-semibold border border-stone-300 bg-[#faf7f0] text-zinc-800 hover:bg-stone-100"
                  >
                    EXECUTED PLANS ({executedCount})
                  </button>
                  <a
                    href="tel:+918141618229"
                    className="px-4 py-2.5 rounded-md text-xs font-semibold border border-stone-300 bg-white text-zinc-800 hover:bg-stone-100"
                  >
                    ☎ +91 81416 18229
                  </a>
                </div>
              </div>
              <div className="lg:col-span-4 space-y-3">
                <div className="rounded-xl border border-stone-200/90 bg-[#f8f5ee] p-4">
                  <div className="text-[10px] font-bold tracking-[0.12em] uppercase text-amber-800">
                    ◷ DRILLING CAPACITY
                  </div>
                  <div className="text-2xl font-black text-zinc-900 mt-1 dt-num">Up to 1,500 FT</div>
                  <div className="text-xs text-stone-500 mt-0.5">Rotary &amp; DTH Heavy Rigs</div>
                </div>
                <div className="rounded-xl border border-stone-200/90 bg-[#f8f5ee] p-4">
                  <div className="text-[10px] font-bold tracking-[0.12em] uppercase text-amber-800">
                    ◈ CASING STANDARDS
                  </div>
                  <div className="text-lg font-black text-zinc-900 mt-1 leading-snug">
                    Jindal MS / ISI Class 20
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">Cement Fiber, UPVC &amp; Steel</div>
                </div>
              </div>
            </section>
            {/* Area-Wise Aquifer & Casing Guide */}
            <section className="dt-box-grid dt-client-shell dt-unified-card bg-[#fffdf9]/95 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xs sm:text-sm font-black tracking-[0.1em] uppercase text-zinc-900">
                  ▤ AREA-WISE AQUIFER &amp; CASING GUIDE
                </h2>
                <div className="flex flex-wrap items-center gap-1.5">
                  {AQUIFER_ZONES.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZoneId(z.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition ${
                        zoneId === z.id
                          ? 'bg-[#111215] text-white border-[#111215]'
                          : 'bg-[#faf7f0] text-zinc-700 border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      {z.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-stone-200/80 bg-[#f7f4ec] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-[10px] font-bold tracking-[0.12em] uppercase text-stone-500">SELECTED ZONE</div>
                  <div className="text-sm font-bold text-zinc-900 mt-1">{activeZone.zone}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.12em] uppercase text-stone-500">TYPICAL AQUIFER DEPTH</div>
                  <div className="text-lg font-black text-zinc-900 mt-1 dt-num">{activeZone.depth}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.12em] uppercase text-stone-500">RECOMMENDED CASING</div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-900 mt-1">{activeZone.casing}</div>
                  <div className="text-xs text-stone-500 mt-1 leading-relaxed">{activeZone.note}</div>
                </div>
              </div>
            </section>
            {/* 3 Bottom Pillar Cards */}
            <section className="dt-box-grid dt-client-shell grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setActiveTab('services')}
                className="dt-unified-card bg-[#fffdf9]/95 p-5 text-left hover:border-amber-600/50 transition"
              >
                <div className="text-[10px] font-bold tracking-[0.14em] uppercase text-amber-800">01 • CAPABILITIES</div>
                <div className="text-lg font-extrabold text-zinc-900 mt-1.5">Engineering Services</div>
                <div className="text-xs text-stone-500 mt-1">Drilling Rigs, Jindal MS Casing, Flushing &amp; KSB Pumps →</div>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('executed')}
                className="dt-unified-card bg-[#fffdf9]/95 p-5 text-left hover:border-amber-600/50 transition"
              >
                <div className="text-[10px] font-bold tracking-[0.14em] uppercase text-amber-800">02 • EXECUTED PLANS</div>
                <div className="text-lg font-extrabold text-zinc-900 mt-1.5 dt-num">{executedCount} Completed Sites</div>
                <div className="text-xs text-stone-500 mt-1">View Odhav GIDC, Ognaj, South Bopal &amp; Satellite plans →</div>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ai')}
                className="dt-unified-card bg-[#fffdf9]/95 p-5 text-left hover:border-amber-600/50 transition"
              >
                <div className="text-[10px] font-bold tracking-[0.14em] uppercase text-amber-800">03 • AI ASSISTANT</div>
                <div className="text-lg font-extrabold text-zinc-900 mt-1.5">Ask Any Borewell Question</div>
                <div className="text-xs text-stone-500 mt-1">Instant Q&amp;A in Gujarati &amp; English →</div>
              </button>
            </section>
          </>
        )}
        {activeTab === 'services' && (
          <section className="dt-box-grid dt-client-shell dt-unified-card bg-[#fffdf9]/95 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICES_LIST.map((s) => (
              <div key={s.title} className="rounded-xl border border-stone-200 bg-[#faf7f0] p-4">
                <div className="text-base font-bold text-zinc-900">{s.title}</div>
                <div className="text-xs text-stone-600 mt-1">{s.desc}</div>
              </div>
            ))}
          </section>
        )}
        {activeTab === 'executed' && (
          <section className="dt-box-grid dt-client-shell dt-unified-card bg-[#fffdf9]/95 p-6 space-y-3">
            <h2 className="text-lg font-extrabold text-zinc-900">Executed Plans ({executedCount})</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {EXECUTED_PLANS.map((p) => (
                <div key={p.area} className="rounded-xl border border-stone-200 bg-[#faf7f0] p-4">
                  <div className="text-sm font-bold text-zinc-900">{p.area}</div>
                  <div className="text-xs text-stone-600 mt-1">{p.scope}</div>
                  <span className="dt-field-badge mt-2">{p.status}</span>
                </div>
              ))}
            </div>
          </section>
        )}
        {activeTab === 'ai' && (
          <section className="dt-box-grid dt-client-shell dt-unified-card bg-[#fffdf9]/95 p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-zinc-900">AI Borewell Engineer</h2>
            <form onSubmit={handleAskAi} className="flex flex-col sm:flex-row gap-2">
              <input
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                placeholder="Ask about depth, casing, or flushing..."
                className="flex-1 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-zinc-900"
              />
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#111215] text-white text-xs font-bold">
                Ask
              </button>
            <div className="flex justify-end mb-2">
                <button type="button" onClick={() => { setAiHistory([]); setAiQuestion(''); }} className="text-xs px-2.5 py-1 rounded border border-stone-300 hover:bg-stone-100">New Chat</button>
              </div>
              </form>
            {aiHistory.length > 0 && (
                <div className="space-y-2 mb-3 max-h-56 overflow-y-auto pr-1">
                  {aiHistory.map((item, idx) => (
                    <div key={idx} className="rounded-lg border border-stone-200 bg-white p-2.5 text-xs">
                      <div className="font-semibold text-stone-800">Q: {item.q}</div>
                      <div className="text-stone-600 mt-1 whitespace-pre-wrap">A: {item.a}</div>
                    </div>
                  ))}
                </div>
              )}
              <div className="rounded-xl border border-stone-200 bg-[#faf7f0] p-4 text-sm text-zinc-800">{aiAnswer}</div>
          </section>
        )}
        {activeTab === 'quote' && (
          <section className="dt-box-grid dt-client-shell dt-unified-card bg-[#fffdf9]/95 p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-zinc-900">Request Site Survey / Quote</h2>
            {leadSent && (
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs font-semibold text-emerald-800">
                Survey request recorded. Our desk will contact you shortly.
              </div>
            )}
            <form onSubmit={handleLeadSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                value={leadForm.name}
                onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                placeholder="Your Name / Company"
                className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm"
              />
              <input
                required
                value={leadForm.phone}
                onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                placeholder="Phone Number"
                className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm"
              />
              <input
                value={leadForm.area}
                onChange={(e) => setLeadForm({ ...leadForm, area: e.target.value })}
                placeholder="Site Area (e.g. Ghatlodiya, Odhav GIDC)"
                className="sm:col-span-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={leadForm.notes}
                onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })}
                placeholder="Depth, casing preference, or notes..."
                className="sm:col-span-2 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm"
              />
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-lg bg-[#111215] text-white text-xs font-bold">
                Submit Request
              </button>
              </form>
          </section>
        )}
      </main>
      {/* Footer */}
      <footer className="border-t border-stone-300/70 bg-[#f7f4ed]/90 py-3 px-4 sm:px-6 text-[11px] text-stone-600">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>DRILLTRACK • Ghatlodiya, Ahmedabad - 380061</span>
          <span>Sole Authority: {signatoryName}</span>
        </div>
      </footer>
      {/* Digital Card Modal */}
      {showCardModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="dt-unified-card bg-[#fffdf9] max-w-md w-full p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-zinc-900">Drilltrack Digital Card</h3>
              <button type="button" onClick={() => setShowCardModal(false)} className="text-xs font-bold text-stone-600">
                Close
              </button>
            </div>
            <p className="text-xs text-stone-600">
              Rotary &amp; DTH Borewell Engineering • Ghatlodiya, Ahmedabad - 380061 • +91 81416 18229
            </p>
            <div className="text-xs font-semibold text-zinc-800">Sole Authority: {signatoryName}</div>
          </div>
        </div>
      )}
    </div>
  );
}
export default ClientPortalPanel;
