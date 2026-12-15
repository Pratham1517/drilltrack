import React, { useState } from 'react';
import {
  Lock, MapPin, CheckCircle2, Send, Sun, Moon,
  PhoneCall, Sparkles, Droplets, Gauge, Loader2, Wrench,
  ShieldCheck, ArrowUpRight, Layers,
  Home, Building2, FolderKanban, FileQuestion, Bot
} from 'lucide-react';
import { COMPANIES, CompanyLogo, BrandLogo } from './LoginGate';

const REAL_COMPLETED_PORTFOLIO = [
  {
    id: 'ntc-006',
    refNo: '2026-27/006',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'EXCEL LIFE SPACE REDEVELOPMENT LLP',
    location: 'Shapath 1, S.G. Highway, Bodakdev, Ahmedabad',
    depth: '200 FT',
    spec: '8" Cement Fiber ISI Class-20 Casing + Compressor Cleaning & Gravel Packing',
    category: 'Commercial High-Rise',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
  {
    id: 'ntc-005',
    refNo: '2026-27/005',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'SHREE HARI STONE',
    location: 'Pundra, Prantij, Sabarkantha',
    depth: 'Submersible Setup',
    spec: '10 HP KSB Pump Motor Rewinding, Bush-Bearing & Commissioning',
    category: 'Industrial Quarry Plant',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
  {
    id: 'ntc-004',
    refNo: '2026-27/004',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'PARMESHWAR ENGINEERING',
    location: 'Pragatinagar, Naranpura, Ahmedabad',
    depth: 'Aquifer Filter',
    spec: 'Precision Pea Gravel Packing & Borewell Stabilization',
    category: 'Industrial Engineering',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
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
    category: 'Premium Residential Scheme',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
  {
    id: 'ntc-002',
    refNo: '2026-27/002',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'SIDDHI LAND SPACE LLP - SANTORINI SKY',
    location: 'Jodhpur Char Rasta, Satellite, Ahmedabad',
    depth: 'High-Stage Pump',
    spec: '15 HP 20-Stage KSB Submersible Pump + 2" Heavy Column Pipe & 400m Cable',
    category: 'High-Rise Township',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
  {
    id: 'ntc-001',
    refNo: '2026-27/001',
    corpCode: 'NTC',
    corp: 'NARNARAYAN TUBEWELL COMPANY',
    client: 'SHREE SIDDHESHWARI BUILDCON',
    location: 'Saundarya Nihar - 2, Ghatlodiya, Ahmedabad',
    depth: '880 FT (x2 Bores)',
    spec: '2 Nos. 880 FT Complete New Borewells with Material & Heavy Casing',
    category: 'Residential Township',
    isCompleted: true,
    statusLabel: 'COMPLETED PROJECT',
  },
];

function generateAiBorewellReply(questionText) {
  const q = questionText.toLowerCase();
  if (q.includes('gidc') || q.includes('factory') || q.includes('industrial') || q.includes('odhav') || q.includes('changodar') || q.includes('vatva')) {
    return 'àª‡àª¨à«àª¡àª¸à«àªŸà«àª°à«€àª¯àª² GIDC àªªà«àª²àª¾àª¨à«àªŸ àª®àª¾àªŸà«‡ àª¸àª¾àª®àª¾àª¨à«àª¯ àª°à«€àª¤à«‡ 650 àª¥à«€ 1,000 àª«à«‚àªŸ àªŠàª‚àª¡àª¾àªˆ àª…àª¨à«‡ 8" àª…àª¥àªµàª¾ 10" Heavy Jindal MS Steel / Class-20 Cement Fiber àª•à«‡àª¸àª¿àª‚àª— àªªàª¾àª‡àªª àª¶à«àª°à«‡àª·à«àª  àª°àª¹à«‡ àª›à«‡, àªœà«‡àª¥à«€ 24x7 àª¹àª¾àªˆ-àª¡àª¿àª¸à«àªšàª¾àª°à«àªœ àªªàª¾àª£à«€ àª®àª³à«€ àª°àª¹à«‡. àª…àª®àª¾àª°à«€ Narnarayan Tubewell Company (GST Registered) àª† àª®àª¾àªŸà«‡ àª¸àª‚àªªà«‚àª°à«àª£ àª¸àª°à«àªŸàª¿àª«àª¾àª‡àª¡ àª•àª¾àª® àª•àª°à«‡ àª›à«‡.';
  }
  if (q.includes('pipe') || q.includes('upvc') || q.includes('cement') || q.includes('ms') || q.includes('jindal') || q.includes('casing')) {
    return 'àªªàª¾àª‡àªªàª¨à«€ àªªàª¸àª‚àª¦àª—à«€ àªœàª®à«€àª¨àª¨àª¾ àª¸à«àª¤àª° àª®à«àªœàª¬ àª¥àª¾àª¯ àª›à«‡: (1) àª°àª¹à«‡àª£àª¾àª‚àª• àª¸à«‹àª¸àª¾àª¯àªŸà«€ àª®àª¾àªŸà«‡ 8" Heavy ISI UPVC àª…àª¥àªµàª¾ Cement Fiber Class-20 àªªàª¾àª‡àªª àª•àª¾àªŸ-àª®à«àª•à«àª¤ àª…àª¨à«‡ àª²àª¾àª‚àª¬àª¾ àª†àª¯à«àª·à«àª¯ àª®àª¾àªŸà«‡ àª¶à«àª°à«‡àª·à«àª  àª›à«‡. (2) 850+ àª«à«‚àªŸ àªŠàª‚àª¡àª¾àªˆ àª•à«‡ àª•à«‹àª®àª°à«àª¶àª¿àª¯àª² àªŸàª¾àªµàª° àª®àª¾àªŸà«‡ 8" x 6.35mm Heavy Jindal MS Steel Casing àª…àª¨à«‡ V-Wire Slotted Strainer àªµàªªàª°àª¾àª¯ àª›à«‡.';
  }
  if (q.includes('pump') || q.includes('hp') || q.includes('motor') || q.includes('ksb') || q.includes('submersible')) {
    return 'àª¬à«‹àª°àªµà«‡àª²àª¨à«€ àªŠàª‚àª¡àª¾àªˆ àª®à«àªœàª¬ àªªàª‚àªª: 500â€“600 FT àª®àª¾àªŸà«‡ 7.5 HP, 600â€“750 FT àª®àª¾àªŸà«‡ 10 HP KSB, àª…àª¨à«‡ 800â€“900 FT àªŠàª‚àª¡àª¾ àª¬à«‹àª°àªµà«‡àª² àª®àª¾àªŸà«‡ 15 HP 20-Stage KSB Submersible Pump àª…àª¨à«‡ 2" Heavy Column Pipe àª¯à«‹àª—à«àª¯ àª°àª¹à«‡ àª›à«‡.';
  }
  if (q.includes('rate') || q.includes('price') || q.includes('cost') || q.includes('bhav') || q.includes('àª­àª¾àªµ')) {
    return 'àª¬à«‹àª°àªµà«‡àª²àª¨àª¾ àªªà«àª°àª¤àª¿-àª«à«‚àªŸ àª­àª¾àªµ àª¤àª®àª¾àª°àª¾ àªµàª¿àª¸à«àª¤àª¾àª° (GIDC / àª¸à«‹àª¸àª¾àª¯àªŸà«€ / àª–à«‡àª¤à«€), àªœàª®à«€àª¨àª¨àª¾ àª¸à«àª¤àª° àª…àª¨à«‡ àªªàª¾àª‡àªªàª¨àª¾ àªªà«àª°àª•àª¾àª° àª®à«àªœàª¬ àª¨àª•à«àª•à«€ àª¥àª¾àª¯ àª›à«‡. àª¤àª®àª¾àª°à«‹ àª®à«‹àª¬àª¾àªˆàª² àª¨àª‚àª¬àª° àª…àª¨à«‡ àª¸àª¾àª‡àªŸàª¨à«àª‚ àª²à«‹àª•à«‡àª¶àª¨ àª¨à«€àªšà«‡ àª®à«‹àª•àª²à«‹ àªàªŸàª²à«‡ àª…àª®àª¾àª°àª¾ àªàª¨à«àªœàª¿àª¨àª¿àª¯àª° àªšà«‹àª•à«àª•àª¸ àª­àª¾àªµ (Quotation) àª®à«‹àª•àª²à«€ àª†àªªàª¶à«‡.';
  }
  if (q.includes('flushing') || q.includes('clean') || q.includes('repair') || q.includes('pani') || q.includes('àªªàª¾àª£à«€')) {
    return 'àªœà«‚àª¨àª¾ àª¬à«‹àª°àªµà«‡àª²àª®àª¾àª‚ àª°à«‡àª¤à«€ àª­àª°àª¾àªˆ àª—àªˆ àª¹à«‹àª¯ àª•à«‡ àªªàª¾àª£à«€ àª“àª›à«àª‚ àª¥àªˆ àª—àª¯à«àª‚ àª¹à«‹àª¯ àª¤à«‹ High-Pressure Air Compressor Flushing àª…àª¨à«‡ 3" Topline àª¦à«àªµàª¾àª°àª¾ àª¬à«‹àª°àªµà«‡àª²àª¨à«€ àª¸àª«àª¾àªˆ àª•àª°à«€àª¨à«‡ àªªàª¾àª£à«€àª¨à«‹ àªªà«àª°àªµàª¾àª¹ àª«àª°à«€àª¥à«€ àªµàª§àª¾àª°à«€ àª¶àª•àª¾àª¯ àª›à«‡.';
  }
  return 'àª¨àª®àª¸à«àª¤à«‡! DRILLTRACK Engineering Desk àªªàª° àª¤àª®àª¾àª°à«àª‚ àª¸à«àªµàª¾àª—àª¤ àª›à«‡. àª…àª®à«‡ àª…àª®àª¦àª¾àªµàª¾àª¦ àª…àª¨à«‡ àª¸àª®àª—à«àª° àª—à«àªœàª°àª¾àª¤àª®àª¾àª‚ 1,500 àª«à«‚àªŸ àª¸à«àª§à«€ DTH àª…àª¨à«‡ Rotary àª°àª¿àª— àª¦à«àªµàª¾àª°àª¾ ISI Class-20 àª¤àª¥àª¾ Jindal MS Casing àª¸àª¾àª¥à«‡ àª¬à«‹àª°àªµà«‡àª² àª¡à«àª°àª¿àª²àª¿àª‚àª— àª•àª°à«€àª àª›à«€àª. àª¤àª®àª¾àª°à«€ àª¸àª¾àª‡àªŸàª¨à«àª‚ àª²à«‹àª•à«‡àª¶àª¨ àª…àª¨à«‡ àªœàª°à«‚àª°àª¿àª¯àª¾àª¤ àª¨à«€àªšà«‡ àª®à«‹àª•àª²à«‹ àªàªŸàª²à«‡ àª…àª®àª¾àª°à«€ àªŸà«€àª® àª¤àª°àª¤ àª¸àª‚àªªàª°à«àª• àª•àª°àª¶à«‡.';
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
  const [selectedZone, setSelectedZone] = useState('GIDC');
  const [leadSentBanner, setLeadSentBanner] = useState(false);

  const [aiInput, setAiInput] = useState('');
  const [aiClientPhone, setAiClientPhone] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      sender: 'ai',
      text: 'àª¨àª®àª¸à«àª¤à«‡! àª¹à«àª‚ DRILLTRACK AI Borewell Engineer àª›à«àª‚. àª¤àª®àª¾àª°àª¾ àªµàª¿àª¸à«àª¤àª¾àª° àª®à«àªœàª¬ àª•à«‡àªŸàª²àª¾ àª«à«‚àªŸ àª¬à«‹àª° àª•àª°àªµà«‹, àª•àªˆ àªªàª¾àª‡àªª (Jindal MS / Cement Fiber / UPVC) àªµàª¾àªªàª°àªµà«€, àª•à«‡ àª•à«‡àªŸàª²àª¾ HP àª¨à«‹ KSB àªªàª‚àªª àª®à«‚àª•àªµà«‹ â€” àª•à«‹àªˆ àªªàª£ àª¸àªµàª¾àª² àª—à«àªœàª°àª¾àª¤à«€ àª…àª¥àªµàª¾ English àª®àª¾àª‚ àªªà«‚àª›à«‹!',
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
  const glassCard = isDark
    ? 'bg-[#11151E]/90 backdrop-blur-xl border border-white/10 shadow-2xl'
    : 'bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-lg';
  const innerInput = isDark
    ? 'bg-[#090C12]/90 border-white/10 text-white focus:border-blue-500'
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
              àª…àª®à«‡ àª¹àª¾àª²àª®àª¾àª‚ àª…àª®àª¾àª°à«€ àª¨àªµà«€ àª¸àª¾àª‡àªŸà«àª¸ àª…àª¨à«‡ àªàª¨à«àªœàª¿àª¨àª¿àª¯àª°àª¿àª‚àª— àª¡à«‡àªŸàª¾ àª…àªªàª¡à«‡àªŸ àª•àª°à«€ àª°àª¹à«àª¯àª¾ àª›à«€àª. àª¥à«‹àª¡à«€ àªœ àªµàª¾àª°àª®àª¾àª‚ àªªà«‹àª°à«àªŸàª² àª«àª°à«€àª¥à«€ àª²àª¾àªˆàªµ àª¥àªˆ àªœàª¶à«‡.
            </p>
          </div>
          <div className={`p-4 rounded-2xl border text-xs space-y-2 ${innerInput}`}>
            <p className="text-zinc-400">àª¨àªµàª¾ àª¬à«‹àª°àªµà«‡àª² àª•à«‡ àª¤àª¾àª¤à«àª•àª¾àª²àª¿àª• àª‡àª¨à«àª•à«àªµàª¾àª¯àª°à«€ àª®àª¾àªŸà«‡ àª¸à«€àª§à«‹ àª¸àª‚àªªàª°à«àª• àª•àª°à«‹:</p>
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
          DRILLTRACK â€¢ Sole Authority: Pratham Patel
        </div>
      </div>
    );
  }

  // Merge new live invoices (excluding duplicates already in REAL_COMPLETED_PORTFOLIO)
  const existingRefs = new Set(REAL_COMPLETED_PORTFOLIO.map((p) => p.refNo));
  const extraLiveProjects = liveDocs
    .filter((d) => d.type === 'Invoice' && !existingRefs.has(d.refNo))
    .map((d) => {
      const comp = companies.find((c) => c.code === d.corp) || companies[0];
      const due = Math.max(0, Number(d.totalAmount || 0) - Number(d.receivedAmount || 0));
      const isCompleted = Number(d.totalAmount || 0) > 0 && due <= 0;

      return {
        id: d.id,
        refNo: d.refNo || '2026-27/NEW',
        corpCode: d.corp || 'NTC',
        corp: comp.name,
        client: d.partyName,
        location: d.location,
        depth: d.footage ? `${d.footage} FT` : 'Active Site',
        spec: d.scope || 'ISI Grade Borewell Drilling & Casing',
        category: d.corp === 'NTC' ? 'Industrial & Commercial' : d.corp === 'STC' ? 'Residential & Society' : 'Field Rig Division',
        isCompleted,
        statusLabel: isCompleted ? 'COMPLETED PROJECT' : (d.stage || 'UNDER PROCESS â€¢ LIVE SITE'),
      };
    });

  const allShowcaseProjects = [...extraLiveProjects, ...REAL_COMPLETED_PORTFOLIO];

  const zoneGuides = {
    GIDC: {
      title: 'Industrial Zones (Odhav, Naroda, Vatva, Changodar)',
      depthRange: '650 â€“ 1,000 FT',
      pipeSpec: '8" x 6.35mm Jindal MS Steel or Class-20 Cement Fiber + Strainer',
      note: 'High continuous discharge required for industrial plants; multi-stage gravel packing & high-pressure air development mandatory.',
    },
    CITY: {
      title: 'Ahmedabad Residential & Commercial (Ghatlodiya, Bodakdev, Satellite)',
      depthRange: '550 â€“ 880 FT',
      pipeSpec: '8" Heavy ISI UPVC or Cement Fiber Class 20 Casing',
      note: 'Corrosion-free long-life casing recommended for 24x7 apartment and commercial water supply.',
    },
    AGRI: {
      title: 'Outstation & Agricultural Belts (Sanand, Bavla, Prantij, Dholka)',
      depthRange: '700 â€“ 1,200 FT',
      pipeSpec: '8" / 10" Heavy Casing + Deep Aquifer Slotted Filter',
      note: 'Designed for 10 HP to 15 HP KSB submersible pumps and heavy duty cycles.',
    },
  };

  const handleAskAi = (e) => {
    e.preventDefault();
    const userMsg = aiInput.trim();
    if (!userMsg) return;
    const reply = generateAiBorewellReply(userMsg);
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
    const msg = `*New Borewell Site Survey & Rate Inquiry â€” DRILLTRACK*%0A*Preferred Division:* ${compName}%0A*Client / Company:* ${inquiry.clientName}%0A*Contact No:* ${inquiry.clientPhone}%0A*Site Location:* ${inquiry.clientSite}%0A*Project Category:* ${inquiry.projectType}%0A*Pipe Preference:* ${inquiry.pipeType}%0A*Site Notes:* ${inquiry.notes || 'Please share exact per-feet rate for this area.'}`;
    window.open(`https://wa.me/918141618229?text=${msg}`, '_blank');
  };

  const portalNav = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'divisions', label: 'Divisions', icon: Building2 },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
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
              Narnarayan â€¢ Sahjanand â€¢ Gopinath Group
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
            {isDark ? <Sun className="w-4 h-4 text-blue-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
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
                  <div className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${isDark ? 'bg-blue-500/10 border-blue-500/30 text-blue-300' : 'bg-zinc-900 text-white border-zinc-800'}`}>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gujarat&apos;s Industrial &amp; Commercial Borewell Infrastructure</span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.1]">
                    Precision Deep-Aquifer Drilling &amp; Tubewell Engineering
                  </h1>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-2xl">
                    àª‡àª¨à«àª¡àª¸à«àªŸà«àª°à«€àª¯àª² GIDC àªªà«àª²àª¾àª¨à«àªŸà«àª¸, àª•à«‹àª®àª°à«àª¶àª¿àª¯àª² àªªà«àª°à«‹àªœà«‡àª•à«àªŸà«àª¸ àª…àª¨à«‡ àª°àª¹à«‡àª£àª¾àª‚àª• àª¸à«‹àª¸àª¾àª¯àªŸà«€àª“ àª®àª¾àªŸà«‡ àª¹àª¾àªˆ-àªªà«àª°à«‡àª¶àª° DTH àª…àª¨à«‡ Rotary àª°àª¿àª— àª®àª¶à«€àª¨àª°à«€ àª¦à«àªµàª¾àª°àª¾ àª¸àª‚àªªà«‚àª°à«àª£ ISI/ISO àª§à«‹àª°àª£à«‹ àª®à«àªœàª¬ àªŸà«àª¯à«àª¬àªµà«‡àª² àª¡à«àª°àª¿àª²àª¿àª‚àª—, àª•à«‡àª¸àª¿àª‚àª— àª…àª¨à«‡ àª•à«‹àª®à«àªªà«àª°à«‡àª¸àª° àª«à«àª²àª¶àª¿àª‚àª— àª¸à«‹àª²à«àª¯à«àª¶àª¨à«àª¸.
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
                      <Bot className="w-4 h-4 text-blue-500" />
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
                    <p className="font-mono-num text-xl font-extrabold mt-1">Jindal MS / ISI Class 20</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">Cement Fiber, UPVC &amp; Steel</p>
                  </div>
                </div>
              </div>
            </section>

            {/* AREA-WISE CASING & AQUIFER GUIDE */}
            <section className={`rounded-3xl p-6 sm:p-8 space-y-5 ${glassCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5">
                  <Layers className="w-5 h-5 text-blue-500" />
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
                  <p className="font-mono-num font-extrabold text-base text-blue-500 mt-1">{zoneGuides[selectedZone].depthRange}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">RECOMMENDED CASING</span>
                  <p className="font-bold mt-1">{zoneGuides[selectedZone].pipeSpec}</p>
                  <p className="text-[11px] text-zinc-400 mt-1">{zoneGuides[selectedZone].note}</p>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button onClick={() => navigateTo('divisions')} className={`text-left rounded-3xl p-6 space-y-2 transition hover:-translate-y-1 ${glassCard}`}>
                <span className="text-[10px] font-mono-num font-bold text-blue-500 uppercase">01 â€¢ GROUP ENTITIES</span>
                <h3 className="font-display font-bold text-lg">3 Specialized Divisions</h3>
                <p className="text-xs text-zinc-400">Narnarayan (GST), Sahjanand &amp; Gopinath Tubewell Company &rarr;</p>
              </button>

              <button onClick={() => navigateTo('projects')} className={`text-left rounded-3xl p-6 space-y-2 transition hover:-translate-y-1 ${glassCard}`}>
                <span className="text-[10px] font-mono-num font-bold text-emerald-500 uppercase">02 â€¢ EXECUTED WORK</span>
                <h3 className="font-display font-bold text-lg">{allShowcaseProjects.length} Completed Sites</h3>
                <p className="text-xs text-zinc-400">View completed GIDC, Bodakdev, Satellite &amp; Ghatlodiya projects &rarr;</p>
              </button>

              <button onClick={() => navigateTo('ai')} className={`text-left rounded-3xl p-6 space-y-2 transition hover:-translate-y-1 ${glassCard}`}>
                <span className="text-[10px] font-mono-num font-bold text-sky-500 uppercase">03 â€¢ AI ASSISTANT</span>
                <h3 className="font-display font-bold text-lg">AI Borewell Consultation</h3>
                <p className="text-xs text-zinc-400">Ask depth, pipe &amp; KSB pump questions in Gujarati/English &rarr;</p>
              </button>
            </div>
          </div>
        )}

        {/* PAGE 2: GROUP DIVISIONS */}
        {activePage === 'divisions' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono-num font-bold text-blue-500 uppercase">CORPORATE STRUCTURE</span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  Our Group Companies (àª…àª®àª¾àª°à«€ àª•àª‚àªªàª¨à«€àª“)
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
                      <span className="font-mono-num text-xs font-extrabold text-blue-500">{comp.code}</span>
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

        {/* PAGE 3: COMPLETED & LIVE PROJECTS */}
        {activePage === 'projects' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono-num font-bold text-emerald-500 uppercase">FIELD EXECUTION PORTFOLIO</span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  Executed &amp; Live Projects (àªªà«‚àª°à«àª£ àª¥àª¯à«‡àª²àª¾ àª…àª¨à«‡ àªšàª¾àª²à« àª•àª¾àª®)
                </h1>
              </div>
              <span className={`text-xs font-mono-num font-bold px-3.5 py-1.5 rounded-full border ${innerInput}`}>
                {allShowcaseProjects.length} Projects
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
                      <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-blue-500/15 text-blue-500 border border-blue-500/30 flex items-center gap-1.5">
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
                    Executed By: <strong className={isDark ? 'text-zinc-200' : 'text-zinc-800'}>{proj.corp}</strong>
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE 4: AI BOREWELL ENGINEER ASSISTANT */}
        {activePage === 'ai' && (
          <section className={`rounded-3xl p-6 sm:p-8 space-y-5 max-w-4xl mx-auto ${glassCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-500/20 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-blue-500/15 border border-blue-500/35 flex items-center justify-center text-blue-500">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="font-display text-xl sm:text-2xl font-bold">
                    DRILLTRACK AI Borewell Engineer
                  </h1>
                  <p className="text-xs text-zinc-400">
                    àª¤àª®àª¾àª°àª¾ àª¸àªµàª¾àª²à«‹ àªªà«‚àª›à«‹ â€” àªœàªµàª¾àª¬ àª¤àª°àª¤ àª®àª³àª¶à«‡ àª…àª¨à«‡ àª¤àª®àª¾àª°à«€ àª•à«àªµà«‡àª°à«€ àª…àª®àª¾àª°à«€ àªàª¨à«àªœàª¿àª¨àª¿àª¯àª°àª¿àª‚àª— àªŸà«€àª® àª¸à«àª§à«€ àªªàª£ àªªàª¹à«‹àª‚àªšàª¶à«‡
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
                'Odhav GIDC àª®àª¾àªŸà«‡ àª•à«‡àªŸàª²àª¾ àª«à«‚àªŸ àª¬à«‹àª° àª•àª°àªµà«‹?',
                'Jindal MS vs Cement Fiber àªªàª¾àª‡àªªàª®àª¾àª‚ àª¶à«àª‚ àª¸àª¾àª°à«àª‚?',
                '880 àª«à«‚àªŸ àª¬à«‹àª°àª®àª¾àª‚ àª•à«‡àªŸàª²àª¾ HP àª¨à«‹ KSB àªªàª‚àªª àªšàª¾àª²à«‡?',
                'àªœà«‚àª¨àª¾ àª¬à«‹àª°àªµà«‡àª²àª¨à«àª‚ Compressor Flushing àª•àª°àªµà«àª‚ àª›à«‡',
              ].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setAiInput(sample)}
                  className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition hover:border-blue-500 ${innerInput}`}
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
                      : 'bg-blue-500 text-zinc-950 font-bold ml-auto'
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
                placeholder="àª¤àª®àª¾àª°à«‹ àª¸àªµàª¾àª² àª…àª¹à«€àª‚ àª²àª–à«‹ (àª—à«àªœàª°àª¾àª¤à«€ àª…àª¥àªµàª¾ English)..."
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

        {/* PAGE 5: SITE SURVEY & QUOTATION FORM */}
        {activePage === 'quote' && (
          <section className={`rounded-3xl p-6 sm:p-10 space-y-6 ${glassCard}`}>
            <div className={`border-b pb-4 flex flex-wrap items-center justify-between gap-2 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              <div>
                <span className="text-[10px] font-mono-num font-bold uppercase tracking-widest text-blue-500">
                  DIRECT ENGINEERING DESK
                </span>
                <h1 className="font-display text-2xl font-bold mt-1">
                  àª¤àª®àª¾àª°à«€ àª¸àª¾àª‡àªŸ àª®à«àªœàª¬ àªšà«‹àª•à«àª•àª¸ àª­àª¾àªµ (Quotation) àª®à«‡àª³àªµà«‹
                </h1>
                <p className="text-xs text-zinc-400 mt-0.5">
                  àª¦àª°à«‡àª• àªµàª¿àª¸à«àª¤àª¾àª° (GIDC / àª¸à«‹àª¸àª¾àª¯àªŸà«€ / àª–à«‡àª¤à«€) àª…àª¨à«‡ àªœàª®à«€àª¨àª¨àª¾ àª¸à«àª¤àª° àª®à«àªœàª¬ àª¡à«àª°àª¿àª²àª¿àª‚àª— àª¤àª¥àª¾ àªªàª¾àª‡àªªàª¨àª¾ àª­àª¾àªµ àª…àª²àª— àª¹à«‹àª¯ àª›à«‡ â€” àª¤àª®àª¾àª°à«€ àª¸àª¾àª‡àªŸàª¨à«€ àªµàª¿àª—àª¤ àª®à«‹àª•àª²à«‹ àªàªŸàª²à«‡ àª…àª®àª¾àª°à«€ àªŸà«€àª® àªšà«‹àª•à«àª•àª¸ àª•à«àªµà«‹àªŸà«‡àª¶àª¨ àª†àªªàª¶à«‡.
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
                <span>àª¤àª®àª¾àª°à«€ àª‡àª¨à«àª•à«àªµàª¾àª¯àª°à«€ DrillTrack Engineering Desk àªªàª° àª¸à«‡àªµ àª¥àªˆ àª—àªˆ àª›à«‡!</span>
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
                  placeholder="e.g. Odhav GIDC / Changodar / Bodakdev / Bopal"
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
                  <option value="Submersible Pump & Flushing">Submersible Pump Set &amp; Flushing</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-zinc-400 block mb-1.5">Pipe Preference</label>
                <select
                  value={inquiry.pipeType}
                  onChange={(e) => setInquiry({ ...inquiry, pipeType: e.target.value })}
                  className={`w-full p-3.5 border rounded-2xl font-semibold focus:outline-none ${innerInput}`}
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
                  placeholder="e.g. Required depth around 800 ft, 15 HP KSB pump set..."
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
          <span>â€¢</span>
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

