import React, { useState } from 'react';
import {
  Lock, MapPin, CheckCircle2, Send, Sun, Moon,
  PhoneCall, Sparkles, Droplets, Gauge, Loader2, Wrench, ShieldCheck, ArrowUpRight
} from 'lucide-react';
import { COMPANIES, CompanyLogo, BrandLogo } from './LoginGate';

const DEFAULT_PORTFOLIO = [
  {
    id: 'default-1',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL CO.',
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
    corp: 'SAHJANAND TUBEWELL CO.',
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
    corp: 'GOPINATH TUBEWELL CO.',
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
  companies = COMPANIES,
}) {
  const [inquiry, setInquiry] = useState({
    entity: 'NTC',
    projectType: 'Industrial GIDC / Factory',
    pipeType: '8" UPVC Heavy ISI Casing',
    approxDepth: '600 - 800 FT',
    clientName: '',
    clientPhone: '',
    clientSite: '',
    notes: '',
  });

  const pageSurface = isDark ? 'bg-[#090B0E] text-zinc-100' : 'bg-[#F2F4F8] text-zinc-900';
  const glassCard = isDark
    ? 'bg-[#11141B] border border-zinc-800/90 shadow-xl'
    : 'bg-white border border-zinc-200/90 shadow-sm';
  const innerInput = isDark
    ? 'bg-[#0A0C10] border-zinc-800 text-white focus:border-zinc-500'
    : 'bg-zinc-50 border-zinc-200 text-zinc-900 focus:border-zinc-900';

  if (maintenanceMode) {
    return (
      <div className={`min-h-screen flex flex-col justify-between p-6 transition-colors duration-200 ${pageSurface}`}>
        <div className="flex items-center justify-between max-w-5xl w-full mx-auto">
          <div className="flex items-center space-x-3">
            <BrandLogo size="md" />
            <span className="font-display font-bold text-lg tracking-tight">DRILLTRACK</span>
          </div>
          <button
            onClick={onOpenAdminLogin}
            className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition ${innerInput}`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Access</span>
          </button>
        </div>

        <div className={`max-w-xl w-full mx-auto rounded-3xl p-8 sm:p-12 text-center space-y-6 my-auto ${glassCard}`}>
          <div className="w-16 h-16 rounded-2xl bg-zinc-800 text-zinc-200 flex items-center justify-center mx-auto">
            <Wrench className="w-8 h-8 animate-pulse" />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-zinc-800 text-zinc-200">
              SYSTEM UPGRADE IN PROGRESS
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold pt-2">
              Portal is Currently Under Maintenance
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              અમે હાલમાં અમારી નવી સાઇટ્સ અને એન્જિનિયરિંગ ડેટા અપડેટ કરી રહ્યા છીએ. થોડી જ વારમાં પોર્ટલ ફરીથી લાઈવ થઈ જશે.
            </p>
          </div>
          <div className={`p-4 rounded-2xl border text-xs space-y-2 ${innerInput}`}>
            <p className="text-zinc-400">નવા બોરવેલ કે તાત્કાલિક ઇન્ક્વાયરી માટે સીધો સંપર્ક કરો:</p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a href="tel:+918141618229" className="px-4 py-2.5 rounded-xl bg-zinc-900 text-white font-bold flex items-center space-x-1.5">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>+91 81416 18229</span>
              </a>
              <a href="https://wa.me/918141618229?text=Hello%20DrillTrack%20Team,%20I%20need%20borewell%20inquiry." target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold flex items-center space-x-1.5">
                <Send className="w-3.5 h-3.5" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-[11px] text-zinc-500">
          DRILLTRACK Infrastructure • Sole Authority: Pratham Patel
        </div>
      </div>
    );
  }

  const liveProjects = liveDocs
    .filter((d) => d.type === 'Invoice')
    .map((d) => {
      const comp = companies.find((c) => c.code === d.corp) || companies[0];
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

  const sendSiteSurveyWhatsApp = (e) => {
    e.preventDefault();
    const compName = companies.find((c) => c.code === inquiry.entity)?.name || 'NARNARAYAN TUBEWELL CO.';
    const msg = `*New Borewell Site Survey & Rate Inquiry — DRILLTRACK*%0A*Preferred Division:* ${compName}%0A*Client / Company:* ${inquiry.clientName}%0A*Contact No:* ${inquiry.clientPhone}%0A*Site Location:* ${inquiry.clientSite}%0A*Project Category:* ${inquiry.projectType}%0A*Expected Depth:* ${inquiry.approxDepth}%0A*Pipe Preference:* ${inquiry.pipeType}%0A*Site Notes:* ${inquiry.notes || 'Please share exact per-feet rate for this area.'}`;
    window.open(`https://wa.me/918141618229?text=${msg}`, '_blank');
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${pageSurface}`}>
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-xl px-4 sm:px-8 h-16 flex items-center justify-between ${
          isDark ? 'bg-[#090B0E]/90 border-zinc-800' : 'bg-white/90 border-zinc-200'
        }`}
      >
        <div className="flex items-center space-x-3">
          <BrandLogo size="md" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-display font-bold text-xl tracking-tight">DRILLTRACK</span>
              <span className="text-[9px] font-mono-num font-bold px-2 py-0.5 rounded bg-zinc-900 text-white border border-zinc-700">
                INDIA
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-medium hidden sm:block">
              Narnarayan • Sahjanand • Gopinath Tubewell Group
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={toggleTheme}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition ${innerInput}`}
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-zinc-700" />}
            <span className="hidden sm:inline">{isDark ? 'Daylight' : 'Dark'}</span>
          </button>

          <button
            onClick={onOpenAdminLogin}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 text-xs font-bold shadow-sm transition"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin ERP Login</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
        {/* HERO SECTION */}
        <section className={`rounded-3xl p-7 sm:p-12 relative overflow-hidden ${glassCard}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-5">
              <div className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${isDark ? 'bg-zinc-800/80 border-zinc-700 text-zinc-200' : 'bg-zinc-100 text-zinc-800 border-zinc-200'}`}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Gujarat&apos;s Industrial &amp; Commercial Borewell Specialists</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.1]">
                Precision Deep-Aquifer Drilling &amp; Tubewell Engineering
              </h1>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-2xl">
                ઇન્ડસ્ટ્રીયલ GIDC પ્લાન્ટ્સ, કોમર્શિયલ પ્રોજેક્ટ્સ અને રહેણાંક સોસાયટીઓ માટે હાઈ-પ્રેશર DTH અને Rotary રિગ મશીનરી દ્વારા સંપૂર્ણ ISI/ISO ધોરણો મુજબ ટ્યુબવેલ ડ્રિલિંગ, કેસિંગ અને કોમ્પ્રેસર ફ્લશિંગ સોલ્યુશન્સ.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5 text-xs">
                <a
                  href="#site-inquiry"
                  className="px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 font-bold flex items-center space-x-2 shadow-sm transition"
                >
                  <span>Get Exact Site Quotation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:+918141618229"
                  className={`px-5 py-3.5 rounded-2xl border font-bold flex items-center space-x-2 transition ${innerInput}`}
                >
                  <PhoneCall className="w-4 h-4 text-emerald-500" />
                  <span className="font-mono-num">+91 81416 18229</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3.5">
              <div className={`p-4 rounded-2xl border ${innerInput}`}>
                <div className="flex items-center space-x-2 text-zinc-400 text-[11px] font-bold uppercase">
                  <Droplets className="w-4 h-4 text-blue-500" />
                  <span>Drilling Capacity</span>
                </div>
                <p className="font-mono-num text-2xl font-extrabold mt-1">Up to 1,500 FT</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">Rotary &amp; DTH Heavy Rigs</p>
              </div>

              <div className={`p-4 rounded-2xl border ${innerInput}`}>
                <div className="flex items-center space-x-2 text-zinc-400 text-[11px] font-bold uppercase">
                  <Gauge className="w-4 h-4 text-emerald-500" />
                  <span>Casing Standards</span>
                </div>
                <p className="font-mono-num text-xl font-extrabold mt-1">ISI Class 20 / MS</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">Cement Fiber, UPVC &amp; Steel</p>
              </div>
            </div>
          </div>
        </section>

        {/* GROUP COMPANIES */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold">
              Our Group Companies (અમારી કંપનીઓ)
            </h2>
            <span className="text-[11px] font-mono-num font-semibold text-zinc-400">3 DIVISIONS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {companies.map((comp) => (
              <div key={comp.code} className={`rounded-3xl p-6 space-y-4 transition hover:-translate-y-0.5 duration-200 ${glassCard}`}>
                <div className="flex items-center space-x-3.5">
                  <CompanyLogo code={comp.code} size="lg" />
                  <div>
                    <span className={`text-[9px] font-mono-num font-bold px-2 py-0.5 rounded border ${innerInput}`}>
                      {comp.code} DIVISION
                    </span>
                    <h3 className="font-display font-bold text-sm mt-1">
                      {comp.name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-zinc-400">{comp.tagline}</p>
                <div className={`p-3 rounded-xl border text-[11px] font-mono-num flex items-center justify-between ${innerInput}`}>
                  <span className="text-zinc-400">Compliance</span>
                  <span className="font-bold">
                    {comp.hasGst ? `GSTIN: ${comp.gst}` : comp.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LIVE & EXECUTED PROJECTS */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold">
                Live Sites &amp; Executed Projects (ચાલુ અને પૂર્ણ થયેલા કામ)
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Real-time site status synced directly from DrillTrack Field Operations
              </p>
            </div>
            <span className={`text-[11px] font-mono-num font-bold px-3 py-1 rounded-full border ${innerInput}`}>
              {allShowcaseProjects.length} Active &amp; Completed Sites
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {allShowcaseProjects.map((proj) => (
              <div key={proj.id} className={`rounded-3xl p-6 space-y-4 transition hover:-translate-y-0.5 duration-200 ${glassCard}`}>
                <div className="flex items-center justify-between gap-2">
                  {proj.isCompleted ? (
                    <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{proj.statusLabel}</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30 flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{proj.statusLabel}</span>
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-zinc-400">{proj.category}</span>
                </div>

                <div className="flex items-start space-x-3">
                  <CompanyLogo code={proj.corpCode} size="sm" />
                  <div>
                    <h3 className="font-display font-bold text-base uppercase">
                      {proj.client}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{proj.location}</span>
                    </p>
                  </div>
                </div>

                <div className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs ${innerInput}`}>
                  <span className="font-medium truncate pr-2">{proj.spec}</span>
                  <span className="font-mono-num font-extrabold shrink-0">{proj.depth}</span>
                </div>

                <p className="text-[11px] text-zinc-400">
                  Division: <strong className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>{proj.corp}</strong>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SITE SURVEY & EXACT RATE INQUIRY (NO FAKE HARDCODED PRICES) */}
        <section id="site-inquiry" className={`rounded-3xl p-6 sm:p-10 space-y-6 ${glassCard}`}>
          <div className={`border-b pb-4 flex flex-wrap items-center justify-between gap-2 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
            <div>
              <span className="text-[10px] font-mono-num font-bold uppercase tracking-widest text-zinc-400">
                DIRECT ENGINEERING DESK
              </span>
              <h2 className="font-display text-2xl font-bold mt-1">
                તમારી સાઇટ મુજબ ચોક્કસ ભાવ (Quotation) મેળવો
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                દરેક વિસ્તાર (GIDC / સોસાયટી / ખેતી) અને જમીનના સ્તર મુજબ ડ્રિલિંગ તથા પાઇપના ભાવ અલગ હોય છે — તમારી સાઇટની વિગત મોકલો એટલે અમારી ટીમ ચોક્કસ ક્વોટેશન આપશે.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2 rounded-xl">
              <ShieldCheck className="w-4 h-4" />
              <span>Free Site Inspection</span>
            </div>
          </div>

          <form onSubmit={sendSiteSurveyWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-zinc-400 block mb-1.5">Your Name / Company Name *</label>
              <input
                required
                placeholder="e.g. Shivalik Developers / Rajeshbhai Patel"
                value={inquiry.clientName}
                onChange={(e) => setInquiry({ ...inquiry, clientName: e.target.value })}
                className={`w-full p-3.5 border rounded-2xl focus:outline-none ${innerInput}`}
              />
            </div>

            <div>
              <label className="font-semibold text-zinc-400 block mb-1.5">Mobile Number *</label>
              <input
                required
                type="tel"
                placeholder="e.g. 98250 XXXXX"
                value={inquiry.clientPhone}
                onChange={(e) => setInquiry({ ...inquiry, clientPhone: e.target.value })}
                className={`w-full p-3.5 border rounded-2xl font-mono-num focus:outline-none ${innerInput}`}
              />
            </div>

            <div>
              <label className="font-semibold text-zinc-400 block mb-1.5">Exact Site Location / GIDC *</label>
              <input
                required
                placeholder="e.g. Odhav GIDC / Changodar / Bavla / Bopal"
                value={inquiry.clientSite}
                onChange={(e) => setInquiry({ ...inquiry, clientSite: e.target.value })}
                className={`w-full p-3.5 border rounded-2xl focus:outline-none ${innerInput}`}
              />
            </div>

            <div>
              <label className="font-semibold text-zinc-400 block mb-1.5">Preferred Billing Division</label>
              <select
                value={inquiry.entity}
                onChange={(e) => setInquiry({ ...inquiry, entity: e.target.value })}
                className={`w-full p-3.5 border rounded-2xl font-semibold focus:outline-none ${innerInput}`}
              >
                <option value="NTC">Narnarayan Tubewell Co. (GST Billing)</option>
                <option value="STC">Sahjanand Tubewell Co. (Non-GST)</option>
                <option value="GTC">Gopinath Tubewell Co. (Non-GST)</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-zinc-400 block mb-1.5">Project Type</label>
              <select
                value={inquiry.projectType}
                onChange={(e) => setInquiry({ ...inquiry, projectType: e.target.value })}
                className={`w-full p-3.5 border rounded-2xl font-semibold focus:outline-none ${innerInput}`}
              >
                <option value="Industrial GIDC / Factory">Industrial GIDC / Factory Borewell</option>
                <option value="Residential Society / Commercial">Residential Society / Commercial Scheme</option>
                <option value="Agriculture / Farm Borewell">Agriculture / Farm Borewell</option>
                <option value="Old Borewell Flushing / Repair">Old Borewell Flushing / Repair</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-zinc-400 block mb-1.5">Expected Depth &amp; Pipe Preference</label>
              <select
                value={inquiry.pipeType}
                onChange={(e) => setInquiry({ ...inquiry, pipeType: e.target.value })}
                className={`w-full p-3.5 border rounded-2xl font-semibold focus:outline-none ${innerInput}`}
              >
                <option value='8" UPVC Heavy ISI Casing'>8&quot; UPVC Heavy ISI Casing</option>
                <option value='8" Cement Fiber ISI Class 20'>8&quot; Cement Fiber ISI Class 20</option>
                <option value='10" / 12" Heavy MS Steel Casing'>10&quot; / 12&quot; Heavy MS Steel Casing</option>
                <option value="Need Engineer Advice">Need Engineer Advice on Pipe</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold text-zinc-400 block mb-1.5">Additional Site Requirement (Optional)</label>
              <input
                placeholder="e.g. Required depth around 700 ft, 3-phase power available at site..."
                value={inquiry.notes}
                onChange={(e) => setInquiry({ ...inquiry, notes: e.target.value })}
                className={`w-full p-3.5 border rounded-2xl focus:outline-none ${innerInput}`}
              />
            </div>

            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-sm transition"
              >
                <Send className="w-4 h-4" />
                <span>Send Site Details on WhatsApp for Exact Rate</span>
              </button>
            </div>
          </form>
        </section>
      </main>

      <footer
        className={`px-6 py-4 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] ${
          isDark ? 'border-zinc-800 text-zinc-400 bg-[#090B0E]' : 'border-zinc-200 text-zinc-500 bg-white'
        }`}
      >
        <div className="flex items-center space-x-2">
          <span className="font-display font-bold">DRILLTRACK</span>
          <span>•</span>
          <span>Narnarayan • Sahjanand • Gopinath Tubewell Co.</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span>Sole Authority:</span>
          <span className="font-display font-bold">Pratham Patel</span>
        </div>
      </footer>
    </div>
  );
}
