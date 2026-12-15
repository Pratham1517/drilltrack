import React, { useState } from 'react';
import {
  Lock, MapPin, CheckCircle2, Send, Sun, Moon,
  PhoneCall, Sparkles, Droplets, Gauge, Loader2, Wrench,
  ShieldCheck, ArrowUpRight, Search, Compass, Layers,
  Home, Building2, FolderKanban, FileQuestion, Bot
} from 'lucide-react';
import { COMPANIES, CompanyLogo, BrandLogo } from './LoginGate';

const DEFAULT_PORTFOLIO = [
  {
    id: 'default-1',
    refNo: '2026-27/GIDC-01',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'Odhav Industrial Infrastructure Development',
    location: 'Odhav GIDC, Ahmedabad',
    depth: '750 FT',
    spec: '12"/10" Rotary Drilling + Heavy MS/UPVC Casing & Gravel Pack',
    category: 'Industrial GIDC Plant',
    stageIndex: 4,
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
  {
    id: 'default-2',
    refNo: '2026-27/RES-02',
    corpCode: 'STC',
    corp: 'SAHJANAND TUBEWELL COMPANY',
    client: 'Shivalik Residency & Commercial Complex',
    location: 'Ghatlodiya, Ahmedabad',
    depth: '620 FT',
    spec: '8" ISI UPVC Casing + V-Wire Slotted Strainer & Compressor Dev.',
    category: 'Residential Township',
    stageIndex: 4,
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
  {
    id: 'default-3',
    refNo: '2026-27/AGR-03',
    corpCode: 'GTC',
    corp: 'GOPINATH TUBEWELL COMPANY',
    client: 'Agro & Green-Belt Water Supply Grid',
    location: 'Sanand - Bavla Highway',
    depth: '850 FT',
    spec: '10" Deep Aquifer Drilling + High-Yield Submersible Setup',
    category: 'Heavy Rig Division',
    stageIndex: 4,
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
];

const TRACK_STEPS = [
  '01. Site Survey',
  '02. Advance & Rig',
  '03. Drilling & Casing',
  '04. Compressor Flushing',
  '05. Handover Done',
];

function generateAiBorewellReply(questionText) {
  const q = questionText.toLowerCase();
  if (q.includes('gidc') || q.includes('factory') || q.includes('industrial') || q.includes('odhav') || q.includes('changodar') || q.includes('vatva')) {
    return 'ઇન્ડસ્ટ્રીયલ GIDC પ્લાન્ટ માટે સામાન્ય રીતે 650 થી 1,000 ફૂટ ઊંડાઈ અને 10" અથવા 12" Heavy MS Steel / Class-20 Cement Fiber કેસિંગ પાઇપ શ્રેષ્ઠ રહે છે, જેથી 24x7 હાઈ-ડિસ્ચાર્જ પાણી મળી રહે. અમારી Narnarayan Tubewell Company (GST Registered) આ માટે સંપૂર્ણ સર્ટિફાઇડ કામ કરે છે.';
  }
  if (q.includes('pipe') || q.includes('upvc') || q.includes('cement') || q.includes('ms') || q.includes('casing')) {
    return 'પાઇપની પસંદગી જમીનના સ્તર મુજબ થાય છે: (1) રહેણાંક સોસાયટી માટે 8" Heavy ISI UPVC અથવા Cement Fiber Class-20 પાઇપ કાટ-મુક્ત અને લાંબા આયુષ્ય માટે શ્રેષ્ઠ છે. (2) વધુ ઊંડાઈ કે GIDC હેવી ડ્યુટી માટે Heavy MS Steel Casing અને V-Wire Slotted Strainer વપરાય છે.';
  }
  if (q.includes('pump') || q.includes('hp') || q.includes('motor') || q.includes('submersible')) {
    return 'બોરવેલની ઊંડાઈ મુજબ પંપ: 500–600 FT માટે 7.5 HP, 600–800 FT માટે 10 HP (14-Stage), અને 800+ FT ઊંડા બોરવેલ માટે 15 HP (18-Stage) સબમર્સિબલ પંપ યોગ્ય રહે છે. અમે દરેક બોરવેલ સાથે Strata Log & Pump Certificate આપીએ છીએ.';
  }
  if (q.includes('rate') || q.includes('price') || q.includes('cost') || q.includes('bhav') || q.includes('ભાવ')) {
    return 'બોરવેલના પ્રતિ-ફૂટ ભાવ તમારા વિસ્તાર (GIDC / સોસાયટી / ખેતી), જમીનના સ્તર અને પાઇપના પ્રકાર મુજબ નક્કી થાય છે. તમારો મોબાઈલ નંબર અને સાઇટનું લોકેશન નીચે મોકલો એટલે અમારા એન્જિનિયર ચોક્કસ ભાવ (Quotation) મોકલી આપશે.';
  }
  if (q.includes('flushing') || q.includes('clean') || q.includes('repair') || q.includes('pani') || q.includes('પાણી')) {
    return 'જૂના બોરવેલમાં રેતી ભરાઈ ગઈ હોય કે પાણી ઓછું થઈ ગયું હોય તો 350 PSI High-Pressure Air Compressor Flushing દ્વારા બોરવેલની સફાઈ કરીને પાણીનો પ્રવાહ ફરીથી વધારી શકાય છે.';
  }
  return 'નમસ્તે! DRILLTRACK Engineering Desk પર તમારું સ્વાગત છે. અમે અમદાવાદ અને સમગ્ર ગુજરાતમાં 1,500 ફૂટ સુધી DTH અને Rotary રિગ દ્વારા ISI Class-20 Casing સાથે બોરવેલ ડ્રિલિંગ કરીએ છીએ. તમારી સાઇટનું લોકેશન અને જરૂરિયાત નીચે મોકલો એટલે અમારી ટીમ તરત સંપર્ક કરશે.';
}

export default function ClientPortal({
  isDark,
  toggleTheme,
  onOpenAdminLogin,
  liveDocs = [],
  maintenanceMode = false,
  companies = COMPANIES,
  onNewLeadSubmit,
}) {
  const [activePage, setActivePage] = useState('home');
  const [trackQuery, setTrackQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('GIDC');
  const [leadSentBanner, setLeadSentBanner] = useState(false);

  // AI Borewell Assistant State
  const [aiInput, setAiInput] = useState('');
  const [aiClientPhone, setAiClientPhone] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      sender: 'ai',
      text: 'નમસ્તે! હું DRILLTRACK AI Borewell Engineer છું. તમારા વિસ્તાર મુજબ કેટલા ફૂટ બોર કરવો, કઈ પાઇપ (UPVC / Cement Fiber / MS) વાપરવી, કે કેટલા HP નો પંપ મૂકવો — કોઈ પણ સવાલ ગુજરાતી અથવા English માં પૂછો!',
    },
  ]);

  const [inquiry, setInquiry] = useState({
    entity: 'NTC',
    projectType: 'Industrial GIDC / Factory',
    pipeType: '8" UPVC Heavy ISI Casing',
    clientName: '',
    clientPhone: '',
    clientSite: '',
    notes: '',
  });

  const pageSurface = isDark ? 'dt-poster-dark text-zinc-100' : 'dt-poster-light text-zinc-900';
  const glassCard = isDark
    ? 'bg-[#11151E]/90 backdrop-blur-xl border border-white/10 shadow-2xl'
    : 'bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-lg';
  const innerInput = isDark
    ? 'bg-[#090C12]/90 border-white/10 text-white focus:border-amber-500'
    : 'bg-slate-50/90 border-slate-200 text-slate-900 focus:border-slate-900';

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
          DRILLTRACK • Sole Authority: Pratham Patel
        </div>
      </div>
    );
  }

  const getStageIndex = (d, isCompleted) => {
    if (isCompleted) return 4;
    const st = (d.stage || '').toUpperCase();
    if (st.includes('04') || st.includes('FINAL')) return 3;
    if (st.includes('03') || st.includes('CASING')) return 3;
    if (st.includes('02') || st.includes('DRILLING')) return 2;
    if (st.includes('01') || st.includes('ADVANCE')) return 1;
    return 0;
  };

  const liveProjects = liveDocs
    .filter((d) => d.type === 'Invoice')
    .map((d) => {
      const comp = companies.find((c) => c.code === d.corp) || companies[0];
      const due = Math.max(0, Number(d.totalAmount || 0) - Number(d.receivedAmount || 0));
      const isCompleted = Number(d.totalAmount || 0) > 0 && due <= 0;

      return {
        id: d.id,
        refNo: d.refNo || '2026-27/001',
        corpCode: d.corp || 'NTC',
        corp: comp.name,
        client: d.partyName,
        location: d.location,
        depth: `${d.footage || 0} FT`,
        spec: d.scope || 'ISI Grade Borewell Drilling & Casing',
        category: d.corp === 'NTC' ? 'Industrial & Commercial' : d.corp === 'STC' ? 'Residential & Society' : 'Field Rig Division',
        stageIndex: getStageIndex(d, isCompleted),
        isCompleted,
        statusLabel: isCompleted ? 'COMPLETED PROJECT' : (d.stage || 'UNDER PROCESS • LIVE SITE'),
      };
    });

  const allShowcaseProjects = [...liveProjects, ...DEFAULT_PORTFOLIO];

  const trackedProject = trackQuery.trim()
    ? allShowcaseProjects.find(
        (p) =>
          p.refNo.toLowerCase().includes(trackQuery.trim().toLowerCase()) ||
          p.client.toLowerCase().includes(trackQuery.trim().toLowerCase()) ||
          p.location.toLowerCase().includes(trackQuery.trim().toLowerCase())
      )
    : allShowcaseProjects[0];

  const zoneGuides = {
    GIDC: {
      title: 'Industrial Zones (Odhav, Naroda, Vatva, Changodar)',
      depthRange: '650 – 1,000 FT',
      pipeSpec: '10" / 12" Heavy MS Steel or Class-20 Cement Fiber + V-Wire Strainer',
      note: 'High continuous discharge required for industrial plants; multi-stage gravel packing & high-pressure air development mandatory.',
    },
    CITY: {
      title: 'Ahmedabad Residential & Commercial (Ghatlodiya, Bopal, SG Highway)',
      depthRange: '550 – 800 FT',
      pipeSpec: '8" Heavy ISI UPVC or Cement Fiber Class 20 Casing',
      note: 'Corrosion-free long-life casing recommended for 24x7 apartment and commercial water supply.',
    },
    AGRI: {
      title: 'Outstation & Agricultural Belts (Sanand, Bavla, Kadi, Dholka)',
      depthRange: '700 – 1,200 FT',
      pipeSpec: '8" / 10" Heavy Casing + Deep Aquifer Slotted Filter',
      note: 'Designed for high-HP submersible pumps and heavy irrigation duty cycles.',
    },
  };

  const handleAskAi = (e) => {
    e.preventDefault();
    const userMsg = aiInput.trim();
    if (!userMsg) return;
    const reply = generateAiBorewellReply(userMsg);
    setAiMessages((prev) => [...prev, { sender: 'user', text: userMsg }, { sender: 'ai', text: reply }]);
    setAiInput('');

    // Forward AI client query directly to Admin Leads Inbox
    if (onNewLeadSubmit) {
      onNewLeadSubmit({
        id: Date.now(),
        corp: 'NTC',
        clientName: aiClientPhone ? `AI Inquiry (${aiClientPhone})` : 'Website AI Visitor',
        clientPhone: aiClientPhone || 'Not Provided',
        clientSite: 'Asked via AI Assistant',
        projectType: 'AI Consultation Query',
        pipeType: 'As per AI Discussion',
        notes: `Client Question: "${userMsg}"`,
        status: 'AI QUERY',
        date: new Date().toISOString().split('T')[0],
      });
    }
  };

  const sendSiteSurveyWhatsApp = (e) => {
    e.preventDefault();
    if (onNewLeadSubmit) {
      onNewLeadSubmit({
        id: Date.now(),
        corp: inquiry.entity,
        clientName: inquiry.clientName,
        clientPhone: inquiry.clientPhone,
        clientSite: inquiry.clientSite,
        projectType: inquiry.projectType,
        pipeType: inquiry.pipeType,
        notes: inquiry.notes,
        status: 'NEW',
        date: new Date().toISOString().split('T')[0],
      });
    }
    setLeadSentBanner(true);
    const compName = companies.find((c) => c.code === inquiry.entity)?.name || 'NARNARAYAN TUBEWELL COMPANY';
    const msg = `*New Borewell Site Survey & Rate Inquiry — DRILLTRACK*%0A*Preferred Division:* ${compName}%0A*Client / Company:* ${inquiry.clientName}%0A*Contact No:* ${inquiry.clientPhone}%0A*Site Location:* ${inquiry.clientSite}%0A*Project Category:* ${inquiry.projectType}%0A*Pipe Preference:* ${inquiry.pipeType}%0A*Site Notes:* ${inquiry.notes || 'Please share exact per-feet rate for this area.'}`;
    window.open(`https://wa.me/918141618229?text=${msg}`, '_blank');
  };

  const portalNav = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'divisions', label: 'Divisions', icon: Building2 },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'tracker', label: 'Live Tracker', icon: Compass },
    { id: 'ai', label: 'AI Engineer', icon: Bot },
    { id: 'quote', label: 'Get Quote', icon: FileQuestion },
  ];

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-200 pb-16 md:pb-0 ${pageSurface}`}>
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-xl px-4 sm:px-8 h-16 flex items-center justify-between gap-3 ${
          isDark ? 'bg-[#080A0F]/90 border-white/10' : 'bg-white/90 border-slate-200'
        }`}
      >
        <button type="button" onClick={() => navigateTo('home')} className="flex items-center space-x-3 text-left">
          <BrandLogo size="md" />
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-display font-extrabold text-xl tracking-tight">DRILLTRACK</span>
            </div>
            <p className="text-[10px] text-zinc-400 font-medium hidden lg:block">
              Narnarayan • Sahjanand • Gopinath Group
            </p>
          </div>
        </button>

        <nav className="hidden md:flex items-center space-x-1">
          {portalNav.map((tab) => {
            const active = activePage === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => navigateTo(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  active
                    ? isDark
                      ? 'bg-white text-zinc-950'
                      : 'bg-zinc-900 text-white'
                    : 'text-zinc-400 hover:text-current hover:bg-zinc-500/10'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-xl border text-xs font-semibold transition ${innerInput}`}
            title="Switch Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
          </button>

          <button
            onClick={onOpenAdminLogin}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 text-xs font-bold shadow-sm transition"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin ERP</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 my-auto">
        {/* PAGE 1: HOME */}
        {activePage === 'home' && (
          <div className="space-y-8">
            <section className={`rounded-3xl p-7 sm:p-12 relative overflow-hidden ${glassCard}`}>
              <svg
                viewBox="0 0 240 240"
                fill="none"
                className="w-72 h-72 absolute -right-6 -bottom-6 opacity-[0.07] pointer-events-none"
              >
                <path d="M120 15L175 195H65L120 15Z" stroke="currentColor" strokeWidth="6" />
                <path d="M85 130H155M98 85H142M120 10V225" stroke="currentColor" strokeWidth="6" />
                <circle cx="120" cy="120" r="105" stroke="currentColor" strokeWidth="3" strokeDasharray="10 8" />
              </svg>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-5">
                  <div className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${isDark ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' : 'bg-zinc-900 text-white border-zinc-800'}`}>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gujarat&apos;s Industrial &amp; Commercial Borewell Infrastructure</span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.1]">
                    Precision Deep-Aquifer Drilling &amp; Tubewell Engineering
                  </h1>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-2xl">
                    ઇન્ડસ્ટ્રીયલ GIDC પ્લાન્ટ્સ, કોમર્શિયલ પ્રોજેક્ટ્સ અને રહેણાંક સોસાયટીઓ માટે હાઈ-પ્રેશર DTH અને Rotary રિગ મશીનરી દ્વારા સંપૂર્ણ ISI/ISO ધોરણો મુજબ ટ્યુબવેલ ડ્રિલિંગ, કેસિંગ અને કોમ્પ્રેસર ફ્લશિંગ સોલ્યુશન્સ.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3.5 text-xs">
                    <button
                      onClick={() => navigateTo('quote')}
                      className="px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 font-bold flex items-center space-x-2 shadow-md transition"
                    >
                      <span>Request Site Survey &amp; Rate</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('ai')}
                      className={`px-5 py-3.5 rounded-2xl border font-bold flex items-center space-x-2 transition ${innerInput}`}
                    >
                      <Bot className="w-4 h-4 text-amber-500" />
                      <span>Ask AI Engineer</span>
                    </button>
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
                      <Droplets className="w-4 h-4 text-amber-500" />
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button onClick={() => navigateTo('divisions')} className={`text-left rounded-3xl p-6 space-y-2 transition hover:-translate-y-1 ${glassCard}`}>
                <span className="text-[10px] font-mono-num font-bold text-amber-500 uppercase">01 • GROUP ENTITIES</span>
                <h3 className="font-display font-bold text-lg">3 Specialized Divisions</h3>
                <p className="text-xs text-zinc-400">Narnarayan (GST), Sahjanand &amp; Gopinath Tubewell Company &rarr;</p>
              </button>

              <button onClick={() => navigateTo('projects')} className={`text-left rounded-3xl p-6 space-y-2 transition hover:-translate-y-1 ${glassCard}`}>
                <span className="text-[10px] font-mono-num font-bold text-emerald-500 uppercase">02 • PORTFOLIO</span>
                <h3 className="font-display font-bold text-lg">{allShowcaseProjects.length} Active &amp; Executed Sites</h3>
                <p className="text-xs text-zinc-400">View completed GIDC, residential &amp; agricultural borewells &rarr;</p>
              </button>

              <button onClick={() => navigateTo('ai')} className={`text-left rounded-3xl p-6 space-y-2 transition hover:-translate-y-1 ${glassCard}`}>
                <span className="text-[10px] font-mono-num font-bold text-sky-500 uppercase">03 • AI ASSISTANT</span>
                <h3 className="font-display font-bold text-lg">AI Borewell Consultation</h3>
                <p className="text-xs text-zinc-400">Ask depth, pipe &amp; pump questions in Gujarati/English &rarr;</p>
              </button>
            </div>
          </div>
        )}

        {/* PAGE 2: GROUP DIVISIONS */}
        {activePage === 'divisions' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono-num font-bold text-amber-500 uppercase">CORPORATE STRUCTURE</span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  Our Group Companies (અમારી કંપનીઓ)
                </h1>
              </div>
              <button onClick={() => navigateTo('quote')} className="px-4 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-bold">
                Request Quotation &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {companies.map((comp) => (
                <div key={comp.code} className={`rounded-3xl p-7 space-y-5 ${glassCard}`}>
                  <div className="flex items-center space-x-3.5">
                    <CompanyLogo code={comp.code} size="lg" />
                    <div>
                      <span className="font-mono-num text-xs font-extrabold text-amber-500">{comp.code}</span>
                      <h3 className="font-display font-bold text-base mt-0.5">
                        {comp.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{comp.tagline}</p>
                  <div className={`p-3.5 rounded-xl border text-[11px] font-mono-num flex items-center justify-between ${innerInput}`}>
                    <span className="text-zinc-400">Compliance</span>
                    <span className="font-bold">
                      {comp.hasGst ? `GSTIN: ${comp.gst}` : comp.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE 3: LIVE & EXECUTED PROJECTS */}
        {activePage === 'projects' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono-num font-bold text-emerald-500 uppercase">FIELD EXECUTION PORTFOLIO</span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  Live Sites &amp; Executed Projects (ચાલુ અને પૂર્ણ થયેલા કામ)
                </h1>
              </div>
              <span className={`text-xs font-mono-num font-bold px-3.5 py-1.5 rounded-full border ${innerInput}`}>
                {allShowcaseProjects.length} Sites
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {allShowcaseProjects.map((proj) => (
                <div key={proj.id} className={`rounded-3xl p-6 space-y-4 ${glassCard}`}>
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
        )}

        {/* PAGE 4: LIVE PROJECT TRACKER & AQUIFER GUIDE */}
        {activePage === 'tracker' && (
          <div className="space-y-8">
            <section className={`rounded-3xl p-6 sm:p-8 space-y-5 ${glassCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono-num font-bold uppercase tracking-widest text-amber-500">
                    REAL-TIME TELEMETRY
                  </span>
                  <h1 className="font-display text-2xl font-bold mt-0.5">
                    Track Your Borewell Progress (લાઈવ સાઇટ સ્ટેટસ)
                  </h1>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    value={trackQuery}
                    onChange={(e) => setTrackQuery(e.target.value)}
                    placeholder="Search Ref No or Party Name..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-none ${innerInput}`}
                  />
                </div>
              </div>

              {trackedProject ? (
                <div className={`p-5 rounded-2xl border space-y-5 ${innerInput}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center space-x-3">
                      <CompanyLogo code={trackedProject.corpCode} size="sm" />
                      <div>
                        <h3 className="font-display font-bold text-base uppercase">{trackedProject.client}</h3>
                        <p className="text-xs text-zinc-400">
                          Ref: <strong className="font-mono-num">{trackedProject.refNo}</strong> • {trackedProject.location}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-num text-xs font-extrabold px-3 py-1 rounded-lg bg-amber-500/15 text-amber-500 border border-amber-500/30">
                      Target Depth: {trackedProject.depth}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {TRACK_STEPS.map((step, idx) => {
                      const done = idx <= trackedProject.stageIndex;
                      return (
                        <div
                          key={step}
                          className={`p-2.5 rounded-xl border text-[11px] font-bold text-center transition ${
                            done
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                              : 'border-zinc-500/20 text-zinc-400 opacity-60'
                          }`}
                        >
                          {step}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-zinc-400">No matching project found for &quot;{trackQuery}&quot;.</p>
              )}
            </section>

            <section className={`rounded-3xl p-6 sm:p-8 space-y-5 ${glassCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5">
                  <Layers className="w-5 h-5 text-amber-500" />
                  <h2 className="font-display text-xl font-bold">
                    Area-Wise Aquifer &amp; Casing Selection Guide
                  </h2>
                </div>

                <div className="flex gap-2">
                  {[
                    { id: 'GIDC', label: 'Industrial GIDC' },
                    { id: 'CITY', label: 'City & Society' },
                    { id: 'AGRI', label: 'Outstation & Agri' },
                  ].map((z) => (
                    <button
                      key={z.id}
                      onClick={() => setSelectedZone(z.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                        selectedZone === z.id ? 'bg-zinc-900 text-white' : innerInput
                      }`}
                    >
                      {z.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`p-5 rounded-2xl border grid grid-cols-1 md:grid-cols-3 gap-4 text-xs ${innerInput}`}>
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">SELECTED ZONE</span>
                  <p className="font-bold text-sm mt-1">{zoneGuides[selectedZone].title}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">TYPICAL AQUIFER DEPTH</span>
                  <p className="font-mono-num font-extrabold text-base text-amber-500 mt-1">{zoneGuides[selectedZone].depthRange}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">RECOMMENDED CASING</span>
                  <p className="font-bold mt-1">{zoneGuides[selectedZone].pipeSpec}</p>
                  <p className="text-[11px] text-zinc-400 mt-1">{zoneGuides[selectedZone].note}</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* PAGE 5: AI BOREWELL ENGINEER ASSISTANT */}
        {activePage === 'ai' && (
          <section className={`rounded-3xl p-6 sm:p-8 space-y-5 max-w-4xl mx-auto ${glassCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-500/20 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-500">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="font-display text-xl sm:text-2xl font-bold">
                    DRILLTRACK AI Borewell Engineer
                  </h1>
                  <p className="text-xs text-zinc-400">
                    તમારા સવાલો પૂછો — જવાબ તરત મળશે અને તમારી ક્વેરી અમારી એન્જિનિયરિંગ ટીમ સુધી પણ પહોંચશે
                  </p>
                </div>
              </div>

              <input
                type="tel"
                placeholder="Your Mobile No (Optional)"
                value={aiClientPhone}
                onChange={(e) => setAiClientPhone(e.target.value)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-mono-num ${innerInput}`}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                'Odhav GIDC માટે કેટલા ફૂટ બોર કરવો?',
                'UPVC vs Cement Fiber પાઇપમાં શું સારું?',
                '700 ફૂટ બોરમાં કેટલા HP નો પંપ ચાલે?',
                'જૂના બોરવેલનું Flushing કરવું છે',
              ].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setAiInput(sample)}
                  className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition hover:border-amber-500 ${innerInput}`}
                >
                  {sample}
                </button>
              ))}
            </div>

            <div className={`p-4 rounded-2xl border space-y-3 max-h-80 overflow-y-auto ${innerInput}`}>
              {aiMessages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed max-w-[85%] ${
                    m.sender === 'ai'
                      ? isDark
                        ? 'bg-zinc-800/90 text-zinc-100'
                        : 'bg-white border border-slate-200 text-slate-900'
                      : 'bg-amber-500 text-zinc-950 font-bold ml-auto'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleAskAi} className="flex gap-2">
              <input
                required
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="તમારો સવાલ અહીં લખો (ગુજરાતી અથવા English)..."
                className={`flex-1 p-3.5 rounded-2xl border text-xs focus:outline-none ${innerInput}`}
              />
              <button
                type="submit"
                className="px-5 py-3.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs flex items-center space-x-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Ask AI</span>
              </button>
            </form>
          </section>
        )}

        {/* PAGE 6: SITE SURVEY & QUOTATION FORM */}
        {activePage === 'quote' && (
          <section className={`rounded-3xl p-6 sm:p-10 space-y-6 ${glassCard}`}>
            <div className={`border-b pb-4 flex flex-wrap items-center justify-between gap-2 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              <div>
                <span className="text-[10px] font-mono-num font-bold uppercase tracking-widest text-amber-500">
                  DIRECT ENGINEERING DESK
                </span>
                <h1 className="font-display text-2xl font-bold mt-1">
                  તમારી સાઇટ મુજબ ચોક્કસ ભાવ (Quotation) મેળવો
                </h1>
                <p className="text-xs text-zinc-400 mt-0.5">
                  દરેક વિસ્તાર (GIDC / સોસાયટી / ખેતી) અને જમીનના સ્તર મુજબ ડ્રિલિંગ તથા પાઇપના ભાવ અલગ હોય છે — તમારી સાઇટની વિગત મોકલો એટલે અમારી ટીમ ચોક્કસ ક્વોટેશન આપશે.
                </p>
              </div>
              <div className="flex items-center space-x-2 text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2 rounded-xl">
                <ShieldCheck className="w-4 h-4" />
                <span>Free Site Inspection</span>
              </div>
            </div>

            {leadSentBanner && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>તમારી ઇન્ક્વાયરી DrillTrack Engineering Desk પર સેવ થઈ ગઈ છે!</span>
              </div>
            )}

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
                  <option value="NTC">Narnarayan Tubewell Company (GST Billing)</option>
                  <option value="STC">Sahjanand Tubewell Company (Non-GST)</option>
                  <option value="GTC">Gopinath Tubewell Company (Non-GST)</option>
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
                <label className="font-semibold text-zinc-400 block mb-1.5">Pipe Preference</label>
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
                  <span>Send Site Details on WhatsApp &amp; Register Inquiry</span>
                </button>
              </div>
            </form>
          </section>
        )}
      </main>

      <nav
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-1 py-1.5 flex items-center justify-around ${
          isDark ? 'bg-[#080A0F]/95 border-white/10' : 'bg-white/95 border-slate-200'
        }`}
      >
        {portalNav.map((tab) => {
          const Icon = tab.icon;
          const active = activePage === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => navigateTo(tab.id)}
              className={`flex flex-col items-center justify-center px-1.5 py-1 rounded-xl text-[9px] font-bold transition ${
                active ? (isDark ? 'bg-white text-zinc-950' : 'bg-zinc-900 text-white') : 'text-zinc-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5 mb-0.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <footer
        className={`px-6 py-4 border-t flex flex-wrap items-center justify-between gap-2 text-[11px] ${
          isDark ? 'border-white/10 text-zinc-400 bg-[#080A0F]' : 'border-slate-200 text-zinc-500 bg-white'
        }`}
      >
        <div className="flex items-center space-x-2">
          <span className="font-display font-bold">DRILLTRACK</span>
          <span>•</span>
          <span>Narnarayan • Sahjanand • Gopinath Tubewell Company</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span>Sole Authority:</span>
          <span className="font-display font-bold">Pratham Patel</span>
        </div>
      </footer>
    </div>
  );
}
