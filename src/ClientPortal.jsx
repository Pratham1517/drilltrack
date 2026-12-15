import React, { useState } from 'react';
import {
  Lock, MapPin, CheckCircle2, Send, Sun, Moon,
  PhoneCall, Droplets, Gauge, Wrench,
  ShieldCheck, ArrowUpRight, Layers, Eye, X,
  Home, Building2, FolderKanban, FileQuestion, Bot
} from 'lucide-react';
import { COMPANIES, CompanyLogo, BrandLogo } from './LoginGate';

const EXECUTED_PORTFOLIO_PLANS = [
  {
    id: 'stc-006',
    refNo: 'STC/006',
    corpCode: 'STC',
    corp: 'SAHJANAND TUBEWELL COMPANY',
    client: 'ODHAV ESTATE INFRASTRUCTURE DEVELOPMENT LTD',
    location: 'Odhav GIDC, Ahmedabad',
    depth: '1,010 FT',
    spec: '8" MS Heavy Casing + Rotary Drilling, Logging, Tanker & Air Compressor Dev.',
    category: 'INDUSTRIAL GIDC',
    details: 'Complete 1,010 FT deep industrial borewell execution with electrical logging, 8" heavy MS steel pipe casing, pea gravel packing, 65 water tankers, and high-pressure air compressor development.',
  },
  {
    id: 'gtc-001',
    refNo: 'GTC/001',
    corpCode: 'GTC',
    corp: 'GOPINATH TUBEWELL COMPANY',
    client: 'SANTORINI WHITE (OGNAJ)',
    location: 'Ognaj, Ahmedabad',
    depth: '890 FT',
    spec: '8" MS New Tubewell Drilling & Heavy Rig Execution',
    category: 'RESIDENTIAL TOWNSHIP',
    details: '890 FT deep new tubewell drilling with 8" MS heavy casing installation for Santorini White residential scheme at Ognaj, Ahmedabad.',
  },
  {
    id: 'gtc-002',
    refNo: 'GTC/002',
    corpCode: 'GTC',
    corp: 'GOPINATH TUBEWELL COMPANY',
    client: 'SIDDHI LAND SPACE LLP (OGNAJ)',
    location: 'Ognaj, Ahmedabad',
    depth: '880 FT',
    spec: '8" MS New Tubewell Drilling & Deep Aquifer Setup',
    category: 'COMMERCIAL & RESIDENTIAL',
    details: '880 FT deep borewell execution with 8" MS pipe assembly for Siddhi Land Space LLP project site at Ognaj, Ahmedabad.',
  },
  {
    id: 'ntc-006',
    refNo: '2026-27/006',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'EXCEL LIFE SPACE REDEVELOPMENT LLP',
    location: 'Shapath 1, S.G. Highway, Bodakdev, Ahmedabad',
    depth: '200 FT',
    spec: '8" Cement Fiber ISI Class-20 Casing + Compressor Cleaning & Gravel Packing',
    category: 'COMMERCIAL HIGH-RISE',
    details: '8" Cement Fiber ISI Class-20 pipe with galvanized heavy clamp, sankus upper plate, 3" topline with ghodi, gravel/clay packing, and compressor cleaning.',
  },
  {
    id: 'ntc-003',
    refNo: '2026-27/003',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'SIDDHI LAND SPACE - SANTORINI WHITE',
    location: 'Opp. Star Bazar, Satellite, Ahmedabad',
    depth: '880 FT',
    spec: '8" x 6.35mm Heavy JINDAL MS Steel Casing + Strainer & Clamp Assembly',
    category: 'PREMIUM SCHEME',
    details: '44 Nos (880 FT) of 8" x 6.35mm Jindal MS Steel Pipe installation with precision strainer, chapala, clamp, shanku, and tavo assembly.',
  },
  {
    id: 'ntc-002',
    refNo: '2026-27/002',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'SIDDHI LAND SPACE LLP - SANTORINI SKY',
    location: 'Jodhpur Char Rasta, Satellite, Ahmedabad',
    depth: '15 HP KSB',
    spec: '15 HP 20-Stage KSB Submersible Pump + 2" Heavy Column Pipe & 400m Cable',
    category: 'PUMPING & ELECTRO-MECH',
    details: '15 HP 20-Stage KSB submersible pump set, 60 Nos of 2" heavy column pipe, 400m 4mm submersible cable, MUG-20 panel, and complete lowering.',
  },
  {
    id: 'ntc-001',
    refNo: '2026-27/001',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'SHREE SIDDHESHWARI BUILDCON',
    location: 'Saundarya Nihar - 2, Ghatlodiya, Ahmedabad',
    depth: '880 FT x 2',
    spec: '2 Nos. 880 FT Complete New Borewells with Material & Heavy Casing',
    category: 'RESIDENTIAL TOWNSHIP',
    details: 'Turnkey drilling and complete material execution for 2 separate 880 FT borewells at Saundarya Nihar - 2, Ghatlodiya.',
  },
  {
    id: 'ntc-005',
    refNo: '2026-27/005',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'SHREE HARI STONE',
    location: 'Pundra, Prantij, Sabarkantha',
    depth: '10 HP KSB',
    spec: '10 HP KSB Pump Motor Rewinding, Bush-Bearing & Commissioning',
    category: 'INDUSTRIAL QUARRY',
    details: '10 HP KSB submersible pump motor extraction, complete rewinding, bush-bearing replacement, cable jointing, and commissioning.',
  },
  {
    id: 'ntc-004',
    refNo: '2026-27/004',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'PARMESHWAR ENGINEERING',
    location: 'Pragatinagar, Naranpura, Ahmedabad',
    depth: 'GRAVEL PACK',
    spec: 'Precision Pea Gravel Packing & Borewell Stabilization',
    category: 'INDUSTRIAL ENGINEERING',
    details: 'High-grade washed pea gravel filter media packing and borewell stabilization at Pragatinagar, Naranpura.',
  },
];

function generateSmartAiBorewellReply(rawQuestion) {
  const q = rawQuestion.toLowerCase();
  const isEnglishOnly =
    !/[\u0A80-\u0AFF]/.test(rawQuestion) &&
    !/(ketla|su|che|mate|karvo|pani|bhav|kayo|kai|kem|chale|nathi|apdo|tamaro)/i.test(rawQuestion);
  const insights = [];

  if (/(ognaj|sg highway|bodakdev|bopal|science city|thaltej|ghatlodia|ghatlodiya|satellite|naranpura|chandkheda|gota|vaishnodevi)/i.test(q)) {
    insights.push(
      isEnglishOnly
        ? '• Location Telemetry (West Ahmedabad / Ognaj / SG Highway / Bopal): Alluvial sand aquifers here typically yield steady water at 850–920 FT. We recently completed 880–890 FT bores in Ognaj & Satellite using 8" x 6.35mm Heavy Jindal MS casing.'
        : '• વિસ્તાર મુજબ સલાહ (Ognaj / SG Highway / Bodakdev / Ghatlodiya / Satellite): આ વિસ્તારમાં સામાન્ય રીતે 850 થી 920 ફૂટ સુધી સારા પાણીના સ્તર મળે છે. અમે Ognaj અને Satellite માં 880–890 ફૂટના બોર 8" x 6.35mm Heavy Jindal MS પાઇપ સાથે સફળતાપૂર્વક કર્યા છે.'
    );
  } else if (/(odhav|naroda|vatva|changodar|sanand|gidc|factory|industrial|kathwada|bavla|kadi|kalol|mehsana)/i.test(q)) {
    insights.push(
      isEnglishOnly
        ? '• Industrial Zone (GIDC / Sanand / Bavla): For 24x7 plant discharge, 750 to 1,050 FT depth with 8" or 10" Heavy MS Steel / Class-20 Cement Fiber pipe and gravel packing is recommended.'
        : '• ઇન્ડસ્ટ્રીયલ GIDC / Sanand / Bavla ઝોન: ફેક્ટરીમાં 24x7 સતત પાણી માટે 750 થી 1,050 ફૂટ ઊંડાઈ અને 8" અથવા 10" Heavy MS Steel / Class-20 Cement Fiber પાઇપ સાથે Gravel Packing શ્રેષ્ઠ રહે છે.'
    );
  }

  const feetMatch = q.match(/(\d{3,4})\s*(ft|feet|foot|ફૂટ)/i);
  if (feetMatch) {
    const ft = Number(feetMatch[1]);
    const hp = ft >= 850 ? '15 HP (18 to 20 Stage)' : ft >= 650 ? '10 HP (14 Stage)' : '7.5 HP (10 Stage)';
    const lowerFt = Math.round(ft * 0.72);
    insights.push(
      isEnglishOnly
        ? `• For ${ft} FT Depth: Recommended pump lowering depth is ~${lowerFt} FT with a ${hp} KSB submersible pump set and 2" heavy column pipe.`
        : `• ${ft} ફૂટ ઊંડાઈ માટે ગણતરી: પંપ ઉતારવાની ઊંડાઈ અંદાજે ${lowerFt} ફૂટ રાખવી જોઈએ અને તેની સાથે ${hp} KSB સબમર્સિબલ પંપ તથા 2" હેવી કોલમ પાઇપ યોગ્ય રહેશે.`
    );
  } else if (/(depth|feet|foot|ketla fut|ફૂટ|ઊંડાઈ|કેટલા)/i.test(q)) {
    insights.push(
      isEnglishOnly
        ? '• Depth Guidance: Residential societies generally require 600–880 FT, whereas industrial GIDC units go 750–1,100 FT depending on local water table.'
        : '• ઊંડાઈ (ફૂટ) વિશે: રહેણાંક સોસાયટી માટે સામાન્ય રીતે 600 થી 880 ફૂટ અને ઇન્ડસ્ટ્રીયલ GIDC માટે 750 થી 1,100 ફૂટ સુધી ડ્રિલિંગ કરવામાં આવે છે.'
    );
  }

  if (/(pipe|casing|upvc|pvc|cement|fiber|ms|jindal|steel|strainer|પાઇપ|કેસિંગ)/i.test(q)) {
    insights.push(
      isEnglishOnly
        ? '• Casing Pipe Selection: (1) 8" x 6.35mm Jindal MS Steel Pipe is strongest for 850+ FT deep bores. (2) 8" Cement Fiber ISI Class-20 & Heavy UPVC are 100% rust-free and ideal for 500–750 FT.'
        : '• પાઇપ પસંદગી: (1) 850+ ફૂટ ઊંડા બોર અને હેવી પ્રેશર માટે 8" x 6.35mm Jindal MS Steel પાઇપ સૌથી મજબૂત છે. (2) 500–750 ફૂટ માટે 8" Cement Fiber ISI Class-20 અથવા Heavy UPVC પાઇપ કાટ-મુક્ત અને કિફાયતી રહે છે.'
    );
  }

  if (/(pump|motor|ksb|hp|stage|cable|column|rewinding|પંપ|મોટર|કેબલ)/i.test(q)) {
    insights.push(
      isEnglishOnly
        ? '• Submersible Pump & Accessories: We supply & install KSB Submersible Pumps (7.5 HP to 20 HP), 2" Heavy Column Pipes, 4mm/6mm submersible cable, and handle motor rewinding & bush-bearing overhauls.'
        : '• પંપ અને મોટર સેટઅપ: અમે KSB સબમર્સિબલ પંપ (7.5 HP થી 20 HP), 2" હેવી કોલમ પાઇપ, 4mm/6mm કેબલ, તથા મોટર રિવાઇન્ડિંગ અને બુશ-બેરિંગ રિપેરિંગનું સંપૂર્ણ કામ કરીએ છીએ.'
    );
  }

  if (/(rotary|dth|rig|flushing|compressor|clean|sand|reti|mud|gravel|kapchi|રિગ|સફાઈ|રેતી|કપચી)/i.test(q)) {
    insights.push(
      isEnglishOnly
        ? '• Drilling & Development: Heavy Rotary rigs for alluvial soil and DTH rigs for rock, followed by Pea Gravel packing, Mud Lifting tankers, and 350 PSI Air Compressor flushing.'
        : '• ડ્રિલિંગ અને ફ્લશિંગ: માટીવાળી જમીનમાં Heavy Rotary રિગ અને પથ્થરવાળા વિસ્તારમાં DTH રિગ વપરાય છે. ત્યારબાદ કપચી પેકિંગ, મડ લિફ્ટિંગ ટેન્કર અને Air Compressor Flushing દ્વારા ચોખ્ખું પાણી તૈયાર કરી આપવામાં આવે છે.'
    );
  }

  if (/(rate|price|cost|quote|quotation|gst|bill|time|days|bhav|kharch|ketlo|ભાવ|ખર્ચ|બિલ|દિવસ)/i.test(q)) {
    insights.push(
      isEnglishOnly
        ? '• Exact Rate & Billing: Rates depend on location, pipe grade (Jindal MS vs Cement Fiber), and depth. Execution takes 2–4 days. Both 18% GST (Narnarayan) and Non-GST (Sahjanand / Gopinath) billing available.'
        : '• ભાવ, સમય અને બિલિંગ: પ્રતિ-ફૂટ ભાવ તમારા લોકેશન અને પાઇપની પસંદગી પર આધાર રાખે છે, અને કામ 2 થી 4 દિવસમાં પૂર્ણ થાય છે. અમારી પાસે 18% GST (Narnarayan) અને Non-GST (Sahjanand / Gopinath) બંને બિલિંગ સુવિધા છે.'
    );
  }

  if (insights.length === 0) {
    insights.push(
      isEnglishOnly
        ? '• Engineering Consultation: Complete turnkey borewell execution up to 1,500 FT across Gujarat — Rotary/DTH drilling, Jindal MS / Cement Fiber / UPVC casing, gravel packing, compressor flushing & KSB pumps.'
        : '• એન્જિનિયરિંગ માર્ગદર્શન: અમે સમગ્ર ગુજરાતમાં 1,500 ફૂટ સુધી Rotary અને DTH રિગ દ્વારા બોરવેલ ડ્રિલિંગ, Jindal MS / Cement Fiber / UPVC પાઇપ, કપચી પેકિંગ, કોમ્પ્રેસર ફ્લશિંગ અને KSB પંપ ઇન્સ્ટોલેશનનું સંપૂર્ણ કામ કરીએ છીએ.'
    );
  }

  const closing = isEnglishOnly
    ? 'Share your site location & mobile number above or call +91 81416 18229 for an exact site-specific rate.'
    : 'તમારી સાઇટનું લોકેશન અને મોબાઈલ નંબર ઉપર નાખો અથવા +91 81416 18229 પર કોલ કરો એટલે અમારા એન્જિનિયર ચોક્કસ ભાવ મોકલી આપશે.';

  return `${insights.join('\n\n')}\n\n${closing}`;
}

export default function ClientPortal({
  isDark,
  toggleTheme,
  onOpenAdminLogin,
  maintenanceMode = false,
  companies = COMPANIES,
  onNewLeadSubmit,
}) {
  const [activePage, setActivePage] = useState('home');
  const [selectedZone, setSelectedZone] = useState('GIDC');
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);
  const [leadSentBanner, setLeadSentBanner] = useState(false);

  const [aiInput, setAiInput] = useState('');
  const [aiClientPhone, setAiClientPhone] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      sender: 'ai',
      text: 'નમસ્તે! હું DRILLTRACK AI Borewell Engineer છું. તમે બોરવેલને લગતો કોઈ પણ સવાલ (વિસ્તાર મુજબ ઊંડાઈ, Jindal MS vs Cement Fiber vs UPVC પાઇપ, DTH vs Rotary રિગ, KSB પંપ HP, ફ્લશિંગ કે અંદાજિત ખર્ચ) ગુજરાતી કે English માં પૂછી શકો છો!',
    },
  ]);

  const [inquiry, setInquiry] = useState({
    entity: 'NTC',
    projectType: 'Industrial GIDC / Factory',
    pipeType: '8" Cement Fiber ISI Class 20',
    clientName: '',
    clientPhone: '',
    clientSite: '',
    notes: '',
  });

  const pageSurface = isDark ? 'dt-poster-dark text-zinc-100' : 'dt-poster-light text-zinc-900';
  const cardStyle = isDark
    ? 'bg-[#111114] border border-zinc-800'
    : 'bg-white border border-zinc-200';
  const subtleBox = isDark
    ? 'bg-[#09090B] border border-zinc-800 text-zinc-100 focus:border-zinc-500'
    : 'bg-zinc-50 border border-zinc-200 text-zinc-900 focus:border-zinc-900';
  const ctaBtn = isDark
    ? 'bg-white text-zinc-950 hover:bg-zinc-200 font-bold'
    : 'bg-zinc-950 text-white hover:bg-zinc-800 font-bold';

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (maintenanceMode) {
    return (
      <div className={`min-h-screen flex flex-col justify-between p-6 ${pageSurface}`}>
        <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
          <div className="flex items-center space-x-3">
            <BrandLogo size="md" />
            <span className="font-display font-extrabold text-lg tracking-tight">DRILLTRACK</span>
          </div>
          <button onClick={onOpenAdminLogin} className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 ${subtleBox}`}>
            <Lock className="w-3.5 h-3.5" />
            <span>Admin ERP</span>
          </button>
        </div>

        <div className={`max-w-lg w-full mx-auto rounded-2xl p-8 sm:p-10 text-center space-y-5 my-auto ${cardStyle}`}>
          <Wrench className="w-10 h-10 mx-auto text-zinc-400" />
          <h1 className="font-display text-2xl font-extrabold">Portal Under Scheduled Update</h1>
          <p className="text-xs text-zinc-400 leading-relaxed">
            અમે હાલમાં અમારી સાઇટ્સ અને એન્જિનિયરિંગ ડેટા અપડેટ કરી રહ્યા છીએ. તાત્કાલિક ઇન્ક્વાયરી માટે સીધો સંપર્ક કરો:
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2 text-xs">
            <a href="tel:+918141618229" className={`px-4 py-2.5 rounded-lg flex items-center gap-1.5 ${ctaBtn}`}>
              <PhoneCall className="w-3.5 h-3.5" />
              <span>+91 81416 18229</span>
            </a>
            <a href="https://wa.me/918141618229" target="_blank" rel="noreferrer" className="px-4 py-2.5 rounded-lg bg-emerald-700 text-white font-bold flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="text-center text-[11px] text-zinc-500">DRILLTRACK • Sole Authority: Pratham Patel</div>
      </div>
    );
  }

  const zoneGuides = {
    GIDC: {
      title: 'Industrial Zones (Odhav, Naroda, Vatva, Changodar)',
      depthRange: '650 – 1,010 FT',
      pipeSpec: '8" x 6.35mm Jindal MS Steel or Class-20 Cement Fiber + Strainer',
      note: 'High continuous discharge required for industrial plants; multi-stage gravel packing & high-pressure air development mandatory.',
    },
    CITY: {
      title: 'Ahmedabad Residential & Commercial (Ognaj, Ghatlodiya, Bodakdev, Satellite)',
      depthRange: '550 – 890 FT',
      pipeSpec: '8" Heavy ISI UPVC, Jindal MS or Cement Fiber Class 20 Casing',
      note: 'Corrosion-free long-life casing recommended for 24x7 apartment and commercial water supply.',
    },
    AGRI: {
      title: 'Outstation & Agricultural Belts (Sanand, Bavla, Prantij, Dholka)',
      depthRange: '700 – 1,200 FT',
      pipeSpec: '8" / 10" Heavy Casing + Deep Aquifer Slotted Filter',
      note: 'Designed for 10 HP to 15 HP KSB submersible pumps and heavy duty cycles.',
    },
  };

  const handleAskAi = (e) => {
    e.preventDefault();
    const userMsg = aiInput.trim();
    if (!userMsg) return;
    const reply = generateSmartAiBorewellReply(userMsg);
    setAiMessages((prev) => [...prev, { sender: 'user', text: userMsg }, { sender: 'ai', text: reply }]);
    setAiInput('');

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
    { id: 'home', label: 'HOME', icon: Home },
    { id: 'divisions', label: 'DIVISIONS', icon: Building2 },
    { id: 'projects', label: 'EXECUTED PLANS', icon: FolderKanban },
    { id: 'ai', label: 'AI ENGINEER', icon: Bot },
    { id: 'quote', label: 'GET QUOTE', icon: FileQuestion },
  ];

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-200 pb-16 md:pb-0 ${pageSurface}`}>
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-zinc-950 text-zinc-200 text-[10px] font-mono-num tracking-widest uppercase py-2 px-4 text-center border-b border-zinc-800">
        DIRECT ENGINEERING DESK • AHMEDABAD &amp; GUJARAT • CALL: +91 81416 18229
      </div>

      {/* CLEAN EDITORIAL HEADER */}
      <header
        className={`sticky top-0 z-30 border-b px-4 sm:px-8 h-16 flex items-center justify-between gap-3 ${
          isDark ? 'bg-[#09090B]/95 border-zinc-800' : 'bg-white/95 border-zinc-200'
        } backdrop-blur-md`}
      >
        <button type="button" onClick={() => navigateTo('home')} className="flex items-center space-x-3 text-left">
          <BrandLogo size="md" />
          <div>
            <span className="font-display font-extrabold text-xl tracking-tight block">DRILLTRACK</span>
            <p className="text-[10px] text-zinc-400 font-medium hidden lg:block">
              Narnarayan • Sahjanand • Gopinath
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
                className={`px-3.5 py-2 rounded-lg text-[11px] font-bold tracking-wider transition ${
                  active
                    ? ctaBtn
                    : 'text-zinc-400 hover:text-current'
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
            className={`p-2 rounded-lg border text-xs transition ${subtleBox}`}
            title="Switch Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenAdminLogin}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs transition ${ctaBtn}`}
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
            <section className={`rounded-2xl p-7 sm:p-12 ${cardStyle}`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-5">
                  <span className={`inline-block px-3 py-1 rounded text-[10px] font-mono-num font-bold uppercase tracking-widest ${subtleBox}`}>
                    EST. INFRASTRUCTURE • GUJARAT
                  </span>

                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight">
                    Precision Deep-Aquifer Drilling &amp; Tubewell Engineering
                  </h1>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-2xl">
                    ઇન્ડસ્ટ્રીયલ GIDC પ્લાન્ટ્સ, કોમર્શિયલ પ્રોજેક્ટ્સ અને રહેણાંક સોસાયટીઓ માટે હાઈ-પ્રેશર DTH અને Rotary રિગ મશીનરી દ્વારા સંપૂર્ણ ISI/ISO ધોરણો મુજબ ટ્યુબવેલ ડ્રિલિંગ, કેસિંગ અને કોમ્પ્રેસર ફ્લશિંગ સોલ્યુશન્સ.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
                    <button
                      onClick={() => navigateTo('quote')}
                      className={`px-6 py-3.5 rounded-lg flex items-center space-x-2 transition ${ctaBtn}`}
                    >
                      <span>REQUEST SITE SURVEY</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('projects')}
                      className={`px-5 py-3.5 rounded-lg font-bold transition ${subtleBox}`}
                    >
                      EXECUTED PLANS ({EXECUTED_PORTFOLIO_PLANS.length})
                    </button>
                    <a
                      href="tel:+918141618229"
                      className={`px-5 py-3.5 rounded-lg font-bold flex items-center space-x-2 transition ${subtleBox}`}
                    >
                      <PhoneCall className="w-4 h-4 text-emerald-500" />
                      <span className="font-mono-num">+91 81416 18229</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3.5">
                  <div className={`p-5 rounded-xl ${subtleBox}`}>
                    <div className="flex items-center space-x-2 text-zinc-400 text-[10px] font-mono-num font-bold uppercase tracking-wider">
                      <Droplets className="w-4 h-4" />
                      <span>DRILLING CAPACITY</span>
                    </div>
                    <p className="font-mono-num text-2xl font-extrabold mt-1">Up to 1,500 FT</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">Rotary &amp; DTH Heavy Rigs</p>
                  </div>

                  <div className={`p-5 rounded-xl ${subtleBox}`}>
                    <div className="flex items-center space-x-2 text-zinc-400 text-[10px] font-mono-num font-bold uppercase tracking-wider">
                      <Gauge className="w-4 h-4" />
                      <span>CASING STANDARDS</span>
                    </div>
                    <p className="font-mono-num text-xl font-extrabold mt-1">Jindal MS / ISI Class 20</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">Cement Fiber, UPVC &amp; Steel</p>
                  </div>
                </div>
              </div>
            </section>

            {/* AREA-WISE CASING & AQUIFER GUIDE */}
            <section className={`rounded-2xl p-6 sm:p-8 space-y-5 ${cardStyle}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5">
                  <Layers className="w-5 h-5 text-zinc-400" />
                  <h2 className="font-display text-lg font-extrabold uppercase tracking-tight">
                    Area-Wise Aquifer &amp; Casing Guide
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
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                        selectedZone === z.id ? ctaBtn : subtleBox
                      }`}
                    >
                      {z.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`p-5 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4 text-xs ${subtleBox}`}>
                <div>
                  <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">SELECTED ZONE</span>
                  <p className="font-bold text-sm mt-1">{zoneGuides[selectedZone].title}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">TYPICAL AQUIFER DEPTH</span>
                  <p className="font-mono-num font-extrabold text-base mt-1">{zoneGuides[selectedZone].depthRange}</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">RECOMMENDED CASING</span>
                  <p className="font-bold mt-1">{zoneGuides[selectedZone].pipeSpec}</p>
                  <p className="text-[11px] text-zinc-400 mt-1">{zoneGuides[selectedZone].note}</p>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button onClick={() => navigateTo('divisions')} className={`text-left rounded-2xl p-6 space-y-2 transition hover:-translate-y-0.5 ${cardStyle}`}>
                <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">01 • GROUP ENTITIES</span>
                <h3 className="font-display font-bold text-lg">3 Specialized Divisions</h3>
                <p className="text-xs text-zinc-400">Narnarayan (GST), Sahjanand &amp; Gopinath Tubewell Company &rarr;</p>
              </button>

              <button onClick={() => navigateTo('projects')} className={`text-left rounded-2xl p-6 space-y-2 transition hover:-translate-y-0.5 ${cardStyle}`}>
                <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">02 • EXECUTED PLANS</span>
                <h3 className="font-display font-bold text-lg">{EXECUTED_PORTFOLIO_PLANS.length} Completed Sites</h3>
                <p className="text-xs text-zinc-400">View Odhav GIDC, Ognaj, Satellite &amp; Ghatlodiya plans &rarr;</p>
              </button>

              <button onClick={() => navigateTo('ai')} className={`text-left rounded-2xl p-6 space-y-2 transition hover:-translate-y-0.5 ${cardStyle}`}>
                <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">03 • AI ASSISTANT</span>
                <h3 className="font-display font-bold text-lg">AI Borewell Consultation</h3>
                <p className="text-xs text-zinc-400">Ask any depth, pipe, rig, flushing or KSB pump question &rarr;</p>
              </button>
            </div>
          </div>
        )}

        {/* PAGE 2: GROUP DIVISIONS */}
        {activePage === 'divisions' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">CORPORATE STRUCTURE</span>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                  Our Group Companies (અમારી કંપનીઓ)
                </h1>
              </div>
              <button onClick={() => navigateTo('quote')} className={`px-4 py-2.5 rounded-lg text-xs ${ctaBtn}`}>
                Request Quotation &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {companies.map((comp) => (
                <div key={comp.code} className={`rounded-2xl p-7 space-y-5 ${cardStyle}`}>
                  <div className="flex items-center space-x-3.5">
                    <CompanyLogo code={comp.code} size="lg" />
                    <div>
                      <span className="font-mono-num text-xs font-extrabold text-zinc-400">{comp.code}</span>
                      <h3 className="font-display font-bold text-base mt-0.5">
                        {comp.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{comp.tagline}</p>
                  <div className={`p-3.5 rounded-xl text-[11px] font-mono-num flex items-center justify-between ${subtleBox}`}>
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

        {/* PAGE 3: EXECUTED PLANS CATALOG GRID */}
        {activePage === 'projects' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">COMPLETED WORK CATALOG</span>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                  Executed Plans &amp; Projects ({EXECUTED_PORTFOLIO_PLANS.length})
                </h1>
              </div>
              <button onClick={() => navigateTo('quote')} className={`px-4 py-2 rounded-lg text-xs ${ctaBtn}`}>
                Book Similar Site &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {EXECUTED_PORTFOLIO_PLANS.map((proj) => (
                <div key={proj.id} className={`rounded-2xl p-6 flex flex-col justify-between space-y-4 transition hover:-translate-y-0.5 ${cardStyle}`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono-num font-bold px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-500">
                        COMPLETED
                      </span>
                      <span className="text-[10px] font-mono-num font-bold text-zinc-400">{proj.category}</span>
                    </div>

                    <div className="flex items-start space-x-3">
                      <CompanyLogo code={proj.corpCode} size="sm" />
                      <div>
                        <h3 className="font-display font-bold text-sm uppercase leading-snug">
                          {proj.client}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                          <span>{proj.location}</span>
                        </p>
                      </div>
                    </div>

                    <div className={`p-3 rounded-xl flex items-center justify-between text-xs ${subtleBox}`}>
                      <span className="font-medium truncate pr-2">{proj.spec}</span>
                      <span className="font-mono-num font-extrabold shrink-0">{proj.depth}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-500/15 flex items-center justify-between">
                    <span className="text-[10px] font-mono-num text-zinc-400">{proj.corpCode}</span>
                    <button
                      onClick={() => setSelectedProjectModal(proj)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 ${subtleBox}`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE 4: AI BOREWELL ENGINEER ASSISTANT */}
        {activePage === 'ai' && (
          <section className={`rounded-2xl p-6 sm:p-8 space-y-5 max-w-4xl mx-auto ${cardStyle}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-500/20 pb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${subtleBox}`}>
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="font-display text-xl sm:text-2xl font-extrabold">
                    DRILLTRACK AI Borewell Engineer
                  </h1>
                  <p className="text-xs text-zinc-400">
                    બોરવેલને લગતો કોઈ પણ સવાલ પૂછો — જવાબ તરત મળશે અને તમારી ક્વેરી અમારી ટીમ સુધી પહોંચશે
                  </p>
                </div>
              </div>

              <input
                type="tel"
                placeholder="Your Mobile No (Optional)"
                value={aiClientPhone}
                onChange={(e) => setAiClientPhone(e.target.value)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono-num ${subtleBox}`}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                'Ognaj / SG Highway માટે કેટલા ફૂટ બોર કરવો?',
                'Jindal MS vs Cement Fiber પાઇપમાં શું સારું?',
                '880 ફૂટ બોરમાં કેટલા HP નો KSB પંપ ચાલે?',
                'જૂના બોરવેલનું Compressor Flushing અને રેતી સફાઈ',
                'બોરવેલ કરતા કેટલા દિવસ લાગે અને GST બિલ મળશે?',
              ].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setAiInput(sample)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition ${subtleBox}`}
                >
                  {sample}
                </button>
              ))}
            </div>

            <div className={`p-4 rounded-xl space-y-3 max-h-96 overflow-y-auto ${subtleBox}`}>
              {aiMessages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3.5 rounded-xl text-xs leading-relaxed whitespace-pre-line max-w-[88%] ${
                    m.sender === 'ai'
                      ? isDark
                        ? 'bg-zinc-800 text-zinc-100'
                        : 'bg-white border border-zinc-200 text-zinc-900'
                      : `${ctaBtn} ml-auto`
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
                className={`flex-1 p-3.5 rounded-xl text-xs focus:outline-none ${subtleBox}`}
              />
              <button
                type="submit"
                className={`px-5 py-3.5 rounded-xl text-xs flex items-center space-x-1.5 ${ctaBtn}`}
              >
                <Send className="w-4 h-4" />
                <span>Ask AI</span>
              </button>
            </form>
          </section>
        )}

        {/* PAGE 5: SITE SURVEY & QUOTATION FORM */}
        {activePage === 'quote' && (
          <section className={`rounded-2xl p-6 sm:p-10 space-y-6 ${cardStyle}`}>
            <div className={`border-b pb-4 flex flex-wrap items-center justify-between gap-2 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
              <div>
                <span className="text-[10px] font-mono-num font-bold uppercase tracking-widest text-zinc-400">
                  DIRECT ENGINEERING DESK
                </span>
                <h1 className="font-display text-2xl font-extrabold mt-1">
                  તમારી સાઇટ મુજબ ચોક્કસ ભાવ (Quotation) મેળવો
                </h1>
                <p className="text-xs text-zinc-400 mt-0.5">
                  દરેક વિસ્તાર (GIDC / સોસાયટી / ખેતી) અને જમીનના સ્તર મુજબ ડ્રિલિંગ તથા પાઇપના ભાવ અલગ હોય છે — તમારી સાઇટની વિગત મોકલો એટલે અમારી ટીમ ચોક્કસ ક્વોટેશન આપશે.
                </p>
              </div>
              <div className="flex items-center space-x-2 text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2 rounded-lg">
                <ShieldCheck className="w-4 h-4" />
                <span>Free Site Inspection</span>
              </div>
            </div>

            {leadSentBanner && (
              <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-xs font-bold flex items-center gap-2">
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
                  className={`w-full p-3.5 rounded-xl focus:outline-none ${subtleBox}`}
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
                  className={`w-full p-3.5 rounded-xl font-mono-num focus:outline-none ${subtleBox}`}
                />
              </div>

              <div>
                <label className="font-semibold text-zinc-400 block mb-1.5">Exact Site Location / GIDC *</label>
                <input
                  required
                  placeholder="e.g. Ognaj / Odhav GIDC / Bodakdev / Bopal"
                  value={inquiry.clientSite}
                  onChange={(e) => setInquiry({ ...inquiry, clientSite: e.target.value })}
                  className={`w-full p-3.5 rounded-xl focus:outline-none ${subtleBox}`}
                />
              </div>

              <div>
                <label className="font-semibold text-zinc-400 block mb-1.5">Preferred Billing Division</label>
                <select
                  value={inquiry.entity}
                  onChange={(e) => setInquiry({ ...inquiry, entity: e.target.value })}
                  className={`w-full p-3.5 rounded-xl font-semibold focus:outline-none ${subtleBox}`}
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
                  className={`w-full p-3.5 rounded-xl font-semibold focus:outline-none ${subtleBox}`}
                >
                  <option value="Industrial GIDC / Factory">Industrial GIDC / Factory Borewell</option>
                  <option value="Residential Society / Commercial">Residential Society / Commercial Scheme</option>
                  <option value="Agriculture / Farm Borewell">Agriculture / Farm Borewell</option>
                  <option value="Submersible Pump & Flushing">Submersible Pump Set &amp; Flushing</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-zinc-400 block mb-1.5">Pipe Preference</label>
                <select
                  value={inquiry.pipeType}
                  onChange={(e) => setInquiry({ ...inquiry, pipeType: e.target.value })}
                  className={`w-full p-3.5 rounded-xl font-semibold focus:outline-none ${subtleBox}`}
                >
                  <option value='8" Cement Fiber ISI Class 20'>8&quot; Cement Fiber ISI Class 20</option>
                  <option value='8" x 6.35mm Heavy Jindal MS Pipe'>8&quot; x 6.35mm Heavy Jindal MS Pipe</option>
                  <option value='8" UPVC Heavy ISI Casing'>8&quot; UPVC Heavy ISI Casing</option>
                  <option value="Need Engineer Advice">Need Engineer Advice on Pipe</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold text-zinc-400 block mb-1.5">Additional Site Requirement (Optional)</label>
                <input
                  placeholder="e.g. Required depth around 880 ft, 15 HP KSB pump set..."
                  value={inquiry.notes}
                  onChange={(e) => setInquiry({ ...inquiry, notes: e.target.value })}
                  className={`w-full p-3.5 rounded-xl focus:outline-none ${subtleBox}`}
                />
              </div>

              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  className={`w-full py-4 rounded-xl text-sm flex items-center justify-center space-x-2 transition ${ctaBtn}`}
                >
                  <Send className="w-4 h-4" />
                  <span>Send Site Details on WhatsApp &amp; Register Inquiry</span>
                </button>
              </div>
            </form>
          </section>
        )}
      </main>

      {/* QUICK VIEW MODAL FOR EXECUTED PLANS */}
      {selectedProjectModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className={`max-w-lg w-full rounded-2xl p-6 space-y-4 text-xs ${cardStyle}`}>
            <div className="flex items-center justify-between border-b border-zinc-500/20 pb-3">
              <div className="flex items-center space-x-2.5">
                <CompanyLogo code={selectedProjectModal.corpCode} size="sm" />
                <div>
                  <span className="font-mono-num text-[10px] font-bold text-zinc-400">{selectedProjectModal.corp}</span>
                  <h3 className="font-display font-bold text-base uppercase">{selectedProjectModal.client}</h3>
                </div>
              </div>
              <button onClick={() => setSelectedProjectModal(null)} className="text-zinc-400 hover:text-rose-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className={`p-4 rounded-xl space-y-2 ${subtleBox}`}>
              <p><strong>Location:</strong> {selectedProjectModal.location}</p>
              <p><strong>Execution Scale:</strong> <span className="font-mono-num font-bold">{selectedProjectModal.depth}</span></p>
              <p className="text-zinc-400 leading-relaxed pt-1">{selectedProjectModal.details}</p>
            </div>

            <button
              onClick={() => {
                setInquiry((prev) => ({
                  ...prev,
                  entity: selectedProjectModal.corpCode,
                  clientSite: selectedProjectModal.location,
                }));
                setSelectedProjectModal(null);
                navigateTo('quote');
              }}
              className={`w-full py-3 rounded-xl text-xs ${ctaBtn}`}
            >
              Request Rate for Similar Project
            </button>
          </div>
        </div>
      )}

      <nav
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-1 py-1.5 flex items-center justify-around ${
          isDark ? 'bg-[#09090B]/95 border-zinc-800' : 'bg-white/95 border-zinc-200'
        }`}
      >
        {portalNav.map((tab) => {
          const Icon = tab.icon;
          const active = activePage === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => navigateTo(tab.id)}
              className={`flex flex-col items-center justify-center px-1.5 py-1 rounded-lg text-[8.5px] font-bold transition ${
                active ? ctaBtn : 'text-zinc-400'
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
          isDark ? 'border-zinc-800 text-zinc-400 bg-[#09090B]' : 'border-zinc-200 text-zinc-500 bg-white'
        }`}
      >
        <div className="flex items-center space-x-2">
          <span className="font-display font-bold">DRILLTRACK</span>
          <span>•</span>
          <span>18, Gopal Baug Society, Ghatlodiya, Ahmedabad - 380061</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span>Sole Authority:</span>
          <span className="font-display font-bold">Pratham Patel</span>
        </div>
      </footer>
    </div>
  );
}
