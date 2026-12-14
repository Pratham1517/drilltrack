import React, { useState } from 'react';
import {
  Lock, Calculator, MapPin, CheckCircle2,
  Send, Sun, Moon, PhoneCall, Sparkles, Droplets, Gauge, Loader2, Wrench
} from 'lucide-react';
import { COMPANIES, CompanyLogo } from './LoginGate';

const DEFAULT_PORTFOLIO = [
  {
    id: 'default-1',
    corpCode: 'NTC',
    corp: 'Narnarayan Tubewell Co.',
    client: 'Odhav Industrial Infrastructure Development',
    location: 'Odhav GIDC, Ahmedabad',
    depth: '750 FT',
    spec: '12"/10" Rotary Drilling + Heavy MS/UPVC Casing & Gravel Pack',
    category: 'Industrial GIDC Plant',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
  {
    id: 'default-2',
    corpCode: 'STC',
    corp: 'Sahjanand Tubewell Co.',
    client: 'Shivalik Residency & Commercial Complex',
    location: 'Ghatlodiya, Ahmedabad',
    depth: '620 FT',
    spec: '8" ISI UPVC Casing + V-Wire Slotted Strainer & Compressor Dev.',
    category: 'Residential Township',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
  {
    id: 'default-3',
    corpCode: 'GTC',
    corp: 'Gopinath Tubewell Co.',
    client: 'Agro & Green-Belt Water Supply Grid',
    location: 'Sanand - Bavla Highway',
    depth: '850 FT',
    spec: '10" Deep Aquifer Drilling + High-Yield Submersible Setup',
    category: 'Heavy Rig Division',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
];

export default function ClientPortal({
  isDark,
  toggleTheme,
  onOpenAdminLogin,
  liveDocs = [],
  maintenanceMode = false,
}) {
  const [calc, setCalc] = useState({
    entity: 'NTC',
    pipeType: 'UPVC_ISI',
    depth: 600,
    casingFt: 300,
    flushing: true,
    includeGst: true,
  });

  const [clientName, setClientName] = useState('');
  const [clientSite, setClientSite] = useState('');

  const pageSurface = isDark ? 'client-hero-mesh text-slate-100' : 'client-light-mesh text-slate-900';
  const glassCard = isDark ? 'glass-panel-dark' : 'glass-panel-light';
  const innerInput = isDark
    ? 'bg-[#060913]/90 border-white/10 text-white focus:border-cyan-400'
    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-600';

  // ==================== UNDER MAINTENANCE PUBLIC VIEW ====================
  if (maintenanceMode) {
    return (
      <div className={`min-h-screen flex flex-col justify-between p-6 transition-colors duration-300 ${pageSurface}`}>
        <div className="flex items-center justify-between max-w-5xl w-full mx-auto">
          <div className="flex items-center space-x-3">
            <CompanyLogo code="NTC" size="md" />
            <span className={`font-display font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
              DRILLTRACK
            </span>
          </div>
          <button
            onClick={onOpenAdminLogin}
            className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center space-x-1.5 transition ${
              isDark ? 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-white' : 'bg-white border-slate-300 text-slate-600'
            }`}
          >
            <Lock className="w-3 h-3" />
            <span>Admin Access</span>
          </button>
        </div>

        <div className={`max-w-xl w-full mx-auto rounded-[32px] p-8 sm:p-12 text-center space-y-6 my-auto ${glassCard}`}>
          <div className="w-16 h-16 rounded-2xl bg-blue-600/15 border border-blue-500/30 text-blue-400 flex items-center justify-center mx-auto">
            <Wrench className="w-8 h-8 animate-pulse" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-600/15 text-blue-400 border border-blue-500/30">
              SYSTEM UPGRADE IN PROGRESS
            </span>
            <h1 className={`font-display text-2xl sm:text-3xl font-bold pt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Portal is Currently Under Maintenance
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              અમે હાલમાં અમારી નવી સાઇટ્સ અને એન્જિનિયરિંગ ડેટા અપડેટ કરી રહ્યા છીએ. થોડી જ વારમાં પોર્ટલ ફરીથી લાઈવ થઈ જશે.
            </p>
          </div>

          <div className={`p-4 rounded-2xl border text-xs space-y-2 ${innerInput}`}>
            <p className="text-slate-400">નવા બોરવેલ કે તાત્કાલિક ઇન્ક્વાયરી માટે સીધો સંપર્ક કરો:</p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href="tel:+918141618229"
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center space-x-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>+91 81416 18229</span>
              </a>
              <a
                href="https://wa.me/918141618229?text=Hello%20DrillTrack%20Team,%20I%20need%20borewell%20inquiry."
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold flex items-center space-x-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            Narnarayan • Sahjanand • Gopinath Tubewell Co. — Ahmedabad
          </p>
        </div>

        <div className="text-center text-[11px] text-slate-500">
          DRILLTRACK Infrastructure • Founded by Pratham Patel
        </div>
      </div>
    );
  }

  // ==================== NORMAL LIVE CLIENT PORTAL ====================
  const liveProjects = liveDocs
    .filter((d) => d.type === 'Invoice')
    .map((d) => {
      const comp = COMPANIES.find((c) => c.code === d.corp) || COMPANIES[0];
      const due = Math.max(0, Number(d.totalAmount || 0) - Number(d.receivedAmount || 0));
      const isCompleted = Number(d.totalAmount || 0) > 0 && due <= 0;

      return {
        id: d.id,
        corpCode: d.corp || 'NTC',
        corp: comp.name,
        client: d.partyName,
        location: d.location,
        depth: `${d.footage || 0} FT`,
        spec: d.scope || 'ISI Grade Borewell Drilling & Casing',
        category: d.corp === 'NTC' ? 'Industrial & Commercial' : d.corp === 'STC' ? 'Residential & Society' : 'Field Rig Division',
        isCompleted,
        statusLabel: isCompleted ? 'COMPLETED PROJECT' : 'UNDER PROCESS • LIVE SITE',
      };
    });

  const allShowcaseProjects = [...liveProjects, ...DEFAULT_PORTFOLIO];

  const drillingRate = calc.depth > 700 ? 520 : calc.depth > 500 ? 460 : 420;
  const pipeRates = {
    UPVC_ISI: { label: '8" UPVC Heavy ISI Casing', rate: 390 },
    CEMENT_FIBER: { label: '8" Cement Fiber ISI Class 20', rate: 480 },
    MS_STEEL: { label: '8" MS Heavy Slotted & Plain', rate: 780 },
  };

  const selectedPipe = pipeRates[calc.pipeType];
  const drillingCost = Number(calc.depth || 0) * drillingRate;
  const pipeCost = Number(calc.casingFt || 0) * selectedPipe.rate;
  const flushingCost = calc.flushing ? 18000 : 0;
  const subTotal = drillingCost + pipeCost + flushingCost;

  const isNarnarayan = calc.entity === 'NTC';
  const gstAmount = isNarnarayan && calc.includeGst ? Math.round(subTotal * 0.18) : 0;
  const grandEstimate = subTotal + gstAmount;

  const sendEstimateWhatsApp = (e) => {
    e.preventDefault();
    const compName = COMPANIES.find((c) => c.code === calc.entity)?.name || 'Narnarayan Tubewell Co.';
    const msg = `*New Borewell Estimate Inquiry — DRILLTRACK*%0A*Selected Firm:* ${compName}%0A*Client Name:* ${clientName || 'Prospective Client'}%0A*Site Location:* ${clientSite || 'Ahmedabad'}%0A*Target Depth:* ${calc.depth} FT%0A*Casing Pipe:* ${calc.casingFt} FT (${selectedPipe.label})%0A*Compressor Flushing:* ${calc.flushing ? 'Yes' : 'No'}%0A*Estimated Quote:* ₹${grandEstimate.toLocaleString('en-IN')} ${gstAmount > 0 ? '(Incl. 18% GST)' : '(Non-GST)'}`;
    window.open(`https://wa.me/918141618229?text=${msg}`, '_blank');
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${pageSurface}`}>
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-2xl px-4 sm:px-8 h-16 flex items-center justify-between ${
          isDark ? 'bg-[#050814]/80 border-white/[0.08]' : 'bg-white/85 border-slate-200/80'
        }`}
      >
        <div className="flex items-center space-x-3">
          <CompanyLogo code="NTC" size="md" />
          <div>
            <div className="flex items-center space-x-2">
              <span className={`font-display font-bold text-xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                DRILLTRACK
              </span>
              <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                INDIA
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
              Narnarayan • Sahjanand • Gopinath Tubewell Group
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={toggleTheme}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition ${
              isDark
                ? 'bg-white/[0.05] border-white/[0.1] text-cyan-300 hover:bg-white/[0.1]'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5 text-blue-600" />}
            <span className="hidden sm:inline">{isDark ? 'Daylight' : 'Dark'}</span>
          </button>

          <button
            onClick={onOpenAdminLogin}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-600/25 transition"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin ERP Login</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
        <section className={`rounded-[32px] p-7 sm:p-12 relative overflow-hidden ${glassCard}`}>
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Gujarat&apos;s Premier Subsurface Drilling Infrastructure</span>
              </div>

              <h1 className={`font-display text-3xl sm:text-5xl font-bold leading-[1.12] ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Deep Aquifer Borewell &amp; Industrial Tubewell Engineering
              </h1>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl">
                ઇન્ડસ્ટ્રીયલ GIDC પ્લાન્ટ્સ, કોમર્શિયલ પ્રોજેક્ટ્સ અને રહેણાંક સોસાયટીઓ માટે હાઈ-પ્રેશર DTH અને Rotary રિગ મશીનરી દ્વારા સંપૂર્ણ ISI/ISO ધોરણો મુજબ ટ્યુબવેલ ડ્રિલિંગ, કેસિંગ અને કોમ્પ્રેસર ફ્લશિંગ સોલ્યુશન્સ.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5 text-xs">
                <a
                  href="#estimator"
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white font-bold flex items-center space-x-2 shadow-xl shadow-blue-600/30 transition"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Calculate Future Borewell Cost</span>
                </a>
                <a
                  href="tel:+918141618229"
                  className={`px-5 py-3 rounded-2xl border font-bold flex items-center space-x-2 transition ${
                    isDark
                      ? 'bg-white/[0.04] border-white/15 text-white hover:border-cyan-400'
                      : 'bg-white border-slate-300 text-slate-900 hover:border-blue-600'
                  }`}
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>+91 81416 18229</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3.5">
              <div className={`p-4 rounded-2xl border ${innerInput}`}>
                <div className="flex items-center space-x-2 text-cyan-400 text-[11px] font-bold uppercase">
                  <Droplets className="w-4 h-4" />
                  <span>Drilling Depth Capacity</span>
                </div>
                <p className="font-mono-num text-2xl font-extrabold mt-1">Up to 1,500 FT</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Rotary &amp; DTH Heavy Rigs</p>
              </div>

              <div className={`p-4 rounded-2xl border ${innerInput}`}>
                <div className="flex items-center space-x-2 text-emerald-400 text-[11px] font-bold uppercase">
                  <Gauge className="w-4 h-4" />
                  <span>Casing Standards</span>
                </div>
                <p className="font-mono-num text-xl font-extrabold mt-1">ISI Class 20 / MS</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Cement Fiber, UPVC &amp; Steel</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Our Group Companies (અમારી કંપનીઓ)
            </h2>
            <span className="text-[11px] font-semibold text-cyan-400">3 Specialized Divisions</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COMPANIES.map((comp) => (
              <div
                key={comp.code}
                className={`rounded-3xl p-6 space-y-4 transition hover:-translate-y-1 duration-300 ${glassCard}`}
              >
                <div className="flex items-center space-x-3.5">
                  <CompanyLogo code={comp.code} size="lg" />
                  <div>
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded bg-gradient-to-r ${comp.gradient} text-white`}>
                      {comp.code} DIVISION
                    </span>
                    <h3 className={`font-display font-bold text-sm mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {comp.name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-400">{comp.tagline}</p>
                <div className={`p-3 rounded-xl border text-[11px] font-mono-num flex items-center justify-between ${innerInput}`}>
                  <span className="text-slate-400">Compliance</span>
                  <span className="font-bold text-cyan-400">
                    {comp.hasGst ? `GSTIN: ${comp.gst}` : comp.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Live Sites &amp; Executed Projects (ચાલુ અને પૂર્ણ થયેલા કામ)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Real-time site status synced directly from DrillTrack Field Operations
              </p>
            </div>
            <span className="text-[11px] font-mono-num font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/25 px-3 py-1 rounded-full">
              {allShowcaseProjects.length} Active &amp; Completed Sites
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {allShowcaseProjects.map((proj) => (
              <div key={proj.id} className={`rounded-3xl p-6 space-y-4 transition hover:-translate-y-1 duration-300 ${glassCard}`}>
                <div className="flex items-center justify-between gap-2">
                  {proj.isCompleted ? (
                    <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{proj.statusLabel}</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/30 flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{proj.statusLabel}</span>
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-cyan-400">{proj.category}</span>
                </div>

                <div className="flex items-start space-x-3">
                  <CompanyLogo code={proj.corpCode} size="sm" />
                  <div>
                    <h3 className={`font-display font-bold text-base uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {proj.client}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{proj.location}</span>
                    </p>
                  </div>
                </div>

                <div className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs ${innerInput}`}>
                  <span className={`font-medium truncate pr-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {proj.spec}
                  </span>
                  <span className="font-mono-num font-extrabold text-cyan-400 shrink-0">{proj.depth}</span>
                </div>

                <p className="text-[11px] text-slate-400">
                  Division: <strong className={isDark ? 'text-slate-200' : 'text-slate-800'}>{proj.corp}</strong>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="estimator" className={`rounded-[32px] p-6 sm:p-10 space-y-6 ${glassCard}`}>
          <div className="border-b border-slate-500/20 pb-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">
              LIVE QUOTATION ENGINE
            </span>
            <h2 className={`font-display text-2xl font-bold mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              ભવિષ્યમાં બોરવેલ કરાવવા માટેનો અંદાજિત ખર્ચ જાણો
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              તમારી સાઇટના ફૂટ અને પાઇપ પસંદ કરો — તરત અંદાજિત ખર્ચ જોવા મળશે અને સીધું WhatsApp પર મોકલી શકાશે
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="font-semibold text-slate-400 block mb-1.5">
                    Select Billing Company
                  </label>
                  <select
                    value={calc.entity}
                    onChange={(e) => setCalc({ ...calc, entity: e.target.value })}
                    className={`w-full p-3.5 border rounded-2xl font-semibold focus:outline-none ${innerInput}`}
                  >
                    <option value="NTC">Narnarayan Tubewell Co. (GST Billing)</option>
                    <option value="STC">Sahjanand Tubewell Co. (Non-GST)</option>
                    <option value="GTC">Gopinath Tubewell Co. (Non-GST)</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-400 block mb-1.5">
                    Casing Pipe Specification
                  </label>
                  <select
                    value={calc.pipeType}
                    onChange={(e) => setCalc({ ...calc, pipeType: e.target.value })}
                    className={`w-full p-3.5 border rounded-2xl font-semibold focus:outline-none ${innerInput}`}
                  >
                    <option value="UPVC_ISI">8&quot; UPVC Heavy ISI Casing (₹390/ft)</option>
                    <option value="CEMENT_FIBER">8&quot; Cement Fiber ISI Class 20 (₹480/ft)</option>
                    <option value="MS_STEEL">8&quot; Heavy MS Steel Casing (₹780/ft)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="font-semibold text-slate-400 block mb-1.5">
                    Expected Drilling Depth (FT): <strong className="text-cyan-400">{calc.depth} FT</strong>
                  </label>
                  <input
                    type="number"
                    min="100"
                    max="1500"
                    value={calc.depth}
                    onChange={(e) => setCalc({ ...calc, depth: Number(e.target.value) })}
                    className={`w-full p-3.5 border rounded-2xl font-mono-num font-bold focus:outline-none ${innerInput}`}
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-400 block mb-1.5">
                    Casing Pipe Length (FT): <strong className="text-cyan-400">{calc.casingFt} FT</strong>
                  </label>
                  <input
                    type="number"
                    min="40"
                    max="1200"
                    value={calc.casingFt}
                    onChange={(e) => setCalc({ ...calc, casingFt: Number(e.target.value) })}
                    className={`w-full p-3.5 border rounded-2xl font-mono-num font-bold focus:outline-none ${innerInput}`}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={calc.flushing}
                    onChange={(e) => setCalc({ ...calc, flushing: e.target.checked })}
                  />
                  <span>High-Pressure Air Compressor Flushing &amp; Gravel Pack</span>
                </label>

                {isNarnarayan && (
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={calc.includeGst}
                      onChange={(e) => setCalc({ ...calc, includeGst: e.target.checked })}
                    />
                    <span>Include 18% GST (Narnarayan)</span>
                  </label>
                )}
              </div>
            </div>

            <form onSubmit={sendEstimateWhatsApp} className={`lg:col-span-5 p-6 rounded-3xl border space-y-4 text-xs ${innerInput}`}>
              <div className="space-y-2">
                <div className="flex justify-between text-slate-400">
                  <span>Drilling ({calc.depth} FT × ₹{drillingRate})</span>
                  <span className="font-mono-num">₹ {drillingCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Casing Pipe ({calc.casingFt} FT × ₹{selectedPipe.rate})</span>
                  <span className="font-mono-num">₹ {pipeCost.toLocaleString('en-IN')}</span>
                </div>
                {calc.flushing && (
                  <div className="flex justify-between text-slate-400">
                    <span>Gravel &amp; Air Flushing</span>
                    <span className="font-mono-num">₹ {flushingCost.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {gstAmount > 0 && (
                  <div className="flex justify-between text-slate-400">
                    <span>GST (18%)</span>
                    <span className="font-mono-num">₹ {gstAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-slate-500/20 flex items-center justify-between">
                  <span className="font-bold text-sm">Estimated Total</span>
                  <span className="font-mono-num text-2xl font-extrabold text-cyan-400">
                    ₹ {grandEstimate.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <input
                  required
                  placeholder="Your Name / Company Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className={`w-full p-3 border rounded-xl focus:outline-none ${innerInput}`}
                />
                <input
                  required
                  placeholder="Site Location (e.g. Changodar / Bavla / Bopal)"
                  value={clientSite}
                  onChange={(e) => setClientSite(e.target.value)}
                  className={`w-full p-3 border rounded-xl focus:outline-none ${innerInput}`}
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold flex items-center justify-center space-x-2 shadow-lg transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Estimate Inquiry on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer
        className={`px-6 py-4 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] ${
          isDark ? 'border-white/[0.08] text-slate-400 bg-[#050814]' : 'border-slate-200 text-slate-500 bg-white'
        }`}
      >
        <div className="flex items-center space-x-2">
          <span className="font-display font-bold text-cyan-400">DRILLTRACK</span>
          <span>•</span>
          <span>Narnarayan • Sahjanand • Gopinath Tubewell Co.</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span>Founded by</span>
          <span className="font-display font-bold text-cyan-400">Pratham Patel</span>
        </div>
      </footer>
    </div>
  );
}
