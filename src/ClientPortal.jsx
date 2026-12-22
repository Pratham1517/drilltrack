const DT_AI_QUICK_PROMPTS = [
  'Odhav GIDC 800 ft borewell casing & flushing estimate',
  'Ghatlodia area water depth & submersible HP guide',
  '8 inch MS pipe drilling labor & tanker calculation',
];
function dtCopyText(txt) {
  try { navigator.clipboard?.writeText(txt); } catch {}
}
const DT_DAILY_LIMIT = 25;
function dtReadDailyUsage() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const raw = JSON.parse(localStorage.getItem('dt_ai_daily_usage') || '{}');
    return raw.date === today ? Number(raw.count || 0) : 0;
  } catch {
    return 0;
  }
}
function dtBumpDailyUsage() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const next = dtReadDailyUsage() + 1;
    localStorage.setItem('dt_ai_daily_usage', JSON.stringify({ date: today, count: next }));
    return next;
  } catch {
    return 0;
  }
}
import React, { useState } from 'react';
import {
  Lock, CheckCircle2, Send, Sun, Moon,
  PhoneCall, Droplets, Gauge, Wrench,
  ShieldCheck, ArrowUpRight, Layers, X, Loader2,
  Home, Cpu, FolderKanban, FileQuestion, Bot
} from 'lucide-react';
import { BrandLogo } from './LoginGate';

const EXECUTED_PORTFOLIO_PLANS = [
  {
    id: 'dt-01',
    client: 'ODHAV ESTATE INFRASTRUCTURE DEVELOPMENT LTD',
    location: 'Odhav GIDC, Ahmedabad',
    depth: '1,010 FT',
    spec: '8" MS Heavy Casing + Rotary Drilling, Logging, Tanker & Air Compressor Dev.',
    category: 'INDUSTRIAL GIDC',
    details: 'Complete 1,010 FT deep industrial borewell execution with electrical logging, 8" heavy MS steel pipe casing, pea gravel packing, 65 water tankers, and high-pressure air compressor development.',
  },
  {
    id: 'dt-02',
    client: 'SANTORINI WHITE (OGNAJ)',
    location: 'Ognaj, Ahmedabad',
    depth: '890 FT',
    spec: '8" MS New Tubewell Drilling & Heavy Rig Execution',
    category: 'RESIDENTIAL TOWNSHIP',
    details: '890 FT deep new tubewell drilling with 8" MS heavy casing installation for Santorini White residential scheme at Ognaj, Ahmedabad.',
  },
  {
    id: 'dt-03',
    client: 'SIDDHI LAND SPACE LLP (OGNAJ)',
    location: 'Ognaj, Ahmedabad',
    depth: '880 FT',
    spec: '8" MS New Tubewell Drilling & Deep Aquifer Setup',
    category: 'COMMERCIAL & RESIDENTIAL',
    details: '880 FT deep borewell execution with 8" MS pipe assembly for Siddhi Land Space LLP project site at Ognaj, Ahmedabad.',
  },
  {
    id: 'dt-04',
    client: 'UNITED VENTURES, SOUTH BOPAL',
    location: 'South Bopal, Ahmedabad',
    depth: '910 FT',
    spec: '910 FT Deep Drilling, Kapchi/Clay Packing & Break Washing',
    category: 'RESIDENTIAL SCHEME',
    details: '910 FT deep 18" borehole drilling with 8" pipe lowering, kapchi & clay ball packing, and break washing at South Bopal, Ahmedabad.',
  },
  {
    id: 'dt-05',
    client: 'EXCEL LIFE SPACE REDEVELOPMENT LLP',
    location: 'Shapath 1, S.G. Highway, Bodakdev, Ahmedabad',
    depth: '200 FT',
    spec: '8" Cement Fiber ISI Class-20 Casing + Compressor Cleaning & Gravel Packing',
    category: 'COMMERCIAL HIGH-RISE',
    details: '8" Cement Fiber ISI Class-20 pipe with galvanized heavy clamp, sankus upper plate, 3" topline with ghodi, gravel/clay packing, and compressor cleaning.',
  },
  {
    id: 'dt-06',
    client: 'SIDDHI LAND SPACE - SANTORINI WHITE',
    location: 'Opp. Star Bazar, Satellite, Ahmedabad',
    depth: '880 FT',
    spec: '8" x 6.35mm Heavy JINDAL MS Steel Casing + Strainer & Clamp Assembly',
    category: 'PREMIUM SCHEME',
    details: '44 Nos (880 FT) of 8" x 6.35mm Jindal MS Steel Pipe installation with precision strainer, chapala, clamp, shanku, and tavo assembly.',
  },
  {
    id: 'dt-07',
    client: 'SIDDHSHILA CO.OP.HO.SOCIETY (JODHPUR)',
    location: 'Jodhpur, Ahmedabad',
    depth: '810 FT',
    spec: '8" MS New Tubewell Drilling & Heavy Rig Execution',
    category: 'RESIDENTIAL SOCIETY',
    details: '810 FT deep new tubewell drilling with 8" MS heavy casing for Siddhshila Co-Op Housing Society at Jodhpur, Ahmedabad.',
  },
  {
    id: 'dt-08',
    client: 'SIDDHI LAND SPACE LLP - SANTORINI SKY',
    location: 'Jodhpur Char Rasta, Satellite, Ahmedabad',
    depth: '15 HP KSB',
    spec: '15 HP 20-Stage KSB Submersible Pump + 2" Heavy Column Pipe & 400m Cable',
    category: 'PUMPING & ELECTRO-MECH',
    details: '15 HP 20-Stage KSB submersible pump set, 60 Nos of 2" heavy column pipe, 400m 4mm submersible cable, MUG-20 panel, and complete lowering.',
  },
  {
    id: 'dt-09',
    client: 'SHREE SIDDHESHWARI BUILDCON',
    location: 'Saundarya Nihar - 2, Ghatlodiya, Ahmedabad',
    depth: '880 FT x 2',
    spec: '2 Nos. 880 FT Complete New Borewells with Material & Heavy Casing',
    category: 'RESIDENTIAL TOWNSHIP',
    details: 'Turnkey drilling and complete material execution for 2 separate 880 FT borewells at Saundarya Nihar - 2, Ghatlodiya.',
  },
];

const CORE_SERVICES = [
  {
    code: '01',
    title: 'Heavy Rotary & DTH Drilling',
    spec: 'Depth Capacity: Up to 1,500 FT (6" to 18" Borehole)',
    desc: 'High-speed hydraulic rotary rigs for alluvial sand strata and high-pressure DTH rigs for hard rock formations across Gujarat.',
  },
  {
    code: '02',
    title: 'Certified Casing & Filter Assembly',
    spec: 'Jindal MS Steel • ISI Class-20 Cement Fiber • Heavy UPVC',
    desc: 'Precision V-wire slotted strainers, heavy galvanized clamps, bail plugs, and washed pea-gravel aquifer packing for sand-free yield.',
  },
  {
    code: '03',
    title: 'High-Pressure Air Compressor Flushing',
    spec: '1200/300 CFM Compressor & 3" Topline Development',
    desc: 'Complete borewell cleaning, silt removal, and water-yield restoration for both newly drilled and older low-discharge borewells.',
  },
  {
    code: '04',
    title: 'Submersible Pumping & Electro-Mech',
    spec: '7.5 HP to 20 HP KSB Pump Sets & Column Assemblies',
    desc: 'End-to-end submersible pump selection, 2" heavy column pipes, submersible cabling, control panels, and motor overhauling.',
  },
];

function generateIntelligentAnswer(rawQuestion) {
  const q = rawQuestion.toLowerCase();
  const isEnglishOnly =
    !/[\u0A80-\u0AFF]/.test(rawQuestion) &&
    !/(ketla|su|che|mate|karvo|pani|bhav|kayo|kai|kem|chale|nathi|apdo|tamaro|kya|kevi|kone|khabar|saru|motu|nanu|kam|bore|bor)/i.test(rawQuestion);
  const blocks = [];
  if (/(ognaj|sg highway|bodakdev|bopal|science city|thaltej|ghatlodia|ghatlodiya|satellite|naranpura|chandkheda|gota|vaishnodevi|shela|shilaj)/i.test(q)) {
    blocks.push(
      isEnglishOnly
        ? '• West Ahmedabad / Ognaj / SG Highway / Bopal Belt: Aquifers here typically yield steady water between 850–920 FT. DRILLTRACK has executed multiple 880–910 FT bores in Ognaj, South Bopal & Satellite using 8" x 6.35mm Heavy Jindal MS casing.'
        : '• વિસ્તાર મુજબ માહિતી (Ognaj / SG Highway / Bodakdev / Ghatlodiya / Satellite): આ પટ્ટામાં સામાન્ય રીતે 850 થી 920 ફૂટ સુધી સારા પાણીના સ્તર મળે છે. DRILLTRACK દ્વારા Ognaj, South Bopal અને Satellite માં 880–910 ફૂટના બોર 8" x 6.35mm Heavy Jindal MS પાઇપ સાથે સફળતાપૂર્વક કરવામાં આવ્યા છે.'
    );
  } else if (/(odhav|naroda|vatva|changodar|sanand|gidc|factory|industrial|kathwada|bavla|kadi|kalol|mehsana|prantij|sabarkantha)/i.test(q)) {
    blocks.push(
      isEnglishOnly
        ? '• Industrial GIDC / Outstation Belt: Continuous 24x7 industrial discharge typically requires 750–1,050 FT depth with 8" or 10" Heavy MS Steel / Class-20 Cement Fiber pipe and gravel packing.'
        : '• ઇન્ડસ્ટ્રીયલ GIDC / Sanand / Bavla ઝોન: ફેક્ટરીમાં 24x7 સતત પાણી માટે 750 થી 1,050 ફૂટ ઊંડાઈ અને 8" અથવા 10" Heavy MS Steel / Class-20 Cement Fiber પાઇપ સાથે Gravel Packing સૌથી શ્રેષ્ઠ રહે છે.'
    );
  }
  const feetMatch = q.match(/(\d{3,4})\s*(ft|feet|foot|ફૂટ|fut)/i);
  if (feetMatch) {
    const ft = Number(feetMatch[1]);
    const hp = ft >= 850 ? '15 HP (18 to 20 Stage)' : ft >= 650 ? '10 HP (14 Stage)' : '7.5 HP (10 Stage)';
    const lowerFt = Math.round(ft * 0.72);
    blocks.push(
      isEnglishOnly
        ? `• Engineering Spec for ${ft} FT: Recommended pump lowering depth is ~${lowerFt} FT with a ${hp} KSB submersible pump set and 2" heavy column pipe.`
        : `• ${ft} ફૂટ ઊંડાઈ માટે ગણતરી: પંપ ઉતારવાની ઊંડાઈ અંદાજે ${lowerFt} ફૂટ રાખવી જોઈએ અને તેની સાથે ${hp} KSB સબમર્સિબલ પંપ તથા 2" હેવી કોલમ પાઇપ યોગ્ય રહેશે.`
    );
  } else if (/(depth|feet|foot|fut|ફૂટ|ઊંડાઈ|કેટલા|કેટલું|પાણી)/i.test(q)) {
    blocks.push(
      isEnglishOnly
        ? '• Depth & Water Level: Residential schemes generally drill 600–890 FT, while industrial GIDC plants go 750–1,100 FT depending on local strata.'
        : '• ઊંડાઈ અને પાણીના સ્તર: રહેણાંક સોસાયટી માટે સામાન્ય રીતે 600 થી 890 ફૂટ અને ઇન્ડસ્ટ્રીયલ GIDC માટે 750 થી 1,100 ફૂટ સુધી ડ્રિલિંગ કરવામાં આવે છે.'
    );
  }
  if (/(pipe|casing|upvc|pvc|cement|fiber|ms|jindal|steel|strainer|પાઇપ|કેસિંગ|લોખંડ|સિમેન્ટ)/i.test(q)) {
    blocks.push(
      isEnglishOnly
        ? '• Casing Pipe Guide:\n  1) 8" x 6.35mm Jindal MS Steel Pipe: Best structural strength for 850+ FT deep bores.\n  2) 8" Cement Fiber ISI Class-20 & Heavy UPVC: 100% rust-free and economical for 500–750 FT.'
        : '• પાઇપ પસંદગી:\n  1) 8" x 6.35mm Jindal MS Steel પાઇપ: 850+ ફૂટ ઊંડા બોર અને હેવી જમીન પ્રેશર માટે સૌથી મજબૂત છે.\n  2) 8" Cement Fiber ISI Class-20 અથવા Heavy UPVC: 500–750 ફૂટ માટે કાટ-મુક્ત અને કિફાયતી રહે છે.'
    );
  }
  if (/(pump|motor|ksb|hp|stage|cable|column|rewinding|repair|પંપ|મોટર|કેબલ|રિપેર)/i.test(q)) {
    blocks.push(
      isEnglishOnly
        ? '• Submersible Pump & Motor Services: DRILLTRACK supplies & installs KSB Submersible Pumps (7.5 HP to 20 HP), 2" Heavy Column Pipes, 4mm/6mm submersible cables, plus complete motor rewinding & bush-bearing overhauls.'
        : '• પંપ અને મોટર સેટઅપ: DRILLTRACK દ્વારા KSB સબમર્સિબલ પંપ (7.5 HP થી 20 HP), 2" હેવી કોલમ પાઇપ, 4mm/6mm કેબલ, તથા મોટર રિવાઇન્ડિંગ અને બુશ-બેરિંગ રિપેરિંગનું સંપૂર્ણ કામ કરવામાં આવે છે.'
    );
  }
  if (/(rotary|dth|rig|flushing|compressor|clean|sand|reti|mud|gravel|kapchi|રિગ|સફાઈ|રેતી|કપચી)/i.test(q)) {
    blocks.push(
      isEnglishOnly
        ? '• Drilling & Bore Cleaning: Heavy Rotary rigs for alluvial soil and DTH rigs for hard rock, followed by Pea Gravel packing, Mud Lifting tankers, and 1200/300 CFM Air Compressor flushing for clean sand-free water.'
        : '• ડ્રિલિંગ અને બોર સફાઈ: માટીવાળી જમીનમાં Heavy Rotary રિગ અને પથ્થરવાળા વિસ્તારમાં DTH રિગ વપરાય છે. ત્યારબાદ કપચી પેકિંગ, મડ લિફ્ટિંગ ટેન્કર અને Air Compressor Flushing દ્વારા ચોખ્ખું પાણી તૈયાર કરી આપવામાં આવે છે.'
    );
  }
  if (/(rate|price|cost|quote|quotation|gst|bill|time|days|bhav|kharch|ketlo|company|office|address|ભાવ|ખર્ચ|બિલ|દિવસ|ઓફિસ|કંપની)/i.test(q)) {
    blocks.push(
      isEnglishOnly
        ? '• Rates, Timeline & Billing: Per-feet rates depend on site location and pipe grade. Standard execution takes 2–4 days. Both GST and Non-GST billing options are available through DRILLTRACK.'
        : '• ભાવ, સમય અને બિલિંગ: પ્રતિ-ફૂટ ભાવ તમારા લોકેશન અને પાઇપની પસંદગી પર આધાર રાખે છે, અને કામ 2 થી 4 દિવસમાં પૂર્ણ થાય છે. DRILLTRACK પર GST અને Non-GST બંને બિલિંગ સુવિધા ઉપલબ્ધ છે.'
    );
  }
  if (blocks.length === 0) {
    blocks.push(
      isEnglishOnly
        ? '• DRILLTRACK Engineering Support: We execute turnkey borewell projects up to 1,500 FT across Gujarat — including Rotary/DTH drilling, Jindal MS / Cement Fiber / UPVC casing, gravel packing, air compressor flushing, and KSB pump installation.'
        : '• DRILLTRACK એન્જિનિયરિંગ સપોર્ટ: અમે સમગ્ર ગુજરાતમાં 1,500 ફૂટ સુધી Rotary અને DTH રિગ દ્વારા બોરવેલ ડ્રિલિંગ, Jindal MS / Cement Fiber / UPVC પાઇપ ઉતારવાનું, કપચી પેકિંગ, કોમ્પ્રેસર ફ્લશિંગ અને KSB પંપ ઇન્સ્ટોલેશનનું સંપૂર્ણ કામ કરીએ છીએ.'
    );
  }
  const footerNote = isEnglishOnly
    ? 'Share your site location & mobile number above or call +91 81416 18229 (Office: 18, Gopal Baug Society, Ghatlodia, Ahmedabad) for an exact rate quote.'
    : 'તમારી સાઇટનું લોકેશન અને મોબાઈલ નંબર ઉપર નાખો અથવા +91 81416 18229 પર કોલ કરો (ઓફિસ: 18, ગોપાલ બાગ સોસાયટી, ઘાટલોડિયા, અમદાવાદ) એટલે અમારા એન્જિનિયર ચોક્કસ ભાવ મોકલી આપશે.';
  return `${blocks.join('\n\n')}\n\n${footerNote}`;
}

function dtRemainingDailyUsage() {
  return Math.max(0, DT_DAILY_LIMIT - dtReadDailyUsage());
}
function dtReadLeadsLocal() {
  try {
    return JSON.parse(localStorage.getItem('dt_leads_v1') || '[]');
  } catch {
    return [];
  }
}
function dtClearLeadsLocal() {
  try {
    localStorage.removeItem('dt_leads_v1');
  } catch {}
}
function dtSaveLeadLocal(lead) {
  try {
    const list = JSON.parse(localStorage.getItem('dt_leads_v1') || '[]');
    list.unshift({ ...lead, savedAt: new Date().toISOString() });
    localStorage.setItem('dt_leads_v1', JSON.stringify(list.slice(0, 200)));
  } catch {}
}
function dtExportLeadsCsv() {
  try {
    const list = JSON.parse(localStorage.getItem('dt_leads_v1') || '[]');
    const headers = ['savedAt','clientName','clientPhone','clientSite','projectType','pipeType','billingType','notes'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [headers.join(','), ...list.map((r) => headers.map((h) => esc(r[h])).join(','))];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `drilltrack-leads-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  } catch {}
}
function dtCalcEstimate(est) {
  const feet = Number(est?.feet || 0);
  const footRate = Number(est?.footRate || 0);
  const tankers = Number(est?.tankers || 0);
  const tankerRate = Number(est?.tankerRate || 600);
  const compHrs = Number(est?.compHrs || 0);
  const compRate = Number(est?.compRate || 0);
  const subtotal = Math.round(feet * footRate + tankers * tankerRate + compHrs * compRate);
  const gst = Math.round(subtotal * 0.18);
  return { subtotal, gst, total: subtotal + gst };
}
function dtUpdateLeadStatus(savedAt, status) {
  try {
    const list = dtReadLeadsLocal().map((r) => (r.savedAt === savedAt ? { ...r, status } : r));
    localStorage.setItem('dt_leads_v1', JSON.stringify(list));
  } catch {}
}
function dtBuildQuoteWaText(inquiry, firmName, est) {
  const calc = dtCalcEstimate(est);
  const lines = [
    `*Quotation — ${firmName}*`,
    `Client: ${inquiry.clientName || '-'}`,
    `Phone: ${inquiry.clientPhone || '-'}`,
    `Site: ${inquiry.clientSite || '-'}`,
    `Subtotal: Rs. ${calc.subtotal.toLocaleString('en-IN')}`,
    `GST (18%): Rs. ${calc.gst.toLocaleString('en-IN')}`,
    `Total: Rs. ${calc.total.toLocaleString('en-IN')}`,
  ];
  return encodeURIComponent(lines.join('\n'));
}
function dtEscapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function dtPrintQuotation(inquiry, firmName = 'Sahjanand Tubewell Company') {
  const w = window.open('', '_blank', 'width=860,height=900');
  if (!w) return;
  const dateStr = new Date().toLocaleDateString('en-IN');
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Quotation - ${firmName}</title>
    <style>
      body{font-family:Arial,sans-serif;margin:32px;color:#111}
      .hdr{display:flex;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:12px}
      h1{margin:0;font-size:20px}
      table{width:100%;border-collapse:collapse;margin-top:20px}
      th,td{border:1px solid #ccc;padding:10px;text-align:left;font-size:13px}
      th{background:#f5f5f5}
      .ftr{margin-top:28px;font-size:12px;color:#444;display:flex;justify-content:space-between}
      @media print{.noprint{display:none}}
    </style></head><body>
    <div class="hdr">
      <div><h1>${firmName}</h1><div>Deep-Aquifer Drilling &amp; Tubewell Engineering</div><div>18, Gopal Baug Society, Ghatlodia, Ahmedabad | +91 81416 18229</div></div>
      <div><strong>Date:</strong> ${dateStr}<br><strong>Billing:</strong> ${inquiry.billingType || 'GST / Standard'}</div>
    </div>
    <table>
      <tr><th>Client / Company</th><td>${inquiry.clientName || '-'}</td></tr>
      <tr><th>Mobile Number</th><td>${inquiry.clientPhone || '-'}</td></tr>
      <tr><th>Site Location</th><td>${inquiry.clientSite || '-'}</td></tr>
      <tr><th>Project Category</th><td>${inquiry.projectType || '-'}</td></tr>
      <tr><th>Pipe Preference</th><td>${inquiry.pipeType || '-'}</td></tr>
      <tr><th>Site Notes</th><td>${inquiry.notes || 'Rate subject to site strata & depth survey.'}</td></tr>
    </table>
    <div class="ftr">
      <div>Prepared via DRILLTRACK Portal</div>
      <div>Authorized Signatory (${firmName})</div>
    </div>
    <div class="noprint" style="margin-top:20px"><button onclick="window.print()">Print / Save PDF</button></div>
    </body></html>`;
  w.document.write(html);
  w.document.close();
}
async function askGeminiEngineer(question, phone) {
  try {
    const res = dtBumpDailyUsage(); await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, phone, context: 'DRILLTRACK Ahmedabad Borewell' }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return `AI Error (${res.status}): ${data?.error || 'Gemini request failed'}`;
    }
    return data?.reply || data?.text || 'No response received from Gemini.';
  } catch (err) {
    return `AI Network Error: ${err?.message || 'Unable to reach /api/gemini'}`;
  }
}

export default function ClientPortal({
  isDark,
  toggleTheme,
  onOpenAdminLogin,
  maintenanceMode = false,
  onNewLeadSubmit,
}) {
  const [activePage, setActivePage] = useState('home');
  const [selectedZone, setSelectedZone] = useState('GIDC');
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);
  const [showVisitingCard, setShowVisitingCard] = useState(false);
  const [leadSentBanner, setLeadSentBanner] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiClientPhone, setAiClientPhone] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [dtEst, setDtEst] = useState({ feet: 800, footRate: 1334, tankers: 20, tankerRate: 600, compHrs: 0, compRate: 0 });
  const [dtLeadSearch, setDtLeadSearch] = useState('');
  const [dtFirm, setDtFirm] = useState('Sahjanand Tubewell Company');
  const [aiMessages, setAiMessages] = useState([
    {
      sender: 'ai',
      text: 'નમસ્તે! હું DRILLTRACK AI Borewell Engineer છું. તમે બોરવેલ, વિસ્તાર મુજબ ઊંડાઈ, પાઇપ, પંપ, ફ્લશિંગ કે ભાવને લગતો કોઈ પણ સવાલ ગુજરાતી કે English માં પૂછી શકો છો!',
    },
  ]);
  const [inquiry, setInquiry] = useState({
    billingType: 'GST Tax Invoice',
    projectType: 'Industrial GIDC / Factory',
    pipeType: '8" Cement Fiber ISI Class 20',
    clientName: '',
    clientPhone: '',
    clientSite: '',
    notes: '',
  });

  const pageSurface = isDark ? 'dt-poster-dark text-zinc-100' : 'dt-poster-light text-zinc-900';
  const cardStyle = isDark
    ? 'bg-[#131418] border border-zinc-800 shadow-xl'
    : 'bg-white border border-stone-300/90 shadow-md';
  const subtleBox = isDark
    ? 'bg-[#09090B] border border-zinc-800 text-zinc-100 focus:border-[#C59B27]'
    : 'bg-[#F5F2EC] border border-stone-300/80 text-zinc-900 focus:border-zinc-900';
  const ctaBtn =
    'bg-[#121214] text-[#F5DC8B] hover:bg-zinc-800 border border-[#C59B27]/50 font-bold shadow-sm';

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (maintenanceMode) {
    return (
     <div
  data-dt-shell="client"
  className={isDark ? 'dt-portal-dark dt-poster-dark min-h-screen bg-[#09090B] text-zinc-100' : 'min-h-screen bg-[#09090B] text-zinc-100'}
>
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
          <Wrench className="w-10 h-10 mx-auto text-[#B88E28]" />
          <h1 className="font-display text-2xl font-extrabold">DRILLTRACK Scheduled Update</h1>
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
        <div className="text-center text-[11px] text-zinc-500">DRILLTRACK • Ahmedabad, Gujarat</div>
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
      depthRange: '550 – 910 FT',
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
    if (!userMsg || aiLoading) return;
    setAiMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setAiInput('');
    setAiLoading(true);
    if (onNewLeadSubmit) {
      onNewLeadSubmit({
        id: Date.now(),
        corp: 'NTC',
        clientName: aiClientPhone ? `AI Inquiry (${aiClientPhone})` : 'DRILLTRACK AI Visitor',
        clientPhone: aiClientPhone || 'Not Provided',
        clientSite: 'Asked via DRILLTRACK AI',
        projectType: 'AI Consultation Query',
        pipeType: 'As per AI Discussion',
        notes: `Client Question: "${userMsg}"`,
        status: 'AI QUERY',
        date: new Date().toISOString().split('T')[0],
      });
    }
    askGeminiEngineer(userMsg, aiClientPhone).then((reply) => {
      setAiMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
      setAiLoading(false);
    });
  };

  const sendSiteSurveyWhatsApp = (e) => {
    e.preventDefault();
    const mappedCorp = inquiry.billingType === 'GST Tax Invoice' ? 'NTC' : 'STC';
    if (onNewLeadSubmit) {
      onNewLeadSubmit({
        id: Date.now(),
        corp: mappedCorp,
        clientName: inquiry.clientName,
        clientPhone: inquiry.clientPhone,
        clientSite: inquiry.clientSite,
        projectType: inquiry.projectType,
        pipeType: inquiry.pipeType,
        notes: `${inquiry.billingType} | ${inquiry.notes}`,
        status: 'NEW',
        date: new Date().toISOString().split('T')[0],
      });
    }
    setLeadSentBanner(true);
    const msg = `*New Borewell Site Survey & Rate Inquiry — DRILLTRACK*%0A*Client / Company:* ${inquiry.clientName}%0A*Contact No:* ${inquiry.clientPhone}%0A*Site Location:* ${inquiry.clientSite}%0A*Project Category:* ${inquiry.projectType}%0A*Pipe Preference:* ${inquiry.pipeType}%0A*Billing Preference:* ${inquiry.billingType}%0A*Site Notes:* ${inquiry.notes || 'Please share exact per-feet rate for this area.'}`;
    window.open(`https://wa.me/918141618229?text=${msg}`, '_blank');
  };
<div className="flex flex-wrap gap-3 pt-2">
  <button type="button" onClick={() => dtPrintQuotation(inquiry, 'Sahjanand Tubewell Company')} className={`px-4 py-2.5 rounded-lg text-xs font-semibold ${subtleBox}`}>Print Sahjanand Quote PDF</button>
  <button type="button" onClick={() => dtPrintQuotation(inquiry, 'Narnarayan Tubewell Company')} className={`px-4 py-2.5 rounded-lg text-xs font-semibold ${subtleBox}`}>Print Narnarayan Quote PDF</button>
  <button type="button" onClick={dtExportLeadsCsv} className={`px-4 py-2.5 rounded-lg text-xs font-semibold ${subtleBox}`}>Export Leads CSV</button>  <button type="button" onClick={() => { dtClearLeadsLocal(); alert('Local leads cleared.'); }} className={`px-4 py-2.5 rounded-lg text-xs font-semibold ${subtleBox}`}>Clear Local Leads</button>
<div className={`rounded-xl p-4 space-y-3 ${subtleBox}`}>
  <div className="text-xs font-bold">18% GST Estimate Calculator</div>
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
    <input type="number" value={dtEst.feet} onChange={(e) => setDtEst({ ...dtEst, feet: e.target.value })} placeholder="Depth (ft)" className="p-2 rounded-lg bg-transparent border border-zinc-600/40" />
    <input type="number" value={dtEst.footRate} onChange={(e) => setDtEst({ ...dtEst, footRate: e.target.value })} placeholder="Rate / ft" className="p-2 rounded-lg bg-transparent border border-zinc-600/40" />
    <input type="number" value={dtEst.tankers} onChange={(e) => setDtEst({ ...dtEst, tankers: e.target.value })} placeholder="Tankers" className="p-2 rounded-lg bg-transparent border border-zinc-600/40" />
    <input type="number" value={dtEst.tankerRate} onChange={(e) => setDtEst({ ...dtEst, tankerRate: e.target.value })} placeholder="Tanker Rate" className="p-2 rounded-lg bg-transparent border border-zinc-600/40" />
    <input type="number" value={dtEst.compHrs} onChange={(e) => setDtEst({ ...dtEst, compHrs: e.target.value })} placeholder="Compressor Hrs" className="p-2 rounded-lg bg-transparent border border-zinc-600/40" />
    <input type="number" value={dtEst.compRate} onChange={(e) => setDtEst({ ...dtEst, compRate: e.target.value })} placeholder="Compressor / hr" className="p-2 rounded-lg bg-transparent border border-zinc-600/40" />
  </div>
  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num">
    <span>Subtotal: Rs. {dtCalcEstimate(dtEst).subtotal.toLocaleString('en-IN')} | GST 18%: Rs. {dtCalcEstimate(dtEst).gst.toLocaleString('en-IN')} | Total: Rs. {dtCalcEstimate(dtEst).total.toLocaleString('en-IN')}</span>
    <select value={dtFirm} onChange={(e) => setDtFirm(e.target.value)} className="p-1.5 rounded-lg bg-transparent border border-zinc-600/40">
      <option value="Sahjanand Tubewell Company">Sahjanand Tubewell Company</option>
      <option value="Narnarayan Tubewell Company">Narnarayan Tubewell Company</option>
    </select>
    <a href={`https://wa.me/918141618229?text=${dtBuildQuoteWaText(inquiry, dtFirm, dtEst)}`} target="_blank" rel="noreferrer" className="underline font-semibold">Share Quote on WhatsApp</a>
  </div>
</div>
<div className={`rounded-xl p-4 space-y-2 ${subtleBox}`}>
  <div className="flex flex-wrap items-center justify-between gap-2">
    <span className="text-xs font-bold">Saved Local Leads ({dtReadLeadsLocal().length})</span>
    <input value={dtLeadSearch} onChange={(e) => setDtLeadSearch(e.target.value)} placeholder="Search phone / site" className="px-2.5 py-1 rounded-lg text-xs bg-transparent border border-zinc-600/40" />
  </div>
  <div className="space-y-1.5 max-h-48 overflow-auto text-xs">
    {dtReadLeadsLocal().filter((r) => `${r.clientName || ''} ${r.clientPhone || ''} ${r.clientSite || ''}`.toLowerCase().includes(dtLeadSearch.toLowerCase())).map((r, i) => (
      <div key={`${r.savedAt || i}`} className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-600/20 pb-1">
        <span><strong>{r.clientName || 'Lead'}</strong> · {r.clientPhone || '-'} · {r.clientSite || '-'}</span>
        <select value={r.status || 'New'} onChange={(e) => { dtUpdateLeadStatus(r.savedAt, e.target.value); setDtLeadSearch((s) => s + ''); }} className="p-1 rounded bg-transparent border border-zinc-600/40">
          <option value="New">New</option>
          <option value="Quoted">Quoted</option>
          <option value="Booked">Booked</option>
        </select>
      </div>
    ))}
  </div>
</div>
</div>

  const portalNav = [
    { id: 'home', label: 'HOME', icon: Home },
    { id: 'services', label: 'SERVICES', icon: Cpu },
    { id: 'projects', label: 'EXECUTED PLANS', icon: FolderKanban },
    { id: 'ai', label: 'AI ENGINEER', icon: Bot },
    { id: 'quote', label: 'GET QUOTE', icon: FileQuestion },
  ];

  return (
   <div
  data-dt-shell="client"
  className={isDark ? 'dt-portal-dark min-h-screen bg-[#09090B] text-zinc-100' : 'dt-portal-light min-h-screen bg-[#F5F2EC] text-zinc-900'}
>
      <div className="bg-[#121214] text-[#F5DC8B] text-[10px] font-mono-num tracking-widest uppercase py-2 px-4 text-center border-b border-zinc-800">
        DRILLTRACK ENGINEERING DESK • AHMEDABAD &amp; GUJARAT • CALL: +91 81416 18229
      </div>
      <header
        className={`sticky top-0 z-30 border-b px-4 sm:px-8 h-16 flex items-center justify-between gap-3 ${
          isDark ? 'bg-[#09090B]/95 border-zinc-800' : 'bg-[#09090B]/95 border-zinc-800'
        } backdrop-blur-md`}
      >
        <button type="button" onClick={() => navigateTo('home')} className="flex items-center space-x-3 text-left">
          <BrandLogo size="md" />
          <div>
            <span className="font-display font-extrabold text-xl tracking-tight block">DRILLTRACK</span>
            <p className="text-[10px] text-zinc-400 font-medium hidden lg:block">
              Deep-Aquifer Drilling &amp; Tubewell Engineering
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
                  active ? ctaBtn : 'text-zinc-400 hover:text-current'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowVisitingCard(true)}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition ${subtleBox}`}
          >
            Digital Card
          </button>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg border text-xs transition ${subtleBox}`}
            title="Switch Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-[#E5C158]" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={onOpenAdminLogin}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs transition ${ctaBtn}`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 my-auto">
        {activePage === 'home' && (
          <div className="space-y-8">
            <section className={`rounded-2xl p-7 sm:p-12 ${cardStyle}`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-5">
                  <span className={`inline-block px-3 py-1 rounded text-[10px] font-mono-num font-bold uppercase tracking-widest ${subtleBox}`}>
                    DRILLTRACK • GUJARAT INFRASTRUCTURE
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
                      <Droplets className="w-4 h-4 text-[#B88E28]" />
                      <span>DRILLING CAPACITY</span>
                    </div>
                    <p className="font-mono-num text-2xl font-extrabold mt-1">Up to 1,500 FT</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">Rotary &amp; DTH Heavy Rigs</p>
                  </div>
                  <div className={`p-5 rounded-xl ${subtleBox}`}>
                    <div className="flex items-center space-x-2 text-zinc-400 text-[10px] font-mono-num font-bold uppercase tracking-wider">
                      <Gauge className="w-4 h-4 text-[#B88E28]" />
                      <span>CASING STANDARDS</span>
                    </div>
                    <p className="font-mono-num text-xl font-extrabold mt-1">Jindal MS / ISI Class 20</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">Cement Fiber, UPVC &amp; Steel</p>
                  </div>
                </div>
              </div>
            </section>
            <section className={`rounded-2xl p-6 sm:p-8 space-y-5 ${cardStyle}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5">
                  <Layers className="w-5 h-5 text-[#B88E28]" />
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
              <button onClick={() => navigateTo('services')} className={`text-left rounded-2xl p-6 space-y-2 transition hover:-translate-y-0.5 ${cardStyle}`}>
                <span className="text-[10px] font-mono-num font-bold text-[#B88E28] uppercase">01 • CAPABILITIES</span>
                <h3 className="font-display font-bold text-lg">Engineering Services</h3>
                <p className="text-xs text-zinc-400">Drilling Rigs, Jindal MS Casing, Flushing &amp; KSB Pumps &rarr;</p>
              </button>
              <button onClick={() => navigateTo('projects')} className={`text-left rounded-2xl p-6 space-y-2 transition hover:-translate-y-0.5 ${cardStyle}`}>
                <span className="text-[10px] font-mono-num font-bold text-[#B88E28] uppercase">02 • EXECUTED PLANS</span>
                <h3 className="font-display font-bold text-lg">{EXECUTED_PORTFOLIO_PLANS.length} Completed Sites</h3>
                <p className="text-xs text-zinc-400">View Odhav GIDC, Ognaj, South Bopal &amp; Satellite plans &rarr;</p>
              </button>
              <button onClick={() => navigateTo('ai')} className={`text-left rounded-2xl p-6 space-y-2 transition hover:-translate-y-0.5 ${cardStyle}`}>
                <span className="text-[10px] font-mono-num font-bold text-[#B88E28] uppercase">03 • AI ASSISTANT</span>
                <h3 className="font-display font-bold text-lg">Ask Any Borewell Question</h3>
                <p className="text-xs text-zinc-400">Instant Q&amp;A in Gujarati &amp; English &rarr;</p>
              </button>
            </div>
          </div>
        )}

        {activePage === 'services' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono-num font-bold text-[#B88E28] uppercase">DRILLTRACK CAPABILITIES</span>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                  Turnkey Borewell &amp; Tubewell Services
                </h1>
              </div>
              <button onClick={() => navigateTo('quote')} className={`px-4 py-2.5 rounded-lg text-xs ${ctaBtn}`}>
                Request Quotation &rarr;
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CORE_SERVICES.map((srv) => (
                <div key={srv.code} className={`rounded-2xl p-7 space-y-4 ${cardStyle}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs font-extrabold px-3 py-1 rounded-lg bg-[#121214] text-[#F5DC8B]">
                      SERVICE {srv.code}
                    </span>
                    <span className="text-[11px] font-mono-num text-zinc-400">ISO / ISI Standard</span>
                  </div>
                  <h3 className="font-display font-bold text-lg">{srv.title}</h3>
                  <p className="text-xs font-mono-num font-bold text-[#B88E28]">{srv.spec}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed">{srv.desc}</p>
                </div>
              ))}
            </div>
            <div className={`rounded-2xl p-6 sm:p-8 space-y-4 ${cardStyle}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono-num font-bold text-emerald-500 uppercase">OLD BOREWELL &amp; RECHARGE</span>
                  <h2 className="font-display text-xl font-extrabold mt-0.5">Compressor Flushing &amp; Rainwater Borewell Revival</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setInquiry((prev) => ({
                      ...prev,
                      projectType: 'Submersible Pump & Flushing',
                      notes: 'Requesting inspection for old borewell flushing / rainwater recharge.',
                    }));
                    navigateTo('quote');
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-bold ${ctaBtn}`}
                >
                  Request Revival Visit &rarr;
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className={`p-4 rounded-xl ${subtleBox}`}>
                  <p className="font-bold text-sm">Heavy Air Compressor Flushing</p>
                  <p className="text-zinc-400 mt-1">
                    Clears silt, fine sand, and choked aquifer slots to restore borewell discharge.
                  </p>
                </div>
                <div className={`p-4 rounded-xl ${subtleBox}`}>
                  <p className="font-bold text-sm">Pump Lowering &amp; Overhauling</p>
                  <p className="text-zinc-400 mt-1">
                    Complete KSB submersible pump set lowering, column pipes, cable joints, and testing.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activePage === 'projects' && (
          <section className="space-y-6">
            <div>
              <span className="text-[10px] font-mono-num font-bold text-[#B88E28] uppercase">EXECUTED PORTFOLIO</span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
                Completed Borewell &amp; Tubewell Plans
              </h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {EXECUTED_PORTFOLIO_PLANS.map((proj) => (
                <div key={proj.id} className={`rounded-2xl p-6 flex flex-col justify-between space-y-4 ${cardStyle}`}>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono-num font-bold">
                      <span className="text-[#B88E28]">{proj.category}</span>
                      <span className="text-zinc-400">{proj.depth}</span>
                    </div>
                    <h3 className="font-display font-bold text-sm uppercase">{proj.client}</h3>
                    <p className="text-[11px] text-zinc-400">{proj.location}</p>
                    <p className="text-xs text-zinc-400 leading-relaxed">{proj.spec}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectModal(proj)}
                    className={`w-full py-2.5 rounded-lg text-xs font-bold ${subtleBox}`}
                  >
                    View Plan Details
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === 'ai' && (
          <section className={`rounded-2xl p-6 sm:p-8 space-y-5 ${cardStyle}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-500/20 pb-4">
              <div>
                <span className="text-[10px] font-mono-num font-bold text-[#B88E28] uppercase">DRILLTRACK AI ENGINEER</span>
                <h1 className="font-display text-2xl font-extrabold mt-0.5">Borewell &amp; Aquifer Consultation</h1>
              </div>
              <input
                type="tel"
                value={aiClientPhone}
                onChange={(e) => setAiClientPhone(e.target.value)}
                placeholder="Optional Mobile No."
                className={`px-3.5 py-2 rounded-lg text-xs font-mono-num focus:outline-none ${subtleBox}`}
              />
            </div>
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {aiMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl text-xs whitespace-pre-line leading-relaxed ${
                    msg.sender === 'user' ? `${ctaBtn} ml-auto max-w-[85%]` : `${subtleBox} max-w-[90%]`
                  }`}
                >
                  {msg.text}
                  {msg.sender === 'ai' && (<button type="button" onClick={() => dtCopyText(msg.text)} className="mt-2 block text-[10px] underline opacity-75">Copy Reply</button>)}
                </div>
              ))}
              {aiLoading && (
                <div className="flex items-center space-x-2 text-xs text-zinc-400 p-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Engineer is typing...</span>
                </div>
              )}
            </div>
            <form onSubmit={handleAskAi} className="flex gap-2">
              <input
                required
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="તમારો કોઈ પણ સવાલ અહીં લખો (ગુજરાતી અથવા English)..."
                className={`flex-1 p-3.5 rounded-xl text-xs focus:outline-none ${subtleBox}`}
              />
              <button
                type="submit"
                disabled={aiLoading}
                className={`px-5 py-3.5 rounded-xl text-xs flex items-center space-x-1.5 ${ctaBtn}`}
              >
                <Send className="w-4 h-4" />
                <span>Ask AI</span>
              </button>
            </form>
          </section>
        )}

        {activePage === 'quote' && (
          <section className={`rounded-2xl p-6 sm:p-10 space-y-6 ${cardStyle}`}>
            <div className={`border-b pb-4 flex flex-wrap items-center justify-between gap-2 ${isDark ? 'border-zinc-800' : 'border-stone-300'}`}>
              <div>
                <span className="text-[10px] font-mono-num font-bold uppercase tracking-widest text-[#B88E28]">
                  DRILLTRACK ENGINEERING DESK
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
                <span>તમારી ઇન્ક્વાયરી DRILLTRACK Engineering Desk પર સેવ થઈ ગઈ છે!</span>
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
                <label className="font-semibold text-zinc-400 block mb-1.5">Billing Preference</label>
                <select
                  value={inquiry.billingType}
                  onChange={(e) => setInquiry({ ...inquiry, billingType: e.target.value })}
                  className={`w-full p-3.5 rounded-xl font-semibold focus:outline-none ${subtleBox}`}
                >
                  <option value="GST Tax Invoice">GST Tax Invoice (18% GST)</option>
                  <option value="Standard Labour / Non-GST">Standard Labour / Non-GST</option>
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

      {selectedProjectModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className={`max-w-lg w-full rounded-2xl p-6 space-y-4 text-xs ${cardStyle}`}>
            <div className="flex items-center justify-between border-b border-zinc-500/20 pb-3">
              <div className="flex items-center space-x-2.5">
                <BrandLogo size="sm" />
                <div>
                  <span className="font-mono-num text-[10px] font-bold text-[#B88E28]">DRILLTRACK EXECUTED PLAN</span>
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

      {showVisitingCard && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-2xl p-6 space-y-5 text-xs ${cardStyle}`}>
            <div className="flex items-center justify-between border-b border-zinc-500/20 pb-3">
              <div className="flex items-center space-x-2.5">
                <BrandLogo size="sm" />
                <div>
                  <span className="font-display font-extrabold text-sm tracking-wide block">DRILLTRACK</span>
                  <span className="text-[10px] text-zinc-400">Official Digital Visiting Card</span>
                </div>
              </div>
              <button onClick={() => setShowVisitingCard(false)} className="text-zinc-400 hover:text-rose-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className={`p-4 rounded-xl space-y-2 ${subtleBox}`}>
              <p className="font-display font-extrabold text-sm">DRILLTRACK Engineering</p>
              <p className="text-zinc-400">Industrial &amp; Commercial Borewell Infrastructure (Up to 1,500 FT)</p>
              <p><strong>Office:</strong> 18, Gopal Baug Society, Nr. Madhuvrund, Ghatlodia, Ahmedabad - 380061</p>
              <p><strong>Direct Contact:</strong> <span className="font-mono-num">+91 81416 18229 / +91 63530 45610</span></p>
            </div>
            <div className="bg-white p-4 rounded-xl text-center space-y-2 border border-zinc-200">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https%3A%2F%2Fdrilltrack-phi.vercel.app"
                alt="DRILLTRACK QR"
                className="w-36 h-36 mx-auto object-contain"
              />
              <p className="font-mono-num font-bold text-zinc-900 text-[11px]">
                Scan to View Executed Plans &amp; Get Instant Rate
              </p>
            </div>
            <a
              href="https://wa.me/?text=*DRILLTRACK%20%E2%80%94%20Borewell%20%26%20Tubewell%20Engineering*%0AIndustrial%20%26%20Commercial%20Borewell%20Drilling%20(Up%20to%201%2C500%20FT)%0AOffice%3A%2018%2C%20Gopal%20Baug%20Society%2C%20Ghatlodia%2C%20Ahmedabad%0AContact%3A%20%2B91%2081416%2018229%20%2F%20%2B91%2063530%2045610%0AView%20Portfolio%20%26%20Request%20Quote%3A%20https%3A%2F%2Fdrilltrack-phi.vercel.app"
              target="_blank"
              rel="noreferrer"
              className={`w-full py-3.5 rounded-xl flex items-center justify-center gap-2 ${ctaBtn}`}
            >
              <Send className="w-4 h-4" />
              <span>Share DRILLTRACK Card on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      <nav
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-1 py-1.5 flex items-center justify-around ${
          isDark ? 'bg-[#09090B]/95 border-zinc-800' : 'bg-[#09090B]/95 border-zinc-800'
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
          isDark ? 'border-zinc-800 text-zinc-400 bg-[#09090B]' : 'border-zinc-800 text-zinc-400 bg-[#09090B]'
        }`}
      >
        <div className="flex items-center space-x-2">
          <span className="font-display font-bold">DRILLTRACK</span>
          <span>•</span>
          <span>Ghatlodiya, Ahmedabad - 380061</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span>Sole Authority:</span>
          <span className="font-display font-bold">Pratham Patel</span>
        </div>
      </footer>
    </div>
  );
}
