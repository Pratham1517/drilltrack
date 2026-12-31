import SkoteAdminWorkspace from './SkoteAdminWorkspace';
import SkoteLoginCard from './SkoteLoginCard';
// auth sync handled via SkoteLoginCard
// import SkoteAdminWorkspace from './components/SkoteAdminWorkspace';
import React, { useState, useEffect, useRef } from 'react';
import { Lock, CheckCircle2, FileText, Users, Wrench, Search, Plus, Download, Upload, Trash2, Send, MapPin, X, BarChart3, ChevronDown, FileCheck2, Printer, Sun, Moon, Award, Edit3, QrCode, ShieldAlert, Receipt, Cloud, ArrowRightLeft, BellRing, Settings, TrendingUp, Activity, Truck, Droplets, CalendarDays, Inbox, Building2, FileSpreadsheet, CheckCheck, ClipboardList } from "lucide-react";
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import LoginGate, { COMPANIES, CompanyLogo, BrandLogo } from './LoginGate';
import ClientPortal from './ClientPortal';
// import css from '../src/index.css'
import '../src/index.css';
import { BillsSection } from './BillsSection';
import { QuotationsSection } from './QuotationsSection';
import { ErpTabSection } from './ErpTabSection';


function getDocPaid(doc) {
  if (!doc) return 0;
  if (typeof doc.paidAmount === 'number') return doc.paidAmount;
  if (Array.isArray(doc.payments)) {
    return doc.payments.reduce((sum, p) => sum + Number(p?.amount || 0), 0);
  }
  return Number(doc.paid || 0);
}

const DEFAULT_BANK_DETAILS = {
  NTC: {
    accountName: 'NARNARAYAN TUBEWELL COMPANY',
    bankName: 'HDFC BANK LTD.',
    branch: 'Naranpura Sports Complex, Naranpura, Ahmedabad - 380013',
    accountNo: '50200097056101',
    ifsc: 'HDFC0007445',
    upiId: '8141618229.1@hdfc',
    phone: '+91 81416 18229',
    address: '18, Gopal Baug Society, Nilkanth Mahadev Road, Nr. Madhuvrund, Ghatlodia, Ahmedabad, Gujarat - 380061',
    signatory: 'Pratham Patel',
  },
  STC: {
    accountName: 'SAHJANAND TUBEWELL COMPANY',
    bankName: 'HDFC BANK LTD.',
    branch: 'Naranpura Sports Complex, Naranpura, Ahmedabad - 380013',
    accountNo: '50200097056080',
    ifsc: 'HDFC0007445',
    upiId: '6353045610@hdfc',
    phone: '+91 63530 45610 / 92272 00334',
    address: '18, Gopal Baug Society, Near Madhuvrund Society, Ghatlodiya, Ahmedabad - 380061',
    signatory: 'NAGARBHAI PATEL',
  },
  GTC: {
    accountName: 'GOPINATH TUBEWELL COMPANY',
    bankName: 'IDFC FIRST BANK',
    branch: 'Shyamal Branch, 100 TP Rd, Ahmedabad - 380015',
    accountNo: '10287619495',
    ifsc: 'IDFB0040335',
    upiId: 'gopinathtubewellcomp@idfcbank',
    phone: '+91 63530 45610 / 92272 00334',
    address: '18, Gopal Baug Society, Near Madhuvrund Society, Ghatlodiya, Ahmedabad - 380061',
    signatory: 'CHIRAGKUMAR PATEL',
  },
};

const INITIAL_DOCS = [
  {
    id: 1710000006,
    corp: 'NTC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: '2026-27/006',
    chopdaPage: 'Page 06',
    partyName: 'EXCEL LIFE SPACE REDEVELOPMENT LLP',
    partyGst: '24AAKFE3072G2ZL',
    poNo: '',
    location: '1001, Shapath 1, S.G. Highway, Bodakdev, Ahmedabad',
    phone: '',
    scope: '200 Ft � 8" Cement Fiber ISI Class 20 + Airline & Mud Lifting',
    footage: 200,
    rate: 730,
    totalAmount: 256768,
    receivedAmount: 256768,
    payments: [{ id: 601, amount: 256768, mode: 'Settled / Paid', refNo: '2026-27/006', bankName: 'HDFC', date: '2026-09-21' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: true,
    boqItems: [
      { id: 1, desc: '8" cement fiber ISI pipe brand 20 Class, Pipe accessories galvanize joint heavy clamp, sankus upper plate, Drilling labour charge, Kapchi', unit: 'Feet', qty: 200, rate: 730 },
      { id: 2, desc: 'Airline with compressor, bor cleaning job', unit: 'Hour', qty: 2, rate: 15000 },
      { id: 3, desc: '3" Topline with Ghodi', unit: 'Job', qty: 1, rate: 10000 },
      { id: 4, desc: 'Kapchi Packing, Clay Packing Labour', unit: 'Job', qty: 1, rate: 10000 },
      { id: 5, desc: 'Mud Lifting', unit: 'Tanker', qty: 12, rate: 1800 },
    ],
    date: '2026-09-21',
  },
  {
    id: 1710000005,
    corp: 'NTC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: '2026-27/005',
    chopdaPage: 'Page 05',
    partyName: 'SHREE HARI STONE',
    partyGst: '24AEBFS9297L1ZB',
    poNo: '',
    location: 'Pundra, Prantij, Sabarkantha',
    phone: '',
    scope: '10HP KSB Pump Motor Rewinding & Labour',
    footage: 0,
    rate: 9500,
    totalAmount: 17110,
    receivedAmount: 17110,
    payments: [{ id: 501, amount: 17110, mode: 'Settled / Paid', refNo: '2026-27/005', bankName: 'HDFC', date: '2026-08-21' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: true,
    boqItems: [
      { id: 1, desc: '10HP KSB Pump Motor ne rewinding kari bush bearing complete with labour', unit: 'Job', qty: 1, rate: 9500 },
      { id: 2, desc: 'Pump Motor bar kadhi cable joint kari chalu kari apvani majuri', unit: 'Job', qty: 1, rate: 5000 },
    ],
    date: '2026-08-21',
  },
  {
    id: 1710000004,
    corp: 'NTC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: '2026-27/004',
    chopdaPage: 'Page 04',
    partyName: 'PARMESHWAR ENGINEERING',
    partyGst: '24ABOPP7056L1Z1',
    poNo: '',
    location: 'Pragatinagar, Naranpura, Ahmedabad',
    phone: '',
    scope: 'Gravel Packing Labour',
    footage: 0,
    rate: 52956,
    totalAmount: 62488,
    receivedAmount: 62488,
    payments: [{ id: 401, amount: 62488, mode: 'Settled / Paid', refNo: '2026-27/004', bankName: 'HDFC', date: '2026-07-02' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: true,
    boqItems: [
      { id: 1, desc: 'Gravel Packing Labour', unit: 'Job', qty: 1, rate: 52956 },
    ],
    date: '2026-07-02',
  },
  {
    id: 1710000003,
    corp: 'NTC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: '2026-27/003',
    chopdaPage: 'Page 03',
    partyName: 'SIDDHI LAND SPACE - SANTORINI WHITE',
    partyGst: '24AFBFS4091M1ZP',
    poNo: '',
    location: 'Opp. Star Bazar, Satellite, Ahmedabad',
    phone: '',
    scope: '880 Ft � 8" x 6.35mm JINDAL Pipe (44 Nos)',
    footage: 880,
    rate: 625,
    totalAmount: 696702,
    receivedAmount: 696702,
    payments: [{ id: 301, amount: 696702, mode: 'Settled / Paid', refNo: '2026-27/003', bankName: 'HDFC', date: '2026-07-02' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: true,
    boqItems: [
      { id: 1, desc: '8" * 6.35mm JINDAL Pipe (44 Nos)', unit: 'FT', qty: 880, rate: 625 },
      { id: 2, desc: 'Loading, unloading, carting with accessories like Strainer, chapala, clamp, shanku, tavo', unit: 'Job', qty: 1, rate: 40425 },
    ],
    date: '2026-07-02',
  },
  {
    id: 1710000002,
    corp: 'NTC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: '2026-27/002',
    chopdaPage: 'Page 02',
    partyName: 'SIDDHI LAND SPACE LLP - SANTORINI SKY',
    partyGst: '24AFNFS1652J1ZQ',
    poNo: '',
    location: 'Jodhpur Char Rasta, Satellite, Ahmedabad',
    phone: '',
    scope: '15 HP 20 Stage KSB Submersible Pump Set & 2" Column Pipe',
    footage: 0,
    rate: 50000,
    totalAmount: 249181,
    receivedAmount: 249181,
    payments: [{ id: 201, amount: 249181, mode: 'Settled / Paid', refNo: '2026-27/002', bankName: 'HDFC', date: '2026-07-02' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: true,
    boqItems: [
      { id: 1, desc: '15 HP 20 Stage Submersible Pump set - KSB Motor', unit: 'Set', qty: 1, rate: 50000 },
      { id: 2, desc: '2" Heavy Column Pipe', unit: 'Nos', qty: 60, rate: 1182 },
      { id: 3, desc: 'Accessory (Top, Bottom, Small Pipe, Bend, Clamp, Coupling)', unit: 'Set', qty: 1, rate: 2500 },
      { id: 4, desc: '4mm Cable', unit: 'Mtr', qty: 400, rate: 175 },
      { id: 5, desc: 'MUG-20', unit: 'Nos', qty: 1, rate: 15750 },
      { id: 6, desc: 'Motor Lifting & Lowering', unit: 'Job', qty: 1, rate: 2000 },
    ],
    date: '2026-07-02',
  },
  {
    id: 1710000001,
    corp: 'NTC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: '2026-27/001',
    chopdaPage: 'Page 01',
    partyName: 'SHREE SIDDHESHWARI BUILDCON',
    partyGst: '24AFJFS6241K1ZP',
    poNo: '',
    location: 'Saundarya Nihar - 2, Ghatlodiya, Ahmedabad',
    phone: '',
    scope: '880 Ft x 2 Nos New Borewell Labour (With Material)',
    footage: 1760,
    rate: 222325,
    totalAmount: 524687,
    receivedAmount: 524687,
    payments: [{ id: 101, amount: 524687, mode: 'Settled / Paid', refNo: '2026-27/001', bankName: 'HDFC', date: '2026-04-08' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: true,
    boqItems: [
      { id: 1, desc: '880 FOOT NEW BOREWELL LABOUR (WITH MATERIAL)', unit: 'NOS', qty: 2, rate: 222325 },
    ],
    date: '2026-04-08',
  },
  {
    id: 1720000007,
    corp: 'STC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: 'STC/007',
    chopdaPage: 'Page 07',
    partyName: 'SIDDHSHILA CO.OP.HO.SOCIETY (JODHPUR)',
    partyGst: '',
    poNo: '',
    location: 'Jodhpur, Ahmedabad',
    phone: '',
    scope: '810 Ft � 8" MS New Tubewell Drilling on Labour Basis',
    footage: 810,
    rate: 618,
    totalAmount: 576580,
    receivedAmount: 576580,
    payments: [{ id: 707, amount: 576580, mode: 'Settled / Paid', refNo: 'STC/007', bankName: 'HDFC', date: '2026-06-08' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [
      { id: 1, desc: '8" MS New Tubewell Drilling on Labour Basis, Depth: 810 Ft', unit: 'FT', qty: 810, rate: 618 },
    ],
    date: '2026-06-08',
  },
  {
    id: 1720000006,
    corp: 'STC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: 'STC/006',
    chopdaPage: 'Page 06',
    partyName: 'ODHAV ESTATE INFRASTRUCTURE DEVELOPMENT LTD',
    partyGst: '',
    poNo: '',
    location: 'Odhav, Ahmedabad',
    phone: '',
    scope: '1010 Ft � 8" MS Casing, Rotary Drilling, Logging, Tanker & Air Compressor',
    footage: 1010,
    rate: 1338,
    totalAmount: 1390380,
    receivedAmount: 1390380,
    payments: [{ id: 706, amount: 1390380, mode: 'Settled / Paid', refNo: 'STC/006', bankName: 'HDFC', date: '2026-04-18' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [
      { id: 1, desc: 'Rotary Drilling, Electrical Logging, 8" MS Pipe, Gravel Packing & Air Compressor Work', unit: 'FT', qty: 1010, rate: 1338 },
      { id: 2, desc: 'Water Tanker Supply', unit: 'Nos', qty: 65, rate: 600 },
    ],
    date: '2026-04-18',
  },
  {
    id: 1720000005,
    corp: 'STC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: 'STC/005',
    chopdaPage: 'Page 05',
    partyName: 'SHREE SIDDHESHWARI BUILDCON (2 BOR)',
    partyGst: '',
    poNo: '',
    location: 'Ghatlodiya, Ahmedabad',
    phone: '',
    scope: '590 Ft (295ft x 2 Bor) � 8" Cement Fiber ISI Class 15 + Recharge Screen & Gravel',
    footage: 590,
    rate: 675,
    totalAmount: 644650,
    receivedAmount: 644650,
    payments: [{ id: 705, amount: 644650, mode: 'Settled / Paid', refNo: 'STC/005', bankName: 'HDFC', date: '2026-04-24' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [
      { id: 1, desc: '8" cement fiber ISI pipe brand 15 Class, Pipe accessories galvanize joint heavy clamp, sankus upper plate, Drilling labour charge', unit: 'Feet', qty: 590, rate: 675 },
      { id: 2, desc: 'Clay ball (2 Metador)', unit: 'Job', qty: 2, rate: 7500 },
      { id: 3, desc: 'Airline with compressor, bore cleaning job', unit: 'Job', qty: 2, rate: 25000 },
      { id: 4, desc: 'Kapchi Packing, Clay Ball, Clay Packing Labour', unit: 'Job', qty: 2, rate: 15000 },
      { id: 5, desc: 'Mud lifting', unit: 'Tanker', qty: 20, rate: 1500 },
      { id: 6, desc: 'Kapchi 20mm', unit: 'Ton', qty: 30, rate: 1000 },
      { id: 7, desc: 'Gravel', unit: 'Ton', qty: 9, rate: 2200 },
      { id: 8, desc: 'Recharge Screen set 8/16" 1mtr length in LCG', unit: 'Set', qty: 2, rate: 27000 },
      { id: 9, desc: 'Water Tanker', unit: 'Tanker', qty: 22, rate: 800 },
    ],
    date: '2026-04-24',
  },
  {
    id: 1720000004,
    corp: 'STC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: 'STC/004',
    chopdaPage: 'Page 04',
    partyName: 'SIDDHI LAND SPACE LLP (OGNAJ)',
    partyGst: '',
    poNo: '',
    location: 'Ognaj, Ahmedabad',
    phone: '',
    scope: '860 Ft � 18" Borehole for 8" Pipe + 8mm Gravel, Clay Ball & Compressor',
    footage: 860,
    rate: 350,
    totalAmount: 424200,
    receivedAmount: 424200,
    payments: [{ id: 704, amount: 424200, mode: 'Settled / Paid', refNo: 'STC/004', bankName: 'HDFC', date: '2026-02-27' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [
      { id: 1, desc: '8" ni pipe mate 18" no hole kari pipe utari apvani majuri', unit: 'Feet', qty: 860, rate: 350 },
      { id: 2, desc: 'Special 8mm Gravel', unit: 'Ton', qty: 22, rate: 2100 },
      { id: 3, desc: 'Clay Ball (2 Metador)', unit: 'Job', qty: 2, rate: 7500 },
      { id: 4, desc: 'Pipe welding labour', unit: 'Job', qty: 1, rate: 10000 },
      { id: 5, desc: 'Gravel, clay ball, mati packing Labour', unit: 'Job', qty: 1, rate: 12000 },
      { id: 6, desc: 'Air compressor heavy 1200/300 CFM', unit: 'Hour', qty: 2, rate: 15000 },
      { id: 7, desc: '3" ni Topline utarvani majuri', unit: 'Job', qty: 1, rate: 10000 },
    ],
    date: '2026-02-27',
  },
  {
    id: 1720000003,
    corp: 'STC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: 'STC/003',
    chopdaPage: 'Page 03',
    partyName: 'SANTORINI GREENS, OGNAJ',
    partyGst: '',
    poNo: '',
    location: 'Ognaj, Ahmedabad',
    phone: '',
    scope: '3" Topline Compressor Flushing & Pump Motor Re-installation',
    footage: 0,
    rate: 20000,
    totalAmount: 46000,
    receivedAmount: 46000,
    payments: [{ id: 703, amount: 46000, mode: 'Settled / Paid', refNo: 'STC/003', bankName: 'HDFC', date: '2026-01-09' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [
      { id: 1, desc: 'Tamara juna bore ma 3" ni topline utari compressor mari apvani majuri (2 Kalak)', unit: 'Hour', qty: 2, rate: 20000 },
      { id: 2, desc: 'Tamara juna bore mathi motor pump kadhi-utari api chalu kari apvani majuri', unit: 'Job', qty: 1, rate: 6000 },
    ],
    date: '2026-01-09',
  },
  {
    id: 1720000002,
    corp: 'STC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: 'STC/002',
    chopdaPage: 'Page 02',
    partyName: 'UNITED VENTURES, SOUTH BOPAL',
    partyGst: '',
    poNo: '',
    location: 'South Bopal, Ahmedabad',
    phone: '',
    scope: '910 Ft � 18" Borehole for 8" Pipe, Kapchi/Clay Packing & Break Washing',
    footage: 910,
    rate: 421,
    totalAmount: 383110,
    receivedAmount: 383110,
    payments: [{ id: 702, amount: 383110, mode: 'Settled / Paid', refNo: 'STC/002', bankName: 'HDFC', date: '2026-01-09' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [
      { id: 1, desc: '8" ni pipe mate jaruri 18" no hole kari pipe utari, kapchi packing kari clay ball nakhi, mati packing kari, break washing kari complete kari apvani majuri', unit: 'Feet', qty: 910, rate: 421 },
    ],
    date: '2026-01-09',
  },
  {
    id: 1730000001,
    corp: 'GTC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: 'GTC/001',
    chopdaPage: 'Page 01',
    partyName: 'SANTORINI WHITE (OGNAJ)',
    partyGst: '',
    poNo: '',
    location: 'Ognaj, Ahmedabad',
    phone: '',
    scope: '890 Ft � 8" MS New Tubewell Drilling on Labour Basis',
    footage: 890,
    rate: 552,
    totalAmount: 491280,
    receivedAmount: 491280,
    payments: [{ id: 801, amount: 491280, mode: 'Settled / Paid', refNo: 'GTC/001', bankName: 'IDFC FIRST', date: '2026-06-25' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [
      { id: 1, desc: '8" MS New Tubewell Drilling on Labour Basis, Depth: 890 Ft (Only Labour Bill)', unit: 'FT', qty: 890, rate: 552 },
    ],
    date: '2026-06-25',
  },
  {
    id: 1730000002,
    corp: 'GTC',
    type: 'Invoice',
    stage: 'PAID IN FULL',
    refNo: 'GTC/002',
    chopdaPage: 'Page 02',
    partyName: 'SIDDHI LAND SPACE LLP (OGNAJ)',
    partyGst: '',
    poNo: '',
    location: 'Ognaj, Ahmedabad',
    phone: '',
    scope: '880 Ft � 8" MS New Tubewell Drilling on Labour Basis',
    footage: 880,
    rate: 482,
    totalAmount: 424160,
    receivedAmount: 424160,
    payments: [{ id: 802, amount: 424160, mode: 'Settled / Paid', refNo: 'GTC/002', bankName: 'IDFC FIRST', date: '2026-08-01' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [
      { id: 1, desc: '8" MS New Tubewell Drilling on Labour Basis, Depth: 880 Ft (Only Labour Bill)', unit: 'FT', qty: 880, rate: 482 },
    ],
    date: '2026-08-01',
  },
];

const INITIAL_RIGS = [
  { id: 'rig-1', name: 'Heavy Rotary Rig Unit-01', type: 'Rotary + DTH (1500 FT)', site: 'Bodakdev, S.G. Highway', status: 'DRILLING LIVE', operator: 'Field Team A' },
  { id: 'rig-2', name: 'High-Pressure Compressor Unit-02', type: '1200/300 CFM Air Compressor', site: 'Ognaj Site', status: 'ACTIVE', operator: 'Field Team B' },
  { id: 'rig-3', name: 'Support Pipe & Gravel Carrier', type: 'Heavy Logistics Truck', site: 'Ghatlodia Depot', status: 'STANDBY', operator: 'Logistics' },
];

const INITIAL_STOCK = [
  { id: 'stk-1', item: '8" UPVC Heavy ISI Casing Pipe', unit: 'FT', qty: 1200, minAlert: 300 },
  { id: 'stk-2', item: '8" Cement Fiber ISI Class 20 Pipe', unit: 'FT', qty: 800, minAlert: 250 },
  { id: 'stk-3', item: '8" x 6.35mm JINDAL MS Steel Pipe', unit: 'FT', qty: 450, minAlert: 150 },
  { id: 'stk-4', item: 'Washed Pea Gravel / Kapchi (Filter)', unit: 'TON', qty: 35, minAlert: 10 },
];

const CLOUD_STATE_REF = doc(db, 'drilltrack_erp', 'master_state');

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('dt_ui_theme') || 'light');
  const isDark = theme === 'dark';

  const toggleTheme = () => {
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('dt_ui_theme', next);
  };

  const [authenticatedCorp, setAuthenticatedCorp] = useState(null);
  const [showAdminGate, setShowAdminGate] = useState(false);
  const [cloudSynced, setCloudSynced] = useState(false);

  const [maintenanceMode, setMaintenanceMode] = useState(
    () => localStorage.getItem('dt_maintenance_mode') === 'true'
  );

  const [savedPin, setSavedPin] = useState(() => localStorage.getItem('dt_master_pin_v3') || '1503');
  const [bankProfiles, setBankProfiles] = useState(() => {
    try {
      const saved = localStorage.getItem('dt_bank_profiles_v1');
      if (!saved) return DEFAULT_BANK_DETAILS;
      const parsed = JSON.parse(saved);
      return {
        ...DEFAULT_BANK_DETAILS,
        ...parsed,
        NTC: { ...DEFAULT_BANK_DETAILS.NTC, ...(parsed.NTC || {}) },
        STC: { ...DEFAULT_BANK_DETAILS.STC, ...(parsed.STC || {}), upiId: parsed.STC?.upiId || DEFAULT_BANK_DETAILS.STC.upiId },
        GTC: { ...DEFAULT_BANK_DETAILS.GTC, ...(parsed.GTC || {}) },
      };
    } catch {
      return DEFAULT_BANK_DETAILS;
    }
  });

  const [activeNav, setActiveNav] = useState('overview');
  const [moduleViewMode, setModuleViewMode] = useState('CHARTS');
  const [quickAuditForm, setQuickAuditForm] = useState({ category: 'Flushing / Compressor', note: '', amount: '' });
  const [quickAuditSaved, setQuickAuditSaved] = useState(false);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [editingDocId, setEditingDocId] = useState(null);
  const [editingExpId, setEditingExpId] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [studioDoc, setStudioDoc] = useState(null);
  const [studioTab, setStudioTab] = useState('A4_DOC');
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const fileRef = useRef(null);

  const [pinGuard, setPinGuard] = useState({ open: false, title: '', onVerified: null });
  const [guardInput, setGuardInput] = useState('');
  const [guardError, setGuardError] = useState('');

  /* DT_PIN_1503_WIRE */
const dtVerifyPin1503 = (label, cb) => {
  if (typeof requireMasterPin === 'function') {
    return requireMasterPin(label, cb);
  }
  const entered = window.prompt(`${label}\nEnter Master PIN:`);
  if (entered === '1503') {
    return cb();
  }
  if (entered !== null) {
    window.alert('Invalid PIN');
  }
};
const requireMasterPin = (title, actionCallback) => {
    setGuardInput('');
    setGuardError('ખોટો Master PIN! ફક્ત Pratham Patel નો જ માન્ય PIN દાખલ કરો.');
    setPinGuard({
      open: true,
      title,
      onVerified: () => {
        setPinGuard({ open: false, title: '', onVerified: null });
        setGuardInput('');
        actionCallback();
      },
    });
  };

  const handleGuardSubmit = (e) => {
    e.preventDefault();
    if (guardInput === savedPin) {
      if (pinGuard.onVerified) pinGuard.onVerified();
    } else {
      setGuardError('ખોટો Master PIN! ફક્ત Pratham Patel નો જ માન્ય PIN દાખલ કરો.');
      setGuardInput('');
    }
  };

  const mergeMissingInitialDocs = (existingDocs) => {
    const existingRefs = new Set((existingDocs || []).map((d) => `${d.corp}-${d.refNo}`));
    const missing = INITIAL_DOCS.filter((initD) => !existingRefs.has(`${initD.corp}-${initD.refNo}`));
    return [...(existingDocs || []), ...missing];
  };

  const [store, setStore] = useState(() => {
    try {
      const savedV3 = localStorage.getItem('drilltrack_titanium_v3');
      if (savedV3) {
        const parsed = JSON.parse(savedV3);
        return {
          docs: mergeMissingInitialDocs(parsed.docs),
          expenses: parsed.expenses || [],
          rigs: parsed.rigs || INITIAL_RIGS,
          stock: parsed.stock || INITIAL_STOCK,
          leads: parsed.leads || [],
          vendors: parsed.vendors || [],
          challans: parsed.challans || [],
          purchases: parsed.purchases || [],
        };
      }
      return { docs: INITIAL_DOCS, expenses: [], rigs: INITIAL_RIGS, stock: INITIAL_STOCK, leads: [], vendors: [], challans: [], purchases: [] };
    } catch {
      return { docs: INITIAL_DOCS, expenses: [], rigs: INITIAL_RIGS, stock: INITIAL_STOCK, leads: [], vendors: [], challans: [], purchases: [] };
    }
  });

  useEffect(() => {
    const unsub = onSnapshot(
      CLOUD_STATE_REF,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          const mergedDocs = mergeMissingInitialDocs(Array.isArray(data.docs) ? data.docs : []);
          const nextStore = {
            docs: mergedDocs,
            expenses: Array.isArray(data.expenses) ? data.expenses : [],
            rigs: Array.isArray(data.rigs) && data.rigs.length > 0 ? data.rigs : INITIAL_RIGS,
            stock: Array.isArray(data.stock) && data.stock.length > 0 ? data.stock : INITIAL_STOCK,
            leads: Array.isArray(data.leads) ? data.leads : [],
            vendors: Array.isArray(data.vendors) ? data.vendors : [],
            challans: Array.isArray(data.challans) ? data.challans : [],
            purchases: Array.isArray(data.purchases) ? data.purchases : [],
          };
          setStore(nextStore);
          localStorage.setItem('drilltrack_titanium_v3', JSON.stringify(nextStore));

          if (Array.isArray(data.docs) && mergedDocs.length > data.docs.length) {
            setDoc(CLOUD_STATE_REF, { docs: mergedDocs }, { merge: true }).catch(() => {});
          }

          if (typeof data.maintenanceMode === 'boolean') {
            setMaintenanceMode(data.maintenanceMode);
            localStorage.setItem('dt_maintenance_mode', String(data.maintenanceMode));
          }
          if (data.masterPin) {
            setSavedPin(data.masterPin);
            localStorage.setItem('dt_master_pin_v3', data.masterPin);
          }
          if (data.bankProfiles) {
            const mergedBanks = {
              ...DEFAULT_BANK_DETAILS,
              ...data.bankProfiles,
              NTC: { ...DEFAULT_BANK_DETAILS.NTC, ...(data.bankProfiles.NTC || {}) },
              STC: { ...DEFAULT_BANK_DETAILS.STC, ...(data.bankProfiles.STC || {}), upiId: data.bankProfiles.STC?.upiId || DEFAULT_BANK_DETAILS.STC.upiId },
              GTC: { ...DEFAULT_BANK_DETAILS.GTC, ...(data.bankProfiles.GTC || {}) },
            };
            setBankProfiles(mergedBanks);
            localStorage.setItem('dt_bank_profiles_v1', JSON.stringify(mergedBanks));
          }
        } else {
          setDoc(CLOUD_STATE_REF, {
            docs: store.docs,
            expenses: store.expenses,
            rigs: store.rigs,
            stock: store.stock,
            leads: store.leads,
            vendors: store.vendors,
            challans: store.challans,
            purchases: store.purchases || [],
            maintenanceMode,
            masterPin: savedPin,
            bankProfiles,
          }).catch(() => {});
        }
        setCloudSynced(true);
      },
      () => {
        setCloudSynced(false);
      }
    );
    /* DT_PARTY_LEDGER_MEMO */
const dtPartyLedgerRows = (() => {
  try {
    const srcDocs =
      (typeof corpDocs !== 'undefined' && Array.isArray(corpDocs) && corpDocs.length > 0) ? corpDocs :
      (typeof data !== 'undefined' && Array.isArray(data?.docs) && data.docs.length > 0) ? data.docs :
      (typeof INITIAL_DOCS !== 'undefined' && Array.isArray(INITIAL_DOCS)) ? INITIAL_DOCS : [];
    const map = new Map();
    for (const d of srcDocs) {
      const party = String(d?.partyName || d?.clientName || 'Unknown Party').trim();
      const paid = Array.isArray(d?.payments)
        ? d.payments.reduce((s, p) => s + (Number(p?.amount) || 0), 0)
        : (Number(d?.paidAmount) || 0);
      const gross = Number(d?.grossAmount ?? d?.totalAmount ?? d?.amount ?? paid) || 0;
      const due = Math.max(0, Number(d?.dueAmount ?? (gross - paid)) || 0);
      const prev = map.get(party) || {
        id: party,
        partyName: party,
        siteAddress: d?.siteAddress || 'Ahmedabad, Gujarat',
        gstin: d?.partyGstin || d?.gstin || '-',
        totalAmount: 0,
        paidAmount: 0,
        dueAmount: 0,
        billCount: 0,
        lastRefNo: d?.refNo || d?.billNo || '',
        rawDoc: d,
      };
      prev.totalAmount += gross;
      prev.paidAmount += paid;
      prev.dueAmount += due;
      prev.billCount += 1;
      if (d?.siteAddress) prev.siteAddress = d.siteAddress;
      if (d?.partyGstin) prev.gstin = d.partyGstin;
      map.set(party, prev);
    }
    return Array.from(map.values());
  } catch {
    return [];
  }
})();
/* DT_AI_ENGINE_WIRE */
const dtAskBorewellEngine = async (promptText) => {
  const q = String(promptText || '').trim();
  if (!q) return 'Please enter a borewell, depth, casing, or Ahmedabad site query.';
  const apiKey =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) ||
    (typeof window !== 'undefined' && window.localStorage && window.localStorage.getItem('dt_gemini_key')) ||
    '';
  if (apiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are Drilltrack AI Borewell Engineer (Narnarayan Tubewell Company, Ahmedabad, Gujarat). Answer concisely and practically in the user's language (Gujarati/Hinglish/English). Query: ${q}`
              }]
            }]
          })
        }
      );
      const dataJson = await res.json();
      const text = dataJson?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text.trim();
      if (dataJson?.error?.message) return `API Error: ${dataJson.error.message}`;
    } catch (err) {
      return `Network error calling Gemini API: ${err?.message || err}`;
    }
  }
  const lower = q.toLowerCase();
  const area =
    lower.includes('odhav') ? 'Odhav (GIDC / Industrial)' :
    lower.includes('ghatlodiya') ? 'Ghatlodiya (West Ahmedabad)' :
    lower.includes('bopal') ? 'Bopal / South Bopal' :
    lower.includes('sanand') ? 'Sanand Corridor' :
    'Ahmedabad / Gujarat';
  const depthMatch = lower.match(/(\d{3,4})\s*(ft|feet|f)/);
  const depthFt = depthMatch ? Number(depthMatch[1]) : 600;
  const estLow = depthFt * 380;
  const estHigh = depthFt * 620;
  return [
    `Area: ${area} • Estimated Depth: ~${depthFt} ft`,
    `Indicative Drilling + Casing Estimate: ₹${estLow.toLocaleString('en-IN')} - ₹${estHigh.toLocaleString('en-IN')} (subject to strata, 12-inch/8-inch pipe & gravel pack).`,
    `Recommended Checks: Pilot hole + electrical logging, MS/PVC slotted casing placement, air/compressor development, and yield test.`,
    `Tip: Add Gemini API key in localStorage ("dt_gemini_key") or Vercel env (VITE_GEMINI_API_KEY) for live AI replies.`
  ].join('\n');
};
return () => unsub();
  }, []);

  const syncStoreToCloud = (
    nextStore,
    nextMaint = maintenanceMode,
    nextPin = savedPin,
    nextBanks = bankProfiles
  ) => {
    setStore(nextStore);
    localStorage.setItem('drilltrack_titanium_v3', JSON.stringify(nextStore));
    setDoc(
      CLOUD_STATE_REF,
      {
        docs: nextStore.docs,
        expenses: nextStore.expenses,
        rigs: nextStore.rigs || INITIAL_RIGS,
        stock: nextStore.stock || INITIAL_STOCK,
        leads: nextStore.leads || [],
        vendors: nextStore.vendors || [],
        challans: nextStore.challans || [],
        purchases: nextStore.purchases || [],
        maintenanceMode: nextMaint,
        masterPin: nextPin,
        bankProfiles: nextBanks,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    ).catch((err) => console.error('Cloud save error:', err));
  };

  const handleUpdateMasterPin = (newPin) => {
    setSavedPin(newPin);
    localStorage.setItem('dt_master_pin_v3', newPin);
    syncStoreToCloud(store, maintenanceMode, newPin, bankProfiles);
  };

  const handleNewLeadFromPortal = (newLead) => {
    const nextStore = {
      ...store,
      leads: [newLead, ...(store.leads || [])],
    };
    syncStoreToCloud(nextStore);
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    docType: 'Invoice',
    partyName: '',
    partyGst: '',
    poNo: '',
    location: '',
    phone: '',
    chopdaPage: 'Page 08',
    scope: '8" Cement Fiber ISI Class 20 + Flushing',
    footage: '',
    receivedAmount: '',
    materialCost: '',
    rigCost: '',
    labourCost: '',
    stage: '01. ADVANCE LOCKED (30%)',
    withGst: true,
  });

  const [boqItems, setBoqItems] = useState([
    { id: 1, desc: '10" / 8" Borewell Drilling Charges', unit: 'FT', qty: 500, rate: 0 },
    { id: 2, desc: '8" Cement Fiber / UPVC Casing Pipe', unit: 'FT', qty: 250, rate: 0 },
    { id: 3, desc: 'Pea Gravel Packing & Air Compressor Flushing', unit: 'JOB', qty: 1, rate: 0 },
  ]);

  const [expForm, setExpForm] = useState({
    category: 'Pipes & Material',
    docId: '',
    title: '',
    site: '',
    amount: '',
    date: todayIso,
  });

  const [payForm, setPayForm] = useState({
    amount: '',
    mode: 'Cheque',
    refNo: '',
    bankName: '',
    date: todayIso,
    note: '',
  });

  const [vendorForm, setVendorForm] = useState({
    vendorName: '',
    itemDesc: '',
    billAmount: '',
    paidAmount: '',
    date: todayIso,
  });
  const [vendorPayAmt, setVendorPayAmt] = useState('');
  const [editingPurchaseId, setEditingPurchaseId] = useState(null);
  const [purchaseForm, setPurchaseForm] = useState({
    category: 'Pipe',
    itemName: '',
    supplierName: '',
    qty: '',
    unit: 'FT',
    rate: '',
    amount: '',
    stockId: '',
    date: todayIso,
    notes: '',
  });

  const [challanForm, setChallanForm] = useState({
    siteName: '',
    vehicleNo: '',
    stockId: 'stk-1',
    qtySent: '',
    remarks: '',
  });

  const [rigEditForm, setRigEditForm] = useState({ id: '', name: '', site: '', status: 'DRILLING LIVE', operator: '' });
  const [stockEditForm, setStockEditForm] = useState({ id: '', item: '', qty: 0, unit: 'FT' });
  const [bankEditForm, setBankEditForm] = useState(DEFAULT_BANK_DETAILS.NTC);
  const [pinChangeForm, setPinChangeForm] = useState({ oldPin: '', newPin: '', confirmPin: '' });
  const [pinChangeMsg, setPinChangeMsg] = useState('');


  if (!authenticatedCorp && !showAdminGate) {
    return (
      <ClientPortal
        isDark={isDark}
        toggleTheme={toggleTheme}
        maintenanceMode={maintenanceMode}
        onOpenAdminLogin={() => setShowAdminGate(true)}
        onNewLeadSubmit={handleNewLeadFromPortal}
      />
    );
  }

  if (!authenticatedCorp && showAdminGate) {
  return (
    <LoginGate
      isDark={isDark}
      toggleTheme={toggleTheme}
      savedPin={savedPin}
      setSavedPin={setSavedPin}
      onBackToClientPortal={() => setShowAdminGate(false)}
      onLoginSuccess={(corpCode) => {
        setAuthenticatedCorp(corpCode);
        setShowAdminGate(false);
      }}
    />
  );
}

  const corp = authenticatedCorp;
  const currentComp = (Array.isArray(COMPANIES) ? COMPANIES : []).find((c) => c.code === corp) || COMPANIES[0];
  const currentBank = bankProfiles[corp] || DEFAULT_BANK_DETAILS[corp];
  const corpDocs = store.docs.filter((d) => d.corp === corp);
  const corpInvoices = corpDocs.filter((d) => d.type === 'Invoice');
  const corpQuotes = corpDocs.filter((d) => d.type === 'Quotation');
  const corpExpenses = store.expenses.filter((e) => e.corp === corp);
  const corpPurchases = (store.purchases || []).filter((p) => p.corp === corp);
  const corpVendors = (store.vendors || []).filter((v) => v.corp === corp);
  const corpChallans = (store.challans || []).filter((c) => c.corp === corp);
  const allLeads = store.leads || [];
  const rigsList = store.rigs || INITIAL_RIGS;
  const stockList = store.stock || INITIAL_STOCK;

  const handleSavePurchase = (e) => {
    e.preventDefault();
    const qtyNum = Number(purchaseForm.qty || 0);
    const rateNum = Number(purchaseForm.rate || 0);
    const computedAmt = Number(purchaseForm.amount) > 0 ? Number(purchaseForm.amount) : qtyNum * rateNum;
    if (computedAmt <= 0) return;
    const existingItem = editingPurchaseId
      ? (store.purchases || []).find((p) => p.id === editingPurchaseId)
      : null;
    let nextStock = [...stockList];
    if (purchaseForm.stockId && qtyNum > 0) {
      const prevLinkedQty =
        existingItem && existingItem.stockId === purchaseForm.stockId ? Number(existingItem.qty || 0) : 0;
      const diffQty = qtyNum - prevLinkedQty;
      nextStock = nextStock.map((s) =>
        s.id === purchaseForm.stockId ? { ...s, qty: Math.max(0, Number(s.qty || 0) + diffQty) } : s
      );
    }
    const record = {
      id: editingPurchaseId || Date.now(),
      corp,
      category: purchaseForm.category,
      itemName: purchaseForm.itemName,
      supplierName: purchaseForm.supplierName || 'Direct Purchase',
      qty: qtyNum,
      unit: purchaseForm.unit || 'NOS',
      rate: rateNum,
      amount: computedAmt,
      stockId: purchaseForm.stockId || '',
      date: purchaseForm.date || todayIso,
      notes: purchaseForm.notes || '',
    };
    const nextPurchases = editingPurchaseId
      ? (store.purchases || []).map((p) => (p.id === editingPurchaseId ? record : p))
      : [record, ...(store.purchases || [])];
    syncStoreToCloud({ ...store, purchases: nextPurchases, stock: nextStock });
    setEditingPurchaseId(null);
    setPurchaseForm({
      category: 'Pipe',
      itemName: '',
      supplierName: '',
      qty: '',
      unit: 'FT',
      rate: '',
      amount: '',
      stockId: '',
      date: todayIso,
      notes: '',
    });
    setModal(null);
  };

  const handleDeletePurchaseWithPin = (purItem) => {
    requireMasterPin(`Delete Purchase: ${purItem.itemName}`, () => {
      let nextStock = [...stockList];
      if (purItem.stockId && Number(purItem.qty || 0) > 0) {
        nextStock = nextStock.map((s) =>
          s.id === purItem.stockId ? { ...s, qty: Math.max(0, Number(s.qty || 0) - Number(purItem.qty || 0)) } : s
        );
      }
      syncStoreToCloud({
        ...store,
        purchases: (store.purchases || []).filter((p) => p.id !== purItem.id),
        stock: nextStock,
      });
    });
  };

  const ui = {
    pageBg: isDark ? 'dt-poster-dark text-zinc-100' : 'dt-poster-light text-zinc-900',
    sidebarBg: isDark ? 'bg-[#111216] border-zinc-800' : 'bg-white border-stone-300',
    cardBg: isDark ? 'bg-[#14151A] border border-zinc-800 shadow-xl' : 'bg-white border border-stone-300/90 shadow-md',
    innerBoxBg: isDark ? 'bg-[#09090B] border border-zinc-800' : 'bg-[#F5F2EC] border border-stone-300/80',
    primaryBtn: 'bg-[#121214] hover:bg-zinc-800 text-[#F5DC8B] border border-[#C59B27]/50 font-bold shadow-sm',
    softBadge: isDark
      ? 'bg-zinc-800 text-zinc-200 border border-zinc-700'
      : 'bg-[#F5F2EC] text-zinc-800 border border-stone-300',
  };

  const getLinkedExpenseTotal = (docId) =>
    corpExpenses
      .filter((e) => String(e.docId) === String(docId))
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const getDocTotalCost = (d) =>
    Number(d.materialCost || 0) +
    Number(d.rigCost || 0) +
    Number(d.labourCost || 0) +
    getLinkedExpenseTotal(d.id);

  const getDocDue = (d) => Math.max(0, Number(d.totalAmount || 0) - Number(d.receivedAmount || 0));
  const getDocSettled = (d) => Number(d.totalAmount || 0) > 0 && getDocDue(d) <= 0;
  const getDocStageLabel = (d) => {
    if (getDocSettled(d)) return 'SETTLED IN FULL';
    if (d.stage === 'PAID IN FULL') return '04. FINAL BILLING DUE';
    return d.stage || '04. FINAL BILLING DUE';
  };

  const totalBilled = corpDocs.reduce((s, d) => s + Number(d.totalAmount || 0), 0);
  const totalReceived = corpDocs.reduce((s, d) => s + Number(d.receivedAmount || 0), 0);
  const totalDue = corpDocs.reduce((s, d) => s + getDocDue(d), 0);
  const totalFootage = corpDocs.reduce((s, d) => s + Number(d.footage || 0), 0);
  const collectionPercent = totalBilled > 0 ? Math.min(100, Math.round((totalReceived / totalBilled) * 100)) : 0;

  const todayBilled = corpDocs
    .filter((d) => d.date === todayIso && d.type === 'Invoice')
    .reduce((s, d) => s + Number(d.totalAmount || 0), 0);
  const todayCollected = corpDocs.reduce((sum, d) => {
    const pList = Array.isArray(d.payments) ? d.payments : [];
    const todayP = pList
      .filter((p) => p.date === todayIso)
      .reduce((ps, p) => ps + Number(p.amount || 0), 0);
    return sum + todayP;
  }, 0);
  const todayExpense = corpExpenses
    .filter((e) => e.date === todayIso)
    .reduce((s, e) => s + Number(e.amount || 0), 0);

  const groupTotalBilled = store.docs.reduce((s, d) => s + Number(d.totalAmount || 0), 0);
  const groupTotalDue = store.docs.reduce((s, d) => s + getDocDue(d), 0);

  const docDirectCost = corpDocs.reduce(
    (s, d) => s + Number(d.materialCost || 0) + Number(d.rigCost || 0) + Number(d.labourCost || 0),
    0
  );
  const extraCost = corpExpenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const totalExpensesAll = docDirectCost + extraCost;
  const netProfit = totalBilled - totalExpensesAll;
  const profitMargin = totalBilled > 0 ? ((netProfit / totalBilled) * 100).toFixed(1) : '100.0';
  const pendingAccountsCount = corpDocs.filter((d) => getDocDue(d) > 0).length;

  const partyMap = {};
  corpDocs.forEach((d) => {
    const key = (d.partyName || 'UNKNOWN PARTY').trim().toUpperCase();
    if (!partyMap[key]) {
      partyMap[key] = {
        partyName: d.partyName,
        sites: new Set(),
        totalBilled: 0,
        totalPaid: 0,
        totalDue: 0,
        totalFootage: 0,
        docCount: 0,
        latestDoc: d,
      };
    }
    partyMap[key].sites.add(d.location);
    partyMap[key].totalBilled += Number(d.totalAmount || 0);
    partyMap[key].totalPaid += Number(d.receivedAmount || 0);
    partyMap[key].totalDue += getDocDue(d);
    partyMap[key].totalFootage += Number(d.footage || 0);
    partyMap[key].docCount += 1;
  });
  const partySummaries = Object.values(partyMap).filter((p) =>
    p.partyName.toLowerCase().includes(search.toLowerCase())
  );

  const filterBySearch = (list) =>
    list.filter((d) => {
      const q = search.toLowerCase();
      return (
        d.partyName.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.refNo.toLowerCase().includes(q) ||
        (d.chopdaPage || '').toLowerCase().includes(q)
      );
    });

  const updateBoqRow = (id, field, value) => {
    setBoqItems((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const addBoqRow = () => {
    setBoqItems((prev) => [
      ...prev,
      { id: Date.now(), desc: 'Slotted Strainer Pipe / Gravel / Flushing', unit: 'FT', qty: 100, rate: 0 },
    ]);
  };

  const removeBoqRow = (id) => {
    if (boqItems.length <= 1) return;
    setBoqItems((prev) => prev.filter((row) => row.id !== id));
  };

  const boqSubTotal = boqItems.reduce((s, r) => s + Number(r.qty || 0) * Number(r.rate || 0), 0);
  const boqGrandTotal =
    Boolean(currentComp?.hasGst) && form.withGst ? Math.round(boqSubTotal * 1.18) : Math.round(boqSubTotal);

  const openCreateModal = (type, prefill = null) => {
    setEditingDocId(null);
    setForm({
      docType: type,
      partyName: prefill?.clientName || '',
      partyGst: '',
      poNo: '',
      location: prefill?.clientSite || '',
      phone: prefill?.clientPhone || '',
      chopdaPage: `Page ${String(corpDocs.length + 1).padStart(2, '0')}`,
      scope: prefill?.pipeType || '8" Cement Fiber ISI Class 20 + Flushing',
      footage: '',
      receivedAmount: '',
      materialCost: '',
      rigCost: '',
      labourCost: '',
      stage: type === 'Quotation' ? 'QUOTATION SENT' : '01. ADVANCE LOCKED (30%)',
      withGst: Boolean(currentComp?.hasGst),
    });
    setBoqItems([
      { id: 1, desc: '10" / 8" Borewell Drilling Charges', unit: 'FT', qty: 500, rate: 0 },
      { id: 2, desc: prefill?.pipeType || '8" Cement Fiber / UPVC Casing Pipe', unit: 'FT', qty: 250, rate: 0 },
      { id: 3, desc: 'Pea Gravel Packing & Air Compressor Flushing', unit: 'JOB', qty: 1, rate: 0 },
    ]);
    setModal(type);
  };

  const openEditModalWithPin = (docItem) => {
    requireMasterPin(`Edit Record: ${docItem.partyName}`, () => {
      setEditingDocId(docItem.id);
      setForm({
        docType: docItem.type || 'Invoice',
        partyName: docItem.partyName || '',
        partyGst: docItem.partyGst || '',
        poNo: docItem.poNo || '',
        location: docItem.location || '',
        phone: docItem.phone || '',
        chopdaPage: docItem.chopdaPage || 'Page 01',
        scope: docItem.scope || '',
        footage: docItem.footage || '',
        receivedAmount: docItem.receivedAmount || '',
        materialCost: docItem.materialCost || '',
        rigCost: docItem.rigCost || '',
        labourCost: docItem.labourCost || '',
        stage: docItem.stage === 'PAID IN FULL' ? '04. FINAL BILLING DUE' : (docItem.stage || '01. ADVANCE LOCKED (30%)'),
        withGst: docItem.withGst !== undefined ? docItem.withGst : Boolean(currentComp?.hasGst),
      });
      setBoqItems(
        docItem.boqItems && docItem.boqItems.length > 0
          ? docItem.boqItems
          : [{ id: 1, desc: docItem.scope || 'Borewell Drilling', unit: 'FT', qty: Number(docItem.footage || 0), rate: Number(docItem.rate || 0) }]
      );
      setModal('EditDoc');
    });
  };

  const handleQuickMarkPaidWithPin = (docItem) => {
    const due = getDocDue(docItem);
    if (due <= 0) return;
    requireMasterPin(`Mark Bill Paid in Full (?${due.toLocaleString('en-IN')}): ${docItem.partyName}`, () => {
      const paymentEntry = {
        id: Date.now(),
        amount: due,
        mode: 'Settled in Full',
        refNo: docItem.refNo,
        bankName: currentBank.bankName,
        date: todayIso,
      };
      const nextStore = {
        ...store,
        docs: store.docs.map((d) =>
          d.id === docItem.id ? {
                ...d,
                receivedAmount: Number(d.totalAmount),
                stage: 'PAID IN FULL',
                payments: [paymentEntry, ...(Array.isArray(d.payments) ? d.payments : [])],
              }
            : d
        ),
      };
      syncStoreToCloud(nextStore);
    });
  };

  const convertQuoteToBillWithPin = (quoteDoc) => {
    requireMasterPin(`Convert Quotation to Official Bill: ${quoteDoc.partyName}`, () => {
      const nextNum = String(corpDocs.filter((d) => d.type === 'Invoice').length + 1).padStart(3, '0');
      const nowDate = new Date().toISOString().split('T')[0];
      const convertedBill = {
        ...quoteDoc,
        id: Date.now(),
        type: 'Invoice',
        refNo: `2026-27/${nextNum}`,
        date: nowDate,
        stage: '01. ADVANCE LOCKED (30%)',
        lastEdited: `Converted from ${quoteDoc.refNo}`,
      };
      const nextStore = { ...store, docs: [convertedBill, ...store.docs] };
      syncStoreToCloud(nextStore);
      setActiveNav('bills');
    });
  };

  const handleSaveDoc = (e) => {
    e.preventDefault();
    const derivedFootage = Number(form.footage) || Number(boqItems[0]?.qty || 0);
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const nowDate = new Date().toISOString().split('T')[0];

    const isSettledNow = Number(form.receivedAmount || 0) >= boqGrandTotal && boqGrandTotal > 0;
    const finalStage = isSettledNow ? 'PAID IN FULL' : form.stage;

    let nextStore;
    if (modal === 'EditDoc' && editingDocId) {
      nextStore = {
        ...store,
        docs: store.docs.map((d) =>
          d.id === editingDocId ? {
                ...d,
                type: form.docType,
                partyName: form.partyName,
                partyGst: form.partyGst,
                poNo: form.poNo,
                location: form.location,
                phone: form.phone,
                chopdaPage: form.chopdaPage,
                scope: form.scope,
                footage: derivedFootage,
                receivedAmount: Number(form.receivedAmount || 0),
                materialCost: Number(form.materialCost || 0),
                rigCost: Number(form.rigCost || 0),
                labourCost: Number(form.labourCost || 0),
                stage: finalStage,
                withGst: form.withGst,
                totalAmount: boqGrandTotal,
                boqItems: [...boqItems],
                lastEdited: `${nowDate} ${nowTime}`,
              }
            : d
        ),
      };
    } else {
      const nextNum = String(corpDocs.length + 1).padStart(3, '0');
      const initPaid = Number(form.receivedAmount || 0);
      const newDoc = {
        id: Date.now(),
        corp,
        type: form.docType,
        refNo: `${corp}/${nextNum}`,
        date: nowDate,
        partyName: form.partyName,
        partyGst: form.partyGst,
        poNo: form.poNo,
        location: form.location,
        phone: form.phone,
        chopdaPage: form.chopdaPage,
        scope: form.scope,
        footage: derivedFootage,
        receivedAmount: initPaid,
        payments:
          initPaid > 0
            ? [{ id: Date.now(), amount: initPaid, mode: 'Initial Advance', refNo: '-', bankName: '-', date: nowDate }]
            : [],
        materialCost: Number(form.materialCost || 0),
        rigCost: Number(form.rigCost || 0),
        labourCost: Number(form.labourCost || 0),
        stage: finalStage,
        withGst: form.withGst,
        totalAmount: boqGrandTotal,
        boqItems: [...boqItems],
      };
      nextStore = { ...store, docs: [newDoc, ...store.docs] };
    }

    syncStoreToCloud(nextStore);
    setEditingDocId(null);
    setModal(null);
    setActiveNav(form.docType === 'Quotation' ? 'quotes' : 'bills');
  };

  const handleRecordPayment = (e) => {
    e.preventDefault();
    if (!selectedDoc) return;
    const added = Number(payForm.amount || 0);
    if (added <= 0) return;

    const newPaymentEntry = {
      id: Date.now(),
      amount: added,
      mode: payForm.mode,
      refNo: payForm.refNo || 'N/A',
      bankName: payForm.bankName || '',
      date: payForm.date || todayIso,
      note: payForm.note || '',
    };

    const nextStore = {
      ...store,
      docs: store.docs.map((d) => {
        if (d.id !== selectedDoc.id) return d;
        const newRec = Number(d.receivedAmount || 0) + added;
        const newStage = newRec >= Number(d.totalAmount) ? 'PAID IN FULL' : d.stage;
        const existingPayments = Array.isArray(d.payments) ? d.payments : [];
        return {
          ...d,
          receivedAmount: newRec,
          stage: newStage,
          payments: [newPaymentEntry, ...existingPayments],
        };
      }),
    };

    syncStoreToCloud(nextStore);
    setPayForm({ amount: '', mode: 'Cheque', refNo: '', bankName: '', date: todayIso, note: '' });
    setModal(null);
  };

  const handleDeletePaymentEntryWithPin = (docItem, paymentId) => {
    requireMasterPin(`Delete Payment Entry from ${docItem.partyName}`, () => {
      const nextStore = {
        ...store,
        docs: store.docs.map((d) => {
          if (d.id !== docItem.id) return d;
          const updatedPayments = (d.payments || []).filter((p) => p.id !== paymentId);
          const recalculatedRec = updatedPayments.reduce((s, p) => s + Number(p.amount || 0), 0);
          return {
            ...d,
            payments: updatedPayments,
            receivedAmount: recalculatedRec,
            stage: recalculatedRec >= Number(d.totalAmount) ? 'PAID IN FULL' : '04. FINAL BILLING DUE',
          };
        }),
      };
      syncStoreToCloud(nextStore);
      const refreshedDoc = (Array.isArray(nextStore?.docs) ? nextStore.docs : []).find((d) => d.id === docItem.id);
      setSelectedDoc(refreshedDoc || null);
    });
  };

  const handleSaveExpense = (e) => {
    e.preventDefault();
    const linkedDoc = (Array.isArray(corpDocs) ? corpDocs : []).find((d) => String(d.id) === String(expForm.docId));
    const siteLabel = linkedDoc ? `${linkedDoc.partyName} (${linkedDoc.location})` : expForm.site || 'General Site';

    let nextStore;
    if (editingExpId) {
      nextStore = {
        ...store,
        expenses: store.expenses.map((item) =>
          item.id === editingExpId ? { ...item, ...expForm, site: siteLabel } : item
        ),
      };
    } else {
      const newExp = { id: Date.now(), corp, ...expForm, site: siteLabel };
      nextStore = { ...store, expenses: [newExp, ...store.expenses] };
    }

    syncStoreToCloud(nextStore);
    setEditingExpId(null);
    setExpForm({ category: 'Pipes & Material', docId: '', title: '', site: '', amount: '', date: todayIso });
    setModal(null);
  };

  const handleEditExpenseWithPin = (expItem) => {
    requireMasterPin(`Edit Expense: ${expItem.title}`, () => {
      setEditingExpId(expItem.id);
      setExpForm({
        category: expItem.category,
        docId: expItem.docId || '',
        title: expItem.title,
        site: expItem.site,
        amount: expItem.amount,
        date: expItem.date || todayIso,
      });
      setModal('Expense');
    });
  };

  const handleDeleteExpenseWithPin = (expItem) => {
    requireMasterPin(`Delete Expense: ${expItem.title}`, () => {
      const nextStore = { ...store, expenses: store.expenses.filter((e) => e.id !== expItem.id) };
      syncStoreToCloud(nextStore);
    });
  };

  const handleDeleteDocWithPin = (docItem) => {
    requireMasterPin(`Delete Record: ${docItem.partyName}`, () => {
      const nextStore = { ...store, docs: store.docs.filter((d) => d.id !== docItem.id) };
      syncStoreToCloud(nextStore);
    });
  };

  const handleSaveVendorEntry = (e) => {
    e.preventDefault();
    const newVendor = {
      id: Date.now(),
      corp,
      vendorName: vendorForm.vendorName,
      itemDesc: vendorForm.itemDesc,
      billAmount: Number(vendorForm.billAmount || 0),
      paidAmount: Number(vendorForm.paidAmount || 0),
      date: vendorForm.date || todayIso,
    };
    syncStoreToCloud({ ...store, vendors: [newVendor, ...(store.vendors || [])] });
    setVendorForm({ vendorName: '', itemDesc: '', billAmount: '', paidAmount: '', date: todayIso });
    setModal(null);
  };

  const handlePayVendorSubmit = (e) => {
    e.preventDefault();
    if (!selectedVendor) return;
    const addPay = Number(vendorPayAmt || 0);
    if (addPay <= 0) return;
    const updated = (store.vendors || []).map((v) =>
      v.id === selectedVendor.id ? { ...v, paidAmount: Number(v.paidAmount || 0) + addPay } : v
    );
    syncStoreToCloud({ ...store, vendors: updated });
    setVendorPayAmt('');
    setModal(null);
  };

  const handleCreateChallan = (e) => {
    e.preventDefault();
    const stk = (Array.isArray(stockList) ? stockList : []).find((s) => s.id === challanForm.stockId) || stockList[0];
    const qtyNum = Number(challanForm.qtySent || 0);
    if (qtyNum <= 0) return;

    const newChallan = {
      id: Date.now(),
      corp,
      challanNo: `DC-${String((store.challans || []).length + 1).padStart(3, '0')}`,
      siteName: challanForm.siteName,
      vehicleNo: challanForm.vehicleNo || 'Tempo / Truck',
      itemName: stk.item,
      unit: stk.unit,
      qtySent: qtyNum,
      remarks: challanForm.remarks,
      date: todayIso,
    };

    const nextStock = stockList.map((s) =>
      s.id === stk.id ? { ...s, qty: Math.max(0, Number(s.qty || 0) - qtyNum) } : s
    );

    syncStoreToCloud({
      ...store,
      stock: nextStock,
      challans: [newChallan, ...(store.challans || [])],
    });
    setChallanForm({ siteName: '', vehicleNo: '', stockId: 'stk-1', qtySent: '', remarks: '' });
    setModal(null);
  };

  const shareChallanWhatsApp = (ch) => {
    const msg = `*MATERIAL DELIVERY CHALLAN � ${(currentComp?.name || "Narnarayan Tubewell Company")}*%0A*Challan No:* ${ch.challanNo} (${ch.date})%0A*Site Destination:* ${ch.siteName}%0A*Material Dispatched:* ${ch.itemName}%0A*Quantity:* ${ch.qtySent} ${ch.unit}%0A*Vehicle No:* ${ch.vehicleNo}%0A*Authorized By:* ${currentBank.signatory}`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const downloadGstr1Csv = () => {
    const gstInvoices = corpInvoices.filter((d) => Boolean(currentComp?.hasGst) && d.withGst !== false);
    const headers = ['Invoice No', 'Date', 'Party Name', 'Party GSTIN', 'Site Location', 'Taxable Value', 'CGST (9%)', 'SGST (9%)', 'Grand Total'];
    const rows = gstInvoices.map((inv) => {
      const grand = Number(inv.totalAmount || 0);
      const taxable = Math.round(grand / 1.18);
      const halfTax = Math.round((grand - taxable) / 2);
      return [
        inv.refNo,
        inv.date,
        `"${(inv.partyName || '').replace(/"/g, '""')}"`,
        inv.partyGst || 'URP',
        `"${(inv.location || '').replace(/"/g, '""')}"`,
        taxable,
        halfTax,
        halfTax,
        grand,
      ].join(',');
    });
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${corp}_GSTR1_CA_Statement_${todayIso}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveRigUpdate = (e) => {
    e.preventDefault();
    const updatedRigs = rigsList.map((r) => (r.id === rigEditForm.id ? { ...r, ...rigEditForm } : r));
    syncStoreToCloud({ ...store, rigs: updatedRigs });
    setModal(null);
  };

  const handleSaveStockUpdate = (e) => {
    e.preventDefault();
    const updatedStock = stockList.map((s) =>
      s.id === stockEditForm.id ? { ...s, qty: Math.max(0, Number(stockEditForm.qty || 0)) } : s
    );
    syncStoreToCloud({ ...store, stock: updatedStock });
    setModal(null);
  };

  const toggleMaintenanceWithPin = () => {
    requireMasterPin(
      maintenanceMode ? 'Set Website LIVE for Clients' : 'Switch Website to Maintenance Mode',
      () => {
        const next = !maintenanceMode;
        setMaintenanceMode(next);
        localStorage.setItem('dt_maintenance_mode', String(next));
        syncStoreToCloud(store, next, savedPin, bankProfiles);
      }
    );
  };

  const openBankEditorWithPin = () => {
    requireMasterPin(`Edit Bank / UPI Details (${currentComp.shortName})`, () => {
      setBankEditForm({ ...currentBank });
      setModal('EditBank');
    });
  };

  const handleSaveBankDetails = (e) => {
    e.preventDefault();
    const nextBanks = { ...bankProfiles, [corp]: { ...bankEditForm } };
    setBankProfiles(nextBanks);
    localStorage.setItem('dt_bank_profiles_v1', JSON.stringify(nextBanks));
    syncStoreToCloud(store, maintenanceMode, savedPin, nextBanks);
    setModal('BankQR');
  };

  const handleAdminPinChange = (e) => {
    e.preventDefault();
    if (pinChangeForm.oldPin !== savedPin) {
      setPinChangeMsg('બંને નવા PIN મળતા નથી.');
      return;
    }
    if (!/^\d{4}$/.test(pinChangeForm.newPin)) {
      setPinChangeMsg('બંને નવા PIN મળતા નથી.');
      return;
    }
    if (pinChangeForm.newPin !== pinChangeForm.confirmPin) {
      setPinChangeMsg('બંને નવા PIN મળતા નથી.');
      return;
    }
    handleUpdateMasterPin(pinChangeForm.newPin);
    setPinChangeForm({ oldPin: '', newPin: '', confirmPin: '' });
    setPinChangeMsg('બંને નવા PIN મળતા નથી.');
  };

  const sendWhatsAppReminder = (docItem) => {
    const due = getDocDue(docItem);
    const upiText = currentBank.upiId ? `%0A*UPI ID:* ${currentBank.upiId}` : '';
    const msg = `*Payment Reminder � ${(currentComp?.name || "Narnarayan Tubewell Company")}*%0ANamaste *${docItem.partyName}*,%0ARegarding Site: *${docItem.location}* (Ref: ${docItem.refNo})%0A*Total Billed:* ?${Number(docItem.totalAmount).toLocaleString('en-IN')}%0A*Received:* ?${Number(docItem.receivedAmount || 0).toLocaleString('en-IN')}%0A*Pending Balance Due:* ?${due.toLocaleString('en-IN')}%0A%0A*Bank Details for RTGS/NEFT:*%0AA/c Name: ${currentBank.accountName}%0ABank: ${currentBank.bankName}%0AA/c No: ${currentBank.accountNo}%0AIFSC: ${currentBank.ifsc}${upiText}`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify({ ...store, bankProfiles }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DrillTrack_Backup_${todayIso}.json`;
    a.click();
  };

  const importBackup = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        requireMasterPin('Restore Backup Data to Cloud', () => {
          const nextStore = {
            docs: parsed.docs || [],
            expenses: parsed.expenses || [],
            rigs: parsed.rigs || INITIAL_RIGS,
            stock: parsed.stock || INITIAL_STOCK,
            leads: parsed.leads || [],
            vendors: parsed.vendors || [],
            challans: parsed.challans || [],
            purchases: parsed.purchases || [],
          };
          const nextBanks = parsed.bankProfiles ? { ...bankProfiles, ...parsed.bankProfiles } : bankProfiles;
          setBankProfiles(nextBanks);
          syncStoreToCloud(nextStore, maintenanceMode, savedPin, nextBanks);
          alert('Data restored and synced to Cloud!');
        });
      } catch {
        alert('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  const studioItems =
    studioDoc?.boqItems && studioDoc.boqItems.length > 0
      ? studioDoc.boqItems
      : studioDoc
      ? [{ id: 1, desc: studioDoc.scope || 'Tube Well Drilling & Casing Installation', unit: 'FT', qty: Number(studioDoc.footage || 0), rate: Number(studioDoc.rate || 0) }]
      : [];
  const studioSubTotal = studioItems.reduce((sum, it) => sum + Number(it.qty || 0) * Number(it.rate || 0), 0);
  const studioApplyGst = Boolean(currentComp?.hasGst) && studioDoc?.withGst !== false;
  const studioCgst = studioApplyGst ? Math.round(studioSubTotal * 0.09) : 0;
  const studioSgst = studioApplyGst ? Math.round(studioSubTotal * 0.09) : 0;
  const studioGrandTotal = studioSubTotal + studioCgst + studioSgst;
  const studioReceived = Number(studioDoc?.receivedAmount || 0);
  const studioDue = Math.max(0, studioGrandTotal - studioReceived);
  const studioDepth = Number(studioDoc?.footage || 600);
  const studioCasingDepth = Math.round(studioDepth * 0.55);
  const studioStrainerEnd = Math.round(studioDepth * 0.88);
  const studioWaterLevel = Math.round(studioDepth * 0.35);
  const recommendedPumpHp = studioDepth >= 800 ? '15 HP / 20 Stage KSB Submersible' : studioDepth >= 550 ? '10 HP / 14 Stage KSB Submersible' : '7.5 HP / 10 Stage Submersible';

  const getUpiQrUrl = (amount = 0, note = 'Borewell Payment') => {
    if (!currentBank.upiId) return '';
    const upiLink = `upi://pay?pa=${currentBank.upiId}&pn=${encodeURIComponent(
      currentBank.accountName
    )}${amount > 0 ? `&am=${amount}` : ''}&cu=INR&tn=${encodeURIComponent(note)}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiLink)}`;
  };

  const shareStudioWhatsApp = () => {
    if (!studioDoc) return;
    const gstText = studioApplyGst ? `%0AGSTIN: ${currentComp.gst} (18% GST Incl.)` : '';
    const bankText = `%0A*Bank:* ${currentBank.bankName} | A/c: ${currentBank.accountNo} | IFSC: ${currentBank.ifsc}`;
    const upiText = currentBank.upiId ? `%0A*UPI ID:* ${currentBank.upiId}` : '';
    const msg = `*${(currentComp?.name || "Narnarayan Tubewell Company")}*${gstText}%0ADoc: ${studioDoc.type.toUpperCase()} (${studioDoc.refNo})%0AParty: ${studioDoc.partyName}%0ASite: ${studioDoc.location}%0ATotal Depth: ${studioDepth} FT%0AGrand Total: ?${studioGrandTotal.toLocaleString('en-IN')}%0AReceived: ?${studioReceived.toLocaleString('en-IN')}%0ABalance Due: ?${studioDue.toLocaleString('en-IN')}${bankText}${upiText}`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const shareBankDetailsWhatsApp = () => {
    const upiLine = currentBank.upiId ? `%0A*UPI ID:* ${currentBank.upiId}` : '';
    const gstLine = Boolean(currentComp?.hasGst) ? `%0A*GSTIN:* ${currentComp.gst}` : '';
    const msg = `*${currentBank.accountName}*${gstLine}%0A*Bank:* ${currentBank.bankName}%0A*A/c No:* ${currentBank.accountNo}%0A*IFSC Code:* ${currentBank.ifsc}%0A*Branch:* ${currentBank.branch}${upiLine}`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3, count: 3 },
    { id: 'bills', label: 'Bills', icon: FileText, count: corpInvoices.length },
    { id: 'quotes', label: 'Quotations', icon: FileSpreadsheet, count: corpQuotes.length },
    { id: 'leads', label: 'Leads & AI', icon: Inbox, count: allLeads.length },
    { id: 'parties', label: 'Party Ledger', icon: Users, count: partySummaries.length },
    { id: 'vendors', label: 'Vendors', icon: Building2, count: corpVendors.length },
    { id: 'purchases', label: 'Purchases', icon: ClipboardList, count: corpPurchases.length },
    { id: 'rigs', label: 'Rigs & Stock', icon: Truck, count: rigsList.length },
  ];

  const renderDocCardsGrid = (itemsList, emptyLabel) => {
    const filtered = filterBySearch(itemsList);
    if (filtered.length === 0) {
      return (
        <div className={`rounded-3xl p-10 text-center text-xs text-zinc-400 ${ui.cardBg}`}>
          {emptyLabel}
        </div>
      );
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((docItem) => {
          const due = getDocDue(docItem);
          const siteCost = getDocTotalCost(docItem);
          const siteProfit = Number(docItem.totalAmount) - siteCost;
          const isPaid = getDocSettled(docItem);
          const stageBadgeText = getDocStageLabel(docItem);
          const paymentCount = Array.isArray(docItem.payments) ? docItem.payments.length : 0;
          const paidRatio =
            Number(docItem.totalAmount) > 0
              ? Math.min(100, Math.round((Number(docItem.receivedAmount || 0) / Number(docItem.totalAmount)) * 100))
              : 0;

          return (
            <div key={docItem.id} className={`rounded-3xl p-5 space-y-4 transition duration-200 ${ui.cardBg}`}>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-mono-num font-bold px-2.5 py-1 rounded-lg ${
                    isPaid
                      ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/25'
                      : ui.softBadge
                  }`}
                >
                  {stageBadgeText}
                </span>
                <span className="text-[11px] font-mono-num text-zinc-400">
                  {docItem.refNo} � {docItem.chopdaPage || 'Page 01'}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-base uppercase tracking-tight">
                  {docItem.partyName}
                </h3>
                <div className="flex items-center justify-between text-xs text-zinc-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span>{docItem.location}</span>
                  </span>
                  <span className="text-[10px] font-mono-num shrink-0">{docItem.date}</span>
                </div>
                {docItem.partyGst && (
                  <p className="text-[10px] font-mono-num text-[#B88E28] mt-1">Party GSTIN: {docItem.partyGst}</p>
                )}
              </div>

              <div className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs ${ui.innerBoxBg}`}>
                <span className="truncate pr-2 font-medium">{docItem.scope}</span>
                {Number(docItem.footage) > 0 && (
                  <span className="font-mono-num font-extrabold shrink-0">
                    {docItem.footage} FT
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono-num text-zinc-400">
                  <span>Payment Progress</span>
                  <span className="font-bold">{paidRatio}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-500/15 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${isPaid ? 'bg-emerald-500' : 'bg-[#C59B27]'}`}
                    style={{ width: `${paidRatio}%` }}
                  />
                </div>
              </div>

              <div className={`grid grid-cols-3 gap-2 p-3 rounded-xl text-[11px] ${ui.innerBoxBg}`}>
                <div>
                  <span className="text-zinc-400 block text-[10px]">Gross Bill</span>
                  <span className="font-mono-num font-bold"> ? {Number(docItem.totalAmount).toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400 block text-[10px]">Site Cost</span>
                  <span className="font-mono-num font-bold text-zinc-400"> ? {siteCost.toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400 block text-[10px]">Net Profit</span>
                  <span className="font-mono-num font-bold text-emerald-500"> ? {siteProfit.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className={`flex flex-wrap items-center justify-between gap-2 pt-3 border-t ${isDark ? 'border-zinc-800' : 'border-stone-300'}`}>
                <div>
                  <p className="text-sm font-extrabold font-mono-num"> ? {Number(docItem.totalAmount).toLocaleString('en-IN')}
                  </p>
                  <p className={`text-[11px] font-bold font-mono-num ${isPaid ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {isPaid ? 'Due: ₹0' : `Due: ?${due.toLocaleString('en-IN')}`}
                  </p>
                </div>

                <div className="flex items-center flex-wrap gap-1.5">
                  <button
                    onClick={() => openEditModalWithPin(docItem)}
                    title="Edit Bill / Items"
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${ui.innerBoxBg}`}
                  >
                    <Edit3 className="w-3 h-3 text-zinc-400" />
                    <span>Edit</span>
                  </button>

                  {docItem.type === 'Quotation' && (
                    <button
                      onClick={() => convertQuoteToBillWithPin(docItem)}
                      title="Convert Quotation to Official Bill"
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${ui.softBadge}`}
                    >
                      <ArrowRightLeft className="w-3 h-3" />
                      <span>To Bill</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setSelectedDoc(docItem);
                      setModal('Ledger');
                    }}
                    title="Payment History"
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${ui.innerBoxBg}`}
                  >
                    <Receipt className="w-3 h-3 text-emerald-500" />
                    <span className="font-mono-num">Ledger ({paymentCount})</span>
                  </button>

                  <button
                    onClick={() => {
                      setStudioDoc(docItem);
                      setStudioTab('A4_DOC');
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${ui.innerBoxBg}`}
                  >
                    <FileCheck2 className="w-3 h-3 text-zinc-400" />
                    <span>A4</span>
                  </button>

                  {!isPaid && (
                    <>
                      <button
                        onClick={() => handleQuickMarkPaidWithPin(docItem)}
                        title="One-Click Mark Paid in Full"
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 hover:bg-emerald-500"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>Mark Paid</span>
                      </button>

                      <button
                        onClick={() =>
                          requireMasterPin(`Record Partial Payment: ${docItem.partyName}`, () => {
                            setSelectedDoc(docItem);
                            setModal('Payment');
                          })
                        }
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${ui.innerBoxBg}`}
                      >
                        + Part Pay
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => handleDeleteDocWithPin(docItem)}
                    title="Delete Record"
                    className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`min-h-screen flex overflow-x-hidden transition-colors duration-200 pb-16 lg:pb-0 ${ui.pageBg}`}>
      <aside className={`hidden lg:flex w-72 border-r flex-col justify-between p-4 shrink-0 print:hidden ${ui.sidebarBg}`}>
        <div className="space-y-5">
          <div className="flex items-center space-x-3 px-1 pt-1">
            <BrandLogo size="md" />
            <div>
              <span className="font-display font-extrabold text-lg tracking-tight block">DRILLTRACK</span>
              <p className="text-[11px] text-zinc-400 flex items-center gap-1">
                <Cloud className={`w-3 h-3 ${cloudSynced ? 'text-emerald-500' : 'text-zinc-400'}`} />
                <span>{cloudSynced ? 'DB & Cloud Saved' : 'Syncing DB...'}</span>
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setSwitcherOpen(!switcherOpen)}
              className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition ${ui.innerBoxBg}`}
            >
              <div className="flex items-center space-x-3 min-w-0 pr-2">
                <CompanyLogo code={corp} size="sm" />
                <div className="min-w-0">
                  <p className="font-mono-num font-extrabold text-xs text-[#B88E28]">{corp}</p>
                  <p className="font-display font-bold text-xs leading-tight mt-0.5 truncate">
                    {(currentComp?.name || "Narnarayan Tubewell Company")}
                  </p>
                  <p className="text-[10px] font-mono-num text-zinc-400 truncate mt-0.5">
                    {Boolean(currentComp?.hasGst) ? currentComp.gst : (currentComp?.badge || "ERP")}
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform ${switcherOpen ? 'rotate-180' : ''}`} />
            </button>

            {switcherOpen && (
              <div className={`absolute left-0 right-0 mt-1.5 rounded-2xl p-1.5 shadow-xl z-50 space-y-1 border ${ui.cardBg}`}>
                {COMPANIES.map((c) => {
                  const active = c.code === corp;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setAuthenticatedCorp(c.code);
                        setSwitcherOpen(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-xl transition flex items-center justify-between ${
                        active ? (isDark ? 'bg-zinc-800' : 'bg-[#F5F2EC]') : 'hover:bg-zinc-500/10'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <CompanyLogo code={c.code} size="sm" />
                        <div className="min-w-0">
                          <p className="font-mono-num text-[10px] font-extrabold text-[#B88E28]">{c.code}</p>
                          <p className="text-xs font-bold leading-tight truncate">{c.name}</p>
                          <p className="text-[10px] font-mono-num text-zinc-400 truncate">
                            {c.hasGst ? `GST: ${c.gst}` : c.badge}
                          </p>
                        </div>
                      </div>
                      {active && <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                    active
                      ? ui.primaryBtn
                      : isDark
                      ? 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
                      : 'text-zinc-600 hover:bg-[#F5F2EC] hover:text-zinc-900'
                  }`}
                >
                  <span className="flex items-center space-x-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-mono-num font-bold ${
                      active ? 'bg-white/15 text-[#F5DC8B]' : 'bg-zinc-500/15 text-zinc-400'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className={`p-3.5 rounded-2xl space-y-2 text-[11px] ${ui.innerBoxBg}`}>
            <p className="text-[9px] font-mono-num font-bold uppercase tracking-wider text-zinc-400">
              GROUP TOTAL (NTC + STC + GTC)
            </p>
            <div className="flex justify-between">
              <span className="text-zinc-400">Total Billed</span>
              <span className="font-mono-num font-bold">₹{groupTotalBilled.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Total Due</span>
              <span className={`font-mono-num font-bold ${groupTotalDue > 0 ? 'text-rose-500' : 'text-emerald-500'}`}> ? {groupTotalDue.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        <div className={`pt-4 border-t space-y-2 ${isDark ? 'border-zinc-800' : 'border-stone-300'}`}>
          <div className={`px-3 py-2.5 rounded-xl flex items-center justify-between ${ui.innerBoxBg}`}>
            <div className="flex items-center space-x-2.5">
              <Award className="w-4 h-4 shrink-0 text-[#B88E28]" />
              <div>
                <p className="text-[9px] font-mono-num font-bold uppercase tracking-wider text-zinc-400">
                  AUTHORITY ({corp})
                </p>
                <p className="font-display font-bold text-xs">{currentBank.signatory || 'Pratham Patel'}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setPinChangeMsg('');
                setModal('PinSettings');
              }}
              title="Change Master PIN"
              className="p-1.5 rounded-lg hover:bg-zinc-500/15 text-zinc-400"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => {
              setAuthenticatedCorp(null);
              setShowAdminGate(false);
            }}
            className="w-full flex items-center justify-center space-x-2 py-2 rounded-xl border border-zinc-500/25 hover:bg-zinc-500/10 text-xs font-semibold transition"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock &amp; Exit to Portal</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={exportBackup}
              className={`flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-xl text-xs font-semibold transition ${ui.innerBoxBg}`}
            >
              <Download className="w-3.5 h-3.5 text-emerald-500" />
              <span>Backup</span>
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className={`flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-xl text-xs font-semibold transition ${ui.innerBoxBg}`}
            >
              <Upload className="w-3.5 h-3.5 text-[#B88E28]" />
              <span>Restore</span>
            </button>
            <input ref={fileRef} type="file" accept=".json" onChange={importBackup} className="hidden" />
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col justify-between overflow-x-hidden print:hidden">
        <div>
          <header className={`min-h-16 border-b px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5 ${ui.sidebarBg}`}>
            <div className="flex items-center space-x-2 lg:hidden">
              <CompanyLogo code={corp} size="sm" />
              <select
                value={corp}
                onChange={(e) => setAuthenticatedCorp(e.target.value)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold ${ui.innerBoxBg}`}
              >
                {COMPANIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} � {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search party, site, chopda..."
                className={`w-full rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none ${ui.innerBoxBg}`}
              />
            </div>

            <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
              <button
                onClick={() => setModal('BankQR')}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${ui.innerBoxBg}`}
              >
                <QrCode className="w-3.5 h-3.5 text-zinc-400" />
                <span>Bank / UPI</span>
              </button>

              <button
                onClick={toggleMaintenanceWithPin}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                  maintenanceMode
                    ? 'bg-rose-600 text-white'
                    : 'bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 border border-emerald-600/30'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>{maintenanceMode ? 'Maint: ON' : 'Site: LIVE'}</span>
              </button>

              <button
                onClick={toggleTheme}
                className={`p-2 rounded-xl transition ${ui.innerBoxBg}`}
                title="Switch Light / Dark"
              >
                {isDark ? <Sun className="w-4 h-4 text-[#E5C158]" /> : <Moon className="w-4 h-4 text-zinc-800" />}
              </button>

              <button
                onClick={() => openCreateModal('Quotation')}
                className={`flex items-center space-x-1 px-3 py-2 rounded-xl text-xs font-semibold transition ${ui.innerBoxBg}`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Quote</span>
              </button>

              <button
                onClick={() => openCreateModal('Invoice')}
                className={`flex items-center space-x-1 px-3.5 py-2 rounded-xl text-xs transition ${ui.primaryBtn}`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Bill</span>
              </button>
            </div>
          </header>

          <main className="p-4 sm:p-6 space-y-6">
            {activeNav === 'overview' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="font-display font-bold text-xl tracking-tight">
                      {currentComp?.name || 'Narnarayan Tubewell Company'} Dashboard
                    </h1>
                    <p className="text-xs text-zinc-400">
                      {corp} • {Boolean(currentComp?.hasGst) ? `GSTIN: ${currentComp.gst}` : (currentComp?.badge || 'ERP')} • {todayIso}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono-num">
                    <span className={`px-3 py-1.5 rounded-xl font-bold ${ui.innerBoxBg}`}>
                      Group: ₹{groupTotalBilled.toLocaleString('en-IN')}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-500 font-bold border border-emerald-500/25">
                      Recovery: {collectionPercent}%
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                  <div className="xl:col-span-8 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className={`rounded-2xl p-5 flex items-center justify-between ${ui.cardBg}`}>
                        <div>
                          <p className="text-xs text-zinc-400 font-medium">Total Billed Turnover</p>
                          <p className="text-2xl font-extrabold font-mono-num mt-1.5">
                            ₹{totalBilled.toLocaleString('en-IN')}
                          </p>
                          <p className="text-[11px] text-emerald-500 font-mono-num mt-1">
                            Collected: ₹{totalReceived.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center font-mono-num font-bold">
                          ₹
                        </div>
                      </div>
                      <div className={`rounded-2xl p-5 flex items-center justify-between ${ui.cardBg}`}>
                        <div>
                          <p className="text-xs text-zinc-400 font-medium">Site &amp; Rig Expenses</p>
                          <p className="text-2xl font-extrabold font-mono-num text-amber-500 mt-1.5">
                            ₹{totalExpensesAll.toLocaleString('en-IN')}
                          </p>
                          <p className="text-[11px] text-zinc-400 font-mono-num mt-1">
                            Purchases: ₹{corpPurchases.reduce((s, p) => s + Number(p.amount || 0), 0).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-sky-500/15 text-sky-500 flex items-center justify-center font-mono-num font-bold">
                          EXP
                        </div>
                      </div>
                      <div className={`rounded-2xl p-5 flex items-center justify-between ${ui.cardBg}`}>
                        <div>
                          <p className="text-xs text-zinc-400 font-medium">Net Pocket Profit</p>
                          <p className="text-2xl font-extrabold font-mono-num text-emerald-500 mt-1.5">
                            ₹{netProfit.toLocaleString('en-IN')}
                          </p>
                          <p className="text-[11px] text-emerald-500 font-mono-num mt-1">
                            Margin: {profitMargin}%
                          </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center font-mono-num font-bold">
                          %
                        </div>
                      </div>
                      <div className={`rounded-2xl p-5 flex items-center justify-between ${ui.cardBg}`}>
                        <div>
                          <p className="text-xs text-zinc-400 font-medium">Drilled Footage &amp; Bills</p>
                          <p className="text-2xl font-extrabold font-mono-num mt-1.5">
                            {totalFootage.toLocaleString('en-IN')} FT
                          </p>
                          <p className="text-[11px] text-zinc-400 font-mono-num mt-1">
                            {corpInvoices.length} Bills • {corpQuotes.length} Quotes
                          </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center font-mono-num font-bold">
                          FT
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className={`md:col-span-7 rounded-2xl p-5 space-y-3 ${ui.cardBg}`}>
                        <div className="flex items-center justify-between">
                          <h3 className="font-display font-bold text-sm">Division Ledger Breakdown</h3>
                          <span className="text-[11px] font-mono-num text-zinc-400">{corp}</span>
                        </div>
                        {[
                          { label: 'Bills / Invoices', val: totalBilled, color: 'bg-indigo-500' },
                          { label: 'Received Payments', val: totalReceived, color: 'bg-emerald-500' },
                          { label: 'Pending Due', val: totalDue, color: 'bg-rose-500' },
                          { label: 'Site Expenses', val: totalExpensesAll, color: 'bg-amber-500' },
                        ].map((row) => {
                          const pct = totalBilled > 0 ? Math.min(100, Math.round((row.val / totalBilled) * 100)) : 0;
                          return (
                            <div key={row.label} className="space-y-1 text-xs">
                              <div className="flex justify-between font-mono-num">
                                <span>{row.label}</span>
                                <span className="font-bold">₹{row.val.toLocaleString('en-IN')}</span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-zinc-500/15 overflow-hidden">
                                <div className={`h-full ${row.color}`} style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className={`md:col-span-5 rounded-2xl p-5 flex flex-col items-center justify-center text-center space-y-2 ${ui.cardBg}`}>
                        <div className="w-32 h-16 rounded-t-full border-[12px] border-b-0 border-emerald-500/80 flex items-end justify-center" />
                        <p className="text-xl font-extrabold font-mono-num">{collectionPercent}%</p>
                        <p className="text-[11px] text-zinc-400">Collection Recovery Ratio</p>
                      </div>
                    </div>
                  </div>
                  <div className="xl:col-span-4 space-y-4">
                    <div className={`rounded-2xl p-5 space-y-4 ${ui.cardBg}`}>
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-bold text-sm">Billing Statistics</h3>
                        <span className="text-[11px] font-mono-num text-zinc-400">Today: ₹{todayBilled.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="h-44 flex items-end justify-between gap-2 pt-4 px-1 border-b border-zinc-500/20">
                        {[
                          { label: 'Bill', h: Math.max(18, collectionPercent), c: 'bg-indigo-500' },
                          { label: 'Paid', h: Math.max(14, Math.min(100, collectionPercent)), c: 'bg-emerald-500' },
                          { label: 'Due', h: totalBilled > 0 ? Math.max(10, Math.min(100, Math.round((totalDue / totalBilled) * 100))) : 12, c: 'bg-rose-500' },
                          { label: 'Exp', h: totalBilled > 0 ? Math.max(10, Math.min(100, Math.round((totalExpensesAll / totalBilled) * 100))) : 14, c: 'bg-amber-500' },
                        ].map((bar) => (
                          <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                            <div className={`w-full max-w-[28px] rounded-t-md ${bar.c}`} style={{ height: `${bar.h}%` }} />
                            <span className="text-[10px] font-mono-num text-zinc-400">{bar.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className={`rounded-2xl p-5 space-y-3 ${ui.cardBg}`}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-zinc-400">Market Recovery Due</span>
                        <button onClick={() => setActiveNav('bills')} className="text-[11px] font-bold text-amber-500 hover:underline">
                          Bills →
                        </button>
                      </div>
                      <p className={`text-2xl font-extrabold font-mono-num ${totalDue > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                        ₹{totalDue.toLocaleString('en-IN')}
                      </p>
                      <div className="pt-2 border-t border-zinc-500/20 flex items-center justify-between text-xs">
                        <span className="text-zinc-400">Group Due (All)</span>
                        <span className="font-mono-num font-bold">₹{groupTotalDue.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-400">Bank / UPI</span>
                        <span className="font-mono-num font-bold text-emerald-500">{currentBank.bankName}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`rounded-2xl p-5 space-y-4 ${ui.cardBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display font-bold text-sm">ERP Operations &amp; Audit Sections (24 Modules)</h3>
                      <p className="text-[11px] text-zinc-400">Interactive Charts, Audit Reports &amp; Live Forms for {corp}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {[
                        { id: 'CHARTS', label: 'Charts' },
                        { id: 'REPORTS', label: 'Reports' },
                        { id: 'FORMS', label: 'Forms' },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setModuleViewMode(m.id)}
                          className={`px-3 py-1 rounded-lg font-bold transition ${
                            moduleViewMode === m.id
                              ? 'bg-[#121214] text-[#F5DC8B]'
                              : `${ui.innerBoxBg} text-zinc-400 hover:text-zinc-100`
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {moduleViewMode === 'CHARTS' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className={`p-4 rounded-xl border border-zinc-500/15 space-y-3 ${ui.innerBoxBg}`}>
                        <p className="text-xs font-bold">Division Financial Chart ({corp})</p>
                        {[
                          { k: 'Billed', v: totalBilled, c: 'bg-indigo-500' },
                          { k: 'Collected', v: totalReceived, c: 'bg-emerald-500' },
                          { k: 'Expenses', v: totalExpensesAll, c: 'bg-amber-500' },
                          { k: 'Due', v: totalDue, c: 'bg-rose-500' },
                        ].map((row) => {
                          const maxV = Math.max(1, totalBilled, totalExpensesAll, totalDue);
                          const pct = Math.min(100, Math.round((row.v / maxV) * 100));
                          return (
                            <div key={row.k} className="space-y-1 text-xs">
                              <div className="flex justify-between font-mono-num">
                                <span>{row.k}</span>
                                <span>₹{Number(row.v || 0).toLocaleString('en-IN')}</span>
                              </div>
                              <div className="h-2 rounded-full bg-zinc-500/15 overflow-hidden">
                                <div className={`h-full ${row.c}`} style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className={`p-4 rounded-xl border border-zinc-500/15 space-y-3 ${ui.innerBoxBg}`}>
                        <p className="text-xs font-bold">Group Coverage &amp; Rig Load</p>
                        <div className="grid grid-cols-2 gap-2.5 text-xs font-mono-num">
                          <div className="p-3 rounded-lg bg-black/10">
                            <p className="text-[10px] text-zinc-400">Group Billed</p>
                            <p className="text-base font-extrabold mt-0.5">₹{groupTotalBilled.toLocaleString('en-IN')}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-black/10">
                            <p className="text-[10px] text-zinc-400">Group Due</p>
                            <p className="text-base font-extrabold text-rose-500 mt-0.5">₹{groupTotalDue.toLocaleString('en-IN')}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-black/10">
                            <p className="text-[10px] text-zinc-400">Drilled Footage</p>
                            <p className="text-base font-extrabold mt-0.5">{totalFootage.toLocaleString('en-IN')} FT</p>
                          </div>
                          <div className="p-3 rounded-lg bg-black/10">
                            <p className="text-[10px] text-zinc-400">Active Rigs</p>
                            <p className="text-base font-extrabold text-emerald-500 mt-0.5">{typeof rigsList !== 'undefined' && Array.isArray(rigsList) ? rigsList.length : 0}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {moduleViewMode === 'REPORTS' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-zinc-400">Audit Snapshot • {corp} • Signatory: Pratham Patel</span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const rows = [
                                ['Section', 'Module', 'Metric'],
                                ['01', 'Group Turnover Rollup', `INR ${groupTotalBilled}`],
                                ['02', 'Active Division Bills', `${corpInvoices.length}`],
                                ['05', 'Party Ledger Due', `INR ${totalDue}`],
                                ['11', 'Daily Expenses', `INR ${totalExpensesAll}`],
                                ['13', 'Footage Productivity', `${totalFootage} FT`],
                              ];
                              const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
                              const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = `drilltrack-${corp.toLowerCase()}-audit.csv`;
                              a.click();
                              URL.revokeObjectURL(url);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                          >
                            Export CSV
                          </button>
                          <button
                            type="button"
                            onClick={() => window.print()}
                            className="px-3 py-1.5 rounded-lg bg-[#121214] text-[#F5DC8B] text-xs font-bold"
                          >
                            Print Report
                          </button>
                        </div>
                      </div>
                      <div className="overflow-x-auto rounded-xl border border-zinc-500/15">
                        <table className="w-full text-xs text-left">
                          <thead className={ui.innerBoxBg}>
                            <tr>
                              <th className="p-2.5">Code</th>
                              <th className="p-2.5">Audit Section</th>
                              <th className="p-2.5">Value</th>
                              <th className="p-2.5">Target Tab</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { code: '01', name: 'Group Turnover Rollup', val: `₹${groupTotalBilled.toLocaleString('en-IN')}`, nav: 'overview' },
                              { code: '02', name: 'Active Division Bills', val: `${corpInvoices.length} Bills`, nav: 'bills' },
                              { code: '03', name: 'Quotations & BOQ', val: `${corpQuotes.length} Quotes`, nav: 'quotations' },
                              { code: '05', name: 'Party Ledger & Dues', val: `₹${totalDue.toLocaleString('en-IN')}`, nav: 'parties' },
                              { code: '11', name: 'Daily Expense Controls', val: `₹${totalExpensesAll.toLocaleString('en-IN')}`, nav: 'overview' },
                              { code: '13', name: 'Footage Productivity', val: `${totalFootage.toLocaleString('en-IN')} FT`, nav: 'rigs' },
                            ].map((r) => (
                              <tr key={r.code} className="border-t border-zinc-500/15">
                                <td className="p-2.5 font-mono-num font-bold text-amber-500">SEC {r.code}</td>
                                <td className="p-2.5">{r.name}</td>
                                <td className="p-2.5 font-mono-num font-semibold">{r.val}</td>
                                <td className="p-2.5">
                                  <button type="button" onClick={() => setActiveNav(r.nav)} className="text-amber-500 font-bold hover:underline">
                                    Open →
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                  {moduleViewMode === 'FORMS' && (
                    <form
                      onSubmit={(e) =>
 {
                        e.preventDefault();
                        const amt = Number(quickAuditForm.amount || 0);
                        if (!quickAuditForm.note.trim() && amt <= 0) return;
                        if (typeof setExpenses === 'function' && amt > 0) {
                          setExpenses((prev) => [
                            ...(Array.isArray(prev) ? prev : []),
                            {
                              id: Date.now(),
                              corp,
                              category: quickAuditForm.category || 'Site / Flushing',
                              note: quickAuditForm.note.trim() || 'Quick Audit Entry',
                              amount: amt,
                              date: todayIso,
                            },
                          ]);
                        }
                        setQuickAuditForm({ category: 'Flushing / Compressor', note: '', amount: '' });
                        setQuickAuditSaved(true);
                      }}
                      className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs"
                    >
                      <select
                        value={quickAuditForm.category}
                        onChange={(e) => {
                          setQuickAuditSaved(false);
                          setQuickAuditForm((p) => ({ ...p, category: e.target.value }));
                        }}
                        className={`p-2.5 rounded-xl border border-zinc-500/20 ${ui.innerBoxBg}`}
                      >
                        <option value="Flushing / Compressor">Flushing / Compressor</option>
                        <option value="Diesel & Rig">Diesel &amp; Rig</option>
                        <option value="Casing & Logging">Casing &amp; Logging</option>
                        <option value="Site Handover">Site Handover</option>
                      </select>
                      <input
                        value={quickAuditForm.note}
                        onChange={(e) => {
                          setQuickAuditSaved(false);
                          setQuickAuditForm((p) => ({ ...p, note: e.target.value }));
                        }}
                        placeholder="Site / Rig / Audit note..."
                        className={`p-2.5 rounded-xl border border-zinc-500/20 ${ui.innerBoxBg}`}
                      />
                      <input
                        type="number"
                        min="0"
                        value={quickAuditForm.amount}
                        onChange={(e) => {
                          setQuickAuditSaved(false);
                          setQuickAuditForm((p) => ({ ...p, amount: e.target.value }));
                        }}
                        placeholder="Amount (₹)"
                        className={`p-2.5 rounded-xl border border-zinc-500/20 font-mono-num ${ui.innerBoxBg}`}
                      />
                      <button type="submit" className="p-2.5 rounded-xl bg-amber-500 text-zinc-950 font-extrabold">
                        Save Audit Entry
                      </button>
                      {quickAuditSaved && (
                        <p className="sm:col-span-4 text-emerald-500 font-bold">
                          Audit entry saved for {corp}.
                        </p>
                      )}
                    </form>
                  )}
                  
                </div>
              </div>
            )}

            {activeNav === 'vendors' && (
              <div className={`rounded-3xl p-5 sm:p-6 space-y-4 ${ui.cardBg}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg">Pipe &amp; Material Supplier Ledger (?????? ???????)</h3>
                    <p className="text-xs text-zinc-400">Track supplier bills &amp; pending vendor payments</p>
                  </div>
                  <button
                    onClick={() => setModal('AddVendor')}
                    className={`px-3.5 py-2 rounded-xl text-xs flex items-center gap-1 ${ui.primaryBtn}`}
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Supplier Bill
                  </button>
                </div>

                {corpVendors.length === 0 ? (
                  <p className="text-xs text-zinc-400 py-6 text-center">No supplier purchase bills logged yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {corpVendors.map((v) => {
                      const vDue = Math.max(0, Number(v.billAmount || 0) - Number(v.paidAmount || 0));
                      return (
                        <div key={v.id} className={`p-4 rounded-2xl space-y-2.5 text-xs ${ui.innerBoxBg}`}>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h4 className="font-bold text-sm uppercase">{v.vendorName}</h4>
                              <p className="text-zinc-400">{v.itemDesc} � <span className="font-mono-num">{v.date}</span></p>
                            </div>
                            <div className="flex items-center gap-2">
                              {vDue > 0 && (
                                <button
                                  onClick={() =>
                                    requireMasterPin(`Record Payment to ${v.vendorName}`, () => {
                                      setSelectedVendor(v);
                                      setModal('PayVendor');
                                    })
                                  }
                                  className="px-3 py-1.5 rounded-xl bg-emerald-600/15 text-emerald-500 font-bold"
                                >
                                  + Pay Supplier
                                </button>
                              )}
                              <button
                                onClick={() =>
                                  requireMasterPin(`Delete Vendor Entry: ${v.vendorName}`, () => {
                                    syncStoreToCloud({
                                      ...store,
                                      vendors: (store.vendors || []).filter((item) => item.id !== v.id),
                                    });
                                  })
                                }
                                className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-500/15 font-mono-num">
                            <div>
                              <span className="text-zinc-400 text-[10px] block">Purchase Bill</span>
                              <strong>₹{Number(v.billAmount).toLocaleString('en-IN')}</strong>
                            </div>
                            <div>
                              <span className="text-zinc-400 text-[10px] block">Paid</span>
                              <strong className="text-emerald-500">₹{Number(v.paidAmount).toLocaleString('en-IN')}</strong>
                            </div>
                            <div>
                              <span className="text-zinc-400 text-[10px] block">Payable Due</span>
                              <strong className={vDue > 0 ? 'text-rose-500' : 'text-emerald-500'}> ? {vDue.toLocaleString('en-IN')}
                              </strong>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeNav === 'purchases' && (
              <div className={`rounded-3xl p-5 sm:p-6 space-y-5 ${ui.cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg">Material Purchases � Pipe, Motor &amp; Gravel</h3>
                    <p className="text-xs text-zinc-400">
                      Track purchased pipes, submersible motors, gravel, and site items ({(currentComp?.name || "Narnarayan Tubewell Company")})
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingPurchaseId(null);
                      setPurchaseForm({
                        category: 'Pipe',
                        itemName: '',
                        supplierName: '',
                        qty: '',
                        unit: 'FT',
                        rate: '',
                        amount: '',
                        stockId: '',
                        date: todayIso,
                        notes: '',
                      });
                      setModal('Purchase');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 ${ui.primaryBtn}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Purchase</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {['Pipe', 'Motor', 'Gravel'].map((cat) => {
                    const catTotal = corpPurchases
                      .filter((p) => p.category === cat)
                      .reduce((s, p) => s + Number(p.amount || 0), 0);
                    return (
                      <div key={cat} className={`p-4 rounded-2xl ${ui.innerBoxBg}`}>
                        <span className="text-[10px] font-mono-num font-bold uppercase text-zinc-400">
                          {cat.toUpperCase()} PURCHASES
                        </span>
                        <p className="font-mono-num text-lg font-extrabold mt-1"> ? {catTotal.toLocaleString('en-IN')}
                        </p>
                      </div>
                    );
                  })}
                </div>
                {corpPurchases.length === 0 ? (
                  <p className="text-xs text-zinc-400 py-6 text-center">
                    No Pipe, Motor, or Gravel purchases recorded yet. Click &quot;Add Purchase&quot; to add one.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {corpPurchases.map((pur) => (
                      <div key={pur.id} className={`p-4 rounded-2xl space-y-2 text-xs ${ui.innerBoxBg}`}>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] font-mono-num font-bold px-2 py-0.5 rounded ${ui.softBadge}`}>
                                {pur.category}
                              </span>
                              <h4 className="font-bold text-sm">{pur.itemName}</h4>
                            </div>
                            <p className="text-zinc-400 text-[11px] font-mono-num mt-1">
                              Supplier: {pur.supplierName} � {pur.qty > 0 ? `${pur.qty} ${pur.unit}` : pur.unit} � {pur.date}
                            </p>
                            {pur.notes && <p className="text-zinc-400 text-[11px] mt-0.5">{pur.notes}</p>}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-mono-num font-extrabold text-sm"> ? {Number(pur.amount || 0).toLocaleString('en-IN')}
                            </span>
                            <button
                              onClick={() =>
                                requireMasterPin(`Edit Purchase: ${pur.itemName}`, () => {
                                  setEditingPurchaseId(pur.id);
                                  setPurchaseForm({
                                    category: pur.category || 'Pipe',
                                    itemName: pur.itemName || '',
                                    supplierName: pur.supplierName || '',
                                    qty: pur.qty || '',
                                    unit: pur.unit || 'FT',
                                    rate: pur.rate || '',
                                    amount: pur.amount || '',
                                    stockId: pur.stockId || '',
                                    date: pur.date || todayIso,
                                    notes: pur.notes || '',
                                  });
                                  setModal('Purchase');
                                })
                              }
                              className="p-1.5 rounded-lg hover:bg-zinc-500/15 text-zinc-400"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeletePurchaseWithPin(pur)}
                              className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeNav === 'rigs' && (
              <div className="space-y-6">
                <div className={`rounded-3xl p-5 sm:p-6 space-y-4 ${ui.cardBg}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg">Rig &amp; Compressor Fleet Command</h3>
                      <p className="text-xs text-zinc-400">Live deployment status across Ahmedabad &amp; GIDC sites</p>
                    </div>
                    <span className={`text-[10px] font-mono-num font-bold px-2.5 py-1 rounded-lg ${ui.softBadge}`}>
                      {rigsList.length} UNITS
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {rigsList.map((rig) => (
                      <div key={rig.id} className={`p-4 rounded-2xl flex flex-col justify-between gap-3 ${ui.innerBoxBg}`}>
                        <div className="space-y-1.5">
                          <span
                            className={`inline-block text-[10px] font-mono-num font-bold px-2 py-0.5 rounded ${
                              rig.status === 'DRILLING LIVE'
                                ? 'bg-emerald-500/15 text-emerald-500'
                                : rig.status === 'MAINTENANCE'
                                ? 'bg-rose-500/15 text-rose-500'
                                : ui.softBadge
                            }`}
                          >
                            {rig.status}
                          </span>
                          <p className="font-display font-bold text-sm">{rig.name}</p>
                          <p className="text-xs text-zinc-400">
                            Spec: <strong>{rig.type}</strong>
                          </p>
                          <p className="text-xs text-zinc-400">
                            Site: <strong>{rig.site}</strong>
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            requireMasterPin(`Update Deployment: ${rig.name}`, () => {
                              setRigEditForm({ ...rig });
                              setModal('EditRig');
                            })
                          }
                          className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 ${ui.cardBg}`}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Update Site</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`rounded-3xl p-5 sm:p-6 space-y-4 ${ui.cardBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-lg">Godown Pipe &amp; Gravel Stock</h3>
                      <p className="text-xs text-zinc-400">Issue Delivery Challan to auto-deduct dispatched material from yard stock</p>
                    </div>
                    <button
                      onClick={() => setModal('DeliveryChallan')}
                      className={`px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 ${ui.primaryBtn}`}
                    >
                      <ClipboardList className="w-3.5 h-3.5" />
                      <span>New Delivery Challan</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {stockList.map((stk) => {
                      const isLow = Number(stk.qty) <= Number(stk.minAlert || 0);
                      return (
                        <div key={stk.id} className={`p-4 rounded-2xl space-y-2.5 ${ui.innerBoxBg}`}>
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-bold text-xs">{stk.item}</p>
                            {isLow && (
                              <span className="text-[9px] font-mono-num font-bold px-2 py-0.5 rounded bg-rose-500/15 text-rose-500">
                                LOW
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <p className="font-mono-num text-xl font-extrabold">
                              {Number(stk.qty).toLocaleString('en-IN')}{' '}
                              <span className="text-xs font-semibold text-zinc-400">{stk.unit}</span>
                            </p>
                            <button
                              onClick={() =>
                                requireMasterPin(`Update Stock: ${stk.item}`, () => {
                                  setStockEditForm({ ...stk });
                                  setModal('EditStock');
                                })
                              }
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${ui.primaryBtn}`}
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {corpChallans.length > 0 && (
                    <div className="pt-3 border-t border-zinc-500/20 space-y-2">
                      <p className="text-[11px] font-mono-num font-bold uppercase text-zinc-400">
                        Recent Site Delivery Challans ({corpChallans.length})
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {corpChallans.map((ch) => (
                          <div key={ch.id} className={`p-3.5 rounded-2xl flex items-center justify-between gap-2 text-xs ${ui.innerBoxBg}`}>
                            <div>
                              <span className="font-mono-num font-bold text-[#B88E28]">{ch.challanNo}</span> � <strong>{ch.siteName}</strong>
                              <p className="text-zinc-400 text-[11px] mt-0.5">
                                {ch.itemName} � <strong className="font-mono-num">{ch.qtySent} {ch.unit}</strong> ({ch.vehicleNo})
                              </p>
                            </div>
                            <button
                              onClick={() => shareChallanWhatsApp(ch)}
                              className="px-3 py-1.5 rounded-xl bg-emerald-600/15 text-emerald-500 font-bold flex items-center gap-1 shrink-0"
                            >
                              <Send className="w-3 h-3" />
                              <span>WhatsApp</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className={`rounded-3xl p-5 sm:p-6 space-y-4 ${ui.cardBg}`}>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="font-display font-bold text-lg">Site Material &amp; Labour Expenses</h3>
                    <button
                      onClick={() => {
                        setEditingExpId(null);
                        setExpForm({ category: 'Pipes & Material', docId: corpDocs[0]?.id || '', title: '', site: '', amount: '', date: todayIso });
                        setModal('Expense');
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs flex items-center gap-1 ${ui.primaryBtn}`}
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Site Expense
                    </button>
                  </div>

                  {corpExpenses.length === 0 ? (
                    <p className="text-xs text-zinc-400">No site expenses recorded yet.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {corpExpenses.map((item) => (
                        <div key={item.id} className={`flex items-center justify-between gap-2 p-3.5 rounded-2xl text-xs ${ui.innerBoxBg}`}>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className={`text-[9px] font-mono-num font-bold px-2 py-0.5 rounded ${ui.softBadge}`}>
                                {item.category}
                              </span>
                              <p className="font-bold">{item.title}</p>
                            </div>
                            <p className="text-zinc-400 text-[11px] font-mono-num mt-1">Site: {item.site} � {item.date}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono-num font-bold text-rose-500"> ? {Number(item.amount).toLocaleString('en-IN')}
                            </span>
                            <button onClick={() => handleEditExpenseWithPin(item)} className="p-1.5 rounded-lg hover:bg-zinc-500/15 text-zinc-400">
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => handleDeleteExpenseWithPin(item)} className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

          {(activeNav === 'bills' || activeNav === 'bill') && (
  <BillsSection
          bills={((typeof data !== "undefined" && Array.isArray(data?.docs)) ? data.docs : (typeof docs !== "undefined" && Array.isArray(docs) ? docs : (typeof INITIAL_DOCS !== "undefined" ? INITIAL_DOCS : []))) }
          corpName={typeof corpConfig !== 'undefined' ? (corpConfig?.signatory || 'NARNARAYAN TUBEWELL COMPANY') : 'NARNARAYAN TUBEWELL COMPANY'}
          gstin="24IDMPP4157E1ZA"
          searchQuery=""
          onNewBill={() => openCreateModal('Invoice')}
          onEditBill={(docItem) => dtVerifyPin1503('Edit Bill: ' + (docItem?.partyName || ''), () => { if (typeof setEditingDocId === 'function') setEditingDocId(docItem?.id ?? null); if (typeof setEditingDoc === 'function') setEditingDoc(docItem); if (typeof setModal === 'function') setModal('EditDoc'); })}
          onOpenLedger={typeof openPartyLedger === 'function' ? openPartyLedger : undefined}
          onPrintBill={typeof printBill === 'function' ? printBill : undefined}
          onDeleteBill={(docItem) => (typeof handleDeleteDocWithPin === 'function' ? handleDeleteDocWithPin(docItem) : dtVerifyPin1503('Delete Bill', () => {}))}
          onMarkPaid={typeof markBillPaid === 'function' ? markBillPaid : undefined}
          onExportGstr1={typeof exportGstr1 === 'function' ? exportGstr1 : undefined}
        />
)}
{(((activeNav === 'quotes' || activeNav === 'quotations' || activeNav === 'quotation') || activeNav === 'quotations' || activeNav === 'quotation')) && (
  <QuotationsSection
    quotations={(typeof corpQuotes !== 'undefined' ? corpQuotes : [])}
    corpName={typeof corpConfig !== 'undefined' ? (corpConfig?.signatory || 'NARNARAYAN TUBEWELL COMPANY') : 'NARNARAYAN TUBEWELL COMPANY'}
    gstin="24IDMPP4157E1ZA"
    searchQuery={typeof searchQuery !== 'undefined' ? searchQuery : ''}
    onNewQuotation={() => openCreateModal('Quotation')}
    onEditQuotation={(docItem) => dtVerifyPin1503('Edit Quotation: ' + (docItem?.partyName || ''), () => { if (typeof setEditingDocId === 'function') setEditingDocId(docItem?.id ?? null); if (typeof setEditingDoc === 'function') setEditingDoc(docItem); if (typeof setModal === 'function') setModal('EditDoc'); })}
    onConvertToBill={typeof convertQuotationToBill === 'function' ? convertQuotationToBill : undefined}
    onPrintQuotation={typeof printQuotation === 'function' ? printQuotation : undefined}
    onDeleteQuotation={(docItem) => (typeof handleDeleteDocWithPin === 'function' ? handleDeleteDocWithPin(docItem) : dtVerifyPin1503('Delete Quotation', () => {}))}
  />
)}
{(activeNav === 'leads' || (activeNav === 'ledger' || activeNav === 'party-ledger' || activeNav === 'partyLedger') || activeNav === 'vendors' || activeNav === 'purchases' || activeNav === 'rigs') && (
  <ErpTabSection
    tabKey={activeNav}
    title={
      activeNav === 'leads' ? 'Leads & AI' :
      (activeNav === 'ledger' || activeNav === 'party-ledger' || activeNav === 'partyLedger') ? 'Party Ledger' :
      activeNav === 'vendors' ? 'Vendors' :
      activeNav === 'purchases' ? 'Purchases' : 'Rigs & Stock'
    }
    items={(activeNav === 'ledger' || activeNav === 'party-ledger' || activeNav === 'partyLedger') ? dtPartyLedgerRows : (typeof corpDocs !== 'undefined' ? corpDocs : [])}
    onAdd={typeof openCreateModal === 'function' ? () => openCreateModal('Invoice') : undefined}
    onEdit={(docItem) => {
      if (typeof dtVerifyPin1503 === 'function') {
        dtVerifyPin1503('Edit Record: ' + (docItem?.partyName || docItem?.name || ''), () => {
          if (typeof setEditingDocId === 'function') setEditingDocId(docItem?.id ?? null);
          if (typeof setModal === 'function') setModal('EditDoc');
        });
      }
    }}
    onDelete={(docItem) => (typeof handleDeleteDocWithPin === 'function' ? handleDeleteDocWithPin(docItem) : undefined)}
  />
)}

          </main>
        </div>

        <footer className={`px-6 py-3 border-t flex items-center justify-between text-[11px] text-zinc-400 ${ui.sidebarBg}`}>
          <span className="font-mono-num">DRILLTRACK � {(currentComp?.name || "Narnarayan Tubewell Company")}</span>
          <span>Signatory: <strong className={isDark ? 'text-white' : 'text-zinc-900'}>{currentBank.signatory || 'Pratham Patel'}</strong></span>
        </footer>
      </div>

      <nav className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-1 py-1.5 flex items-center justify-around print:hidden ${ui.sidebarBg}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`flex flex-col items-center justify-center px-1 py-1 rounded-xl text-[8.5px] font-bold transition ${
                active ? ui.primaryBtn : 'text-zinc-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5 mb-0.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {pinGuard.open && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className={`max-w-xs w-full rounded-2xl p-6 space-y-4 shadow-2xl ${ui.cardBg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-5 h-5" />
                <span className="font-bold text-xs uppercase tracking-wider">Master PIN Required</span>
              </div>
              <button
                onClick={() => setPinGuard({ open: false, title: '', onVerified: null })}
                className="text-zinc-400 hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs font-semibold">{pinGuard.title}</p>

            <form onSubmit={handleGuardSubmit} className="space-y-3">
              <input
                type="password"
                maxLength={4}
                autoFocus
                required
                placeholder="Enter 4-Digit PIN"
                value={guardInput}
                onChange={(e) => setGuardInput(e.target.value)}
                className={`w-full p-3 rounded-xl text-center font-mono-num text-lg tracking-[0.5em] focus:outline-none ${ui.innerBoxBg}`}
              />
              {guardError && <p className="text-[11px] font-semibold text-rose-500">{guardError}</p>}
              <button type="submit" className={`w-full py-2.5 rounded-xl text-xs ${ui.primaryBtn}`}>
                Verify &amp; Proceed
              </button>
            </form>
          </div>
        </div>
      )}

      {studioDoc && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-[#13151A] border border-white/15 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl my-auto">
            <div className="px-5 py-3.5 bg-[#16181D] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 print:hidden">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setStudioTab('A4_DOC')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${studioTab === 'A4_DOC' ? 'bg-white text-zinc-900' : 'text-zinc-400'}`}
                >
                  Official A4 {studioDoc.type}
                </button>
                <button
                  onClick={() => setStudioTab('STRATA_LOG')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 ${studioTab === 'STRATA_LOG' ? 'bg-white text-zinc-900' : 'text-zinc-400'}`}
                >
                  <Droplets className="w-3.5 h-3.5" />
                  <span>Strata &amp; Pump Cert</span>
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button onClick={shareStudioWhatsApp} className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold">
                  <Send className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
                <button onClick={() => window.print()} className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-zinc-100 text-zinc-900 text-xs font-bold">
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / PDF</span>
                </button>
                <button onClick={() => setStudioDoc(null)} className="p-1.5 rounded-lg text-zinc-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {studioTab === 'A4_DOC' && (
              <div className="p-4 sm:p-8 bg-zinc-900/50 max-h-[82vh] overflow-y-auto print:p-0 print:bg-white print:max-h-none">
                <div className="bg-white text-zinc-900 rounded-xl print:rounded-none p-6 sm:p-10 shadow-xl space-y-6 max-w-3xl mx-auto">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-zinc-900 pb-5">
                    <div>
                      <div className="flex items-center space-x-3">
                        <CompanyLogo code={corp} size="md" />
                        <div>
                          <h1 className="text-xl font-black tracking-tight text-zinc-900">{(currentComp?.name || "Narnarayan Tubewell Company")}</h1>
                          <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">{currentComp.tagline}</p>
                        </div>
                      </div>
                      <p className="text-xs text-zinc-600 mt-2">{currentBank.address} � Contact: {currentBank.phone}</p>
                      {Boolean(currentComp?.hasGst) && (
                        <p className="text-xs font-extrabold text-zinc-900 mt-1">
                          GSTIN/UIN: <span className="font-mono">{currentComp.gst}</span> (State: Gujarat, Code: 24)
                        </p>
                      )}
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className="inline-block px-3 py-1 rounded bg-zinc-900 text-white text-xs font-black uppercase tracking-widest">
                        {studioApplyGst && studioDoc.type === 'Invoice' ? 'TAX INVOICE' : studioDoc.type.toUpperCase()}
                      </span>
                      <p className="text-xs font-bold text-zinc-700 mt-2 font-mono">Invoice No: {studioDoc.refNo}</p>
                      <p className="text-xs text-zinc-500">Dated: {studioDoc.date}</p>
                      {studioDoc.poNo && <p className="text-xs font-mono text-zinc-600">P.O. No: {studioDoc.poNo}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-50 p-4 rounded-lg border border-zinc-200 text-xs">
                    <div>
                      <p className="text-[10px] font-extrabold text-zinc-400 uppercase">BUYER (BILL TO)</p>
                      <p className="font-black text-sm text-zinc-900 mt-1 uppercase">{studioDoc.partyName}</p>
                      <p className="text-zinc-600 mt-0.5">Site: {studioDoc.location}</p>
                      {studioDoc.partyGst && (
                        <p className="font-mono font-bold text-zinc-800 mt-1">Party GSTIN: {studioDoc.partyGst}</p>
                      )}
                    </div>
                    <div className="sm:text-right">
                      <p className="text-[10px] font-extrabold text-zinc-400 uppercase">SPECIFICATIONS</p>
                      <p className="font-bold text-zinc-800 mt-1">{studioDepth > 0 ? `Target Depth: ${studioDepth} FT` : studioDoc.scope}</p>
                      <p className="text-zinc-600">Place of Supply: Gujarat (24)</p>
                    </div>
                  </div>

                  <table className="w-full text-left border-collapse text-xs border border-zinc-300">
                    <thead>
                      <tr className="bg-zinc-900 text-white uppercase text-[10px] tracking-wider">
                        <th className="py-2.5 px-3 w-12 text-center border-r border-zinc-700">No.</th>
                        <th className="py-2.5 px-3 border-r border-zinc-700">Description Of Goods / Work</th>
                        <th className="py-2.5 px-3 w-36 text-right">Amount (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 border-b border-zinc-300">
                      {studioItems.map((item, index) => {
                        const rowTotal = Number(item.qty || 0) * Number(item.rate || 0);
                        const qtyRateInfo = Number(item.qty || 0) > 1
                          ? ` (${item.qty} ${item.unit || 'FT'} @ ?${Number(item.rate).toLocaleString('en-IN')})`
                          : '';
                        return (
                          <tr key={item.id || index}>
                            <td className="py-3 px-3 font-mono text-zinc-500 text-center border-r border-zinc-200">{index + 1}</td>
                            <td className="py-3 px-3 font-bold text-zinc-800 border-r border-zinc-200">
                              {item.desc}
                              {qtyRateInfo && <span className="font-mono font-semibold text-zinc-500">{qtyRateInfo}</span>}
                            </td>
                            <td className="py-3 px-3 text-right font-mono font-bold text-zinc-900">
                              {rowTotal.toLocaleString('en-IN')}/-
                            </td>
                          </tr>
                        );
                      })}
                      {Array.from({ length: Math.max(0, 3 - studioItems.length) }).map((_, emptyIdx) => (
                        <tr key={'empty-' + emptyIdx}>
                          <td className="py-4 px-3 border-r border-zinc-200">&nbsp;</td>
                          <td className="py-4 px-3 border-r border-zinc-200">&nbsp;</td>
                          <td className="py-4 px-3">&nbsp;</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                    <div className="sm:col-span-7 space-y-3 text-[11px] text-zinc-700">
                      <div className="p-3.5 rounded-lg bg-zinc-50 border border-zinc-300 flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <p className="font-extrabold text-xs text-zinc-900 uppercase">Bank Details:</p>
                          <p><strong>A/c Name:</strong> {currentBank.accountName}</p>
                          <p><strong>Bank:</strong> {currentBank.bankName}</p>
                          <p className="font-mono"><strong>A/c No:</strong> {currentBank.accountNo}</p>
                          <p className="font-mono"><strong>IFSC:</strong> {currentBank.ifsc}</p>
                          {currentBank.upiId && (
                            <p className="font-mono text-zinc-900 font-bold"><strong>UPI ID:</strong> {currentBank.upiId}</p>
                          )}
                        </div>

                        {currentBank.upiId && (
                          <div className="text-center shrink-0 bg-white p-2 rounded-lg border border-zinc-200">
                            <img
                              src={getUpiQrUrl(studioDue, `${studioDoc.refNo} ${studioDoc.partyName}`)}
                              alt={`${currentComp.shortName} UPI QR`}
                              className="w-24 h-24 object-contain mx-auto"
                            />
                            <span className="text-[9px] font-extrabold text-zinc-700 block mt-1">SCAN TO PAY</span>
                          </div>
                        )}
                      </div>

                      {Array.isArray(studioDoc.payments) && studioDoc.payments.length > 0 && (
                        <div className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-200">
                          <p className="font-extrabold text-[10px] text-emerald-900 uppercase mb-1">
                            Received Payment Receipts:
                          </p>
                          {studioDoc.payments.map((p) => (
                            <p key={p.id} className="text-[10px] text-zinc-700 font-mono">
                              � {p.date}: ? {Number(p.amount).toLocaleString('en-IN')} ({p.mode}{p.refNo && p.refNo !== '-' && p.refNo !== 'N/A' ? ` #${p.refNo}` : ''})
                            </p>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-5 bg-zinc-50 p-4 rounded-lg border border-zinc-200 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Taxable Value</span>
                        <span className="font-mono font-bold">₹{studioSubTotal.toLocaleString('en-IN')}</span>
                      </div>
                      {studioApplyGst && (
                        <>
                          <div className="flex justify-between text-zinc-600">
                            <span>CGST (9%)</span>
                            <span className="font-mono">₹{studioCgst.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex justify-between text-zinc-600">
                            <span>SGST (9%)</span>
                            <span className="font-mono">₹{studioSgst.toLocaleString('en-IN')}</span>
                          </div>
                        </>
                      )}
                      <div className="flex justify-between pt-2 border-t border-zinc-300 text-sm font-black text-zinc-900">
                        <span>Grand Total</span>
                        <span className="font-mono">₹{studioGrandTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-emerald-700 font-bold">
                        <span>Paid</span>
                        <span className="font-mono">₹{studioReceived.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-emerald-700 font-extrabold pt-1 border-t border-zinc-200">
                        <span>Balance Due</span>
                        <span className="font-mono">₹{studioDue.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-zinc-500 border-t border-zinc-200 pt-3">
                    <strong>Terms &amp; Declaration:</strong> 1) 18% interest will be charged on invoices not paid within 30 days. 2) Goods once sold will not be taken back. Subject to Ahmedabad jurisdiction.
                  </div>

                  <div className="pt-6 flex justify-between items-end text-xs">
                    <div className="text-zinc-400">Receiver&apos;s Signature &amp; Stamp</div>
                    <div className="text-right">
                      <p className="font-black text-zinc-900">For, {currentBank.signatory || (currentComp?.name || "Narnarayan Tubewell Company")}</p>
                      <p className="text-zinc-600 mt-5 font-bold">Authorised Signatory</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {studioTab === 'STRATA_LOG' && (
              <div className="p-4 sm:p-8 bg-zinc-900/50 max-h-[82vh] overflow-y-auto print:p-0 print:bg-white print:max-h-none">
                <div className="bg-white text-zinc-900 rounded-xl print:rounded-none p-6 sm:p-10 shadow-xl space-y-6 max-w-3xl mx-auto">
                  <div className="flex justify-between items-start border-b-2 border-zinc-900 pb-4">
                    <div className="flex items-center space-x-3">
                      <CompanyLogo code={corp} size="md" />
                      <div>
                        <h2 className="text-lg font-black uppercase">{(currentComp?.name || "Narnarayan Tubewell Company")}</h2>
                        <p className="text-[11px] font-bold text-zinc-500">BOREHOLE STRATA LOG &amp; SUBMERSIBLE PUMP CERTIFICATE</p>
                      </div>
                    </div>
                    <div className="text-right font-mono text-xs">
                      <p className="font-bold">Ref: {studioDoc.refNo}</p>
                      <p className="text-zinc-500">Date: {studioDoc.date}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-zinc-50 p-4 rounded-lg border border-zinc-200 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 block">CLIENT</span>
                      <span className="font-bold">{studioDoc.partyName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 block">SITE LOCATION</span>
                      <span className="font-bold">{studioDoc.location}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 block">TOTAL DEPTH</span>
                      <span className="font-mono font-black">{studioDepth} FT</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 block">STATIC WATER LEVEL</span>
                      <span className="font-mono font-black text-zinc-900">~{studioWaterLevel} FT</span>
                    </div>
                  </div>

                  <table className="w-full text-left border-collapse text-xs border border-zinc-300">
                    <thead>
                      <tr className="bg-zinc-900 text-white text-[10px] uppercase">
                        <th className="p-2.5">Depth Interval (FT)</th>
                        <th className="p-2.5">Geological Strata</th>
                        <th className="p-2.5">Casing &amp; Filter Assembly</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 font-mono">
                      <tr>
                        <td className="p-2.5 font-bold">000 � {Math.round(studioDepth * 0.25)} FT</td>
                        <td className="p-2.5 font-sans">Top Alluvial Soil &amp; Yellow Clay</td>
                        <td className="p-2.5 font-sans">Plain Blank Casing + Sanitary Seal</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold">{Math.round(studioDepth * 0.25)} � {studioCasingDepth} FT</td>
                        <td className="p-2.5 font-sans">Medium Sand &amp; Silty Clay Layers</td>
                        <td className="p-2.5 font-sans">Plain Blank Casing ({studioDoc.scope})</td>
                      </tr>
                      <tr className="bg-zinc-100">
                        <td className="p-2.5 font-bold">{studioCasingDepth} � {studioStrainerEnd} FT</td>
                        <td className="p-2.5 font-sans font-bold">Coarse Sand &amp; Water-Bearing Gravel Aquifer</td>
                        <td className="p-2.5 font-sans font-bold">Precision Slotted Strainer + Pea Gravel Pack</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold">{studioStrainerEnd} � {studioDepth} FT</td>
                        <td className="p-2.5 font-sans">Compact Clay / Hard Bottom Strata</td>
                        <td className="p-2.5 font-sans">Bail Plug / Sump Pipe &amp; Air Compressor Developed</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="text-[10px] font-extrabold text-emerald-800 uppercase">RECOMMENDED PUMPING UNIT</p>
                      <p className="font-bold text-sm text-zinc-900 mt-0.5">{recommendedPumpHp}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-extrabold text-emerald-800 uppercase">LOWERING DEPTH</p>
                      <p className="font-mono font-black text-sm text-zinc-900 mt-0.5">{Math.round(studioDepth * 0.72)} FT</p>
                    </div>
                  </div>

                  <div className="pt-6 flex justify-between items-end text-xs">
                    <div className="text-zinc-400">Tested via High-Pressure Air Compressor</div>
                    <div className="text-right">
                      <p className="font-black">For, {currentBank.signatory || (currentComp?.name || "Narnarayan Tubewell Company")}</p>
                      <p className="font-bold text-zinc-600 mt-4">Authorized Engineer &amp; Signatory</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {(modal === 'Quotation' || modal === 'Invoice' || modal === 'EditDoc') && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className={`rounded-3xl max-w-2xl w-full p-6 space-y-4 text-xs shadow-2xl my-auto ${ui.cardBg}`}>
            <div className={`flex items-center justify-between border-b pb-3 ${isDark ? 'border-zinc-800' : 'border-stone-300'}`}>
              <h3 className="font-display font-bold text-base">
                {modal === 'EditDoc'
                  ? `Edit ${form.docType} � ${form.partyName || 'Entry'}`
                  : modal === 'Quotation'
                  ? `New Quotation (${(currentComp?.name || "Narnarayan Tubewell Company")})`
                  : `New Official Bill (${(currentComp?.name || "Narnarayan Tubewell Company")})`}
              </h3>
              <button onClick={() => setModal(null)} className="text-zinc-400 hover:text-rose-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDoc} className="space-y-3.5">
              {modal === 'EditDoc' && (
                <div className={`flex items-center justify-between p-2.5 rounded-xl ${ui.innerBoxBg}`}>
                  <span className="font-semibold text-zinc-400">Document Type:</span>
                  <div className="flex space-x-2">
                    {['Quotation', 'Invoice'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setForm({ ...form, docType: t })}
                        className={`px-3 py-1 rounded-lg font-semibold ${form.docType === t ? ui.primaryBtn : 'text-zinc-400'}`}
                      >
                        {t === 'Invoice' ? 'Final Bill' : 'Quotation'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input required placeholder="Client / Party Name *" value={form.partyName} onChange={(e) => setForm({ ...form, partyName: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
                <input required placeholder="Site Location *" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input placeholder="Party GSTIN (Optional, e.g. 24AAKFE...)" value={form.partyGst} onChange={(e) => setForm({ ...form, partyGst: e.target.value.toUpperCase() })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <input placeholder="P.O. No / Reference (Optional)" value={form.poNo} onChange={(e) => setForm({ ...form, poNo: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <input placeholder="Chopda Ref" value={form.chopdaPage} onChange={(e) => setForm({ ...form, chopdaPage: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <input type="number" placeholder="Total Depth (FT)" value={form.footage} onChange={(e) => setForm({ ...form, footage: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <select value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })} className={`w-full p-3 rounded-xl font-semibold ${ui.innerBoxBg}`}>
                  <option value="QUOTATION SENT">QUOTATION SENT</option>
                  <option value="01. ADVANCE LOCKED (30%)">01. ADVANCE LOCKED (30%)</option>
                  <option value="02. DRILLING IN PROGRESS">02. DRILLING IN PROGRESS</option>
                  <option value="03. CASING & FLUSHING DONE">03. CASING &amp; FLUSHING DONE</option>
                  <option value="04. FINAL BILLING DUE">04. FINAL BILLING DUE</option>
                  <option value="PAID IN FULL">PAID IN FULL</option>
                </select>
              </div>

              <div className={`space-y-2 p-3.5 rounded-2xl ${ui.innerBoxBg}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono-num font-bold uppercase text-zinc-400">BOQ Items (Manual Qty &amp; Rate)</span>
                  <button type="button" onClick={addBoqRow} className="text-[11px] font-bold flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Add Row
                  </button>
                </div>

                {boqItems.map((row) => (
                  <div key={row.id} className="grid grid-cols-12 gap-1.5 items-center">
                    <input value={row.desc} onChange={(e) => updateBoqRow(row.id, 'desc', e.target.value)} className={`col-span-6 p-2 rounded-lg text-[11px] ${ui.cardBg}`} />
                    <input type="number" placeholder="Qty" value={row.qty} onChange={(e) => updateBoqRow(row.id, 'qty', e.target.value)} className={`col-span-2 p-2 rounded-lg font-mono-num text-[11px] ${ui.cardBg}`} />
                    <input type="number" step="any" placeholder="Rate ₹" value={row.rate} onChange={(e) => updateBoqRow(row.id, 'rate', e.target.value)} className={`col-span-3 p-2 rounded-lg font-mono-num text-[11px] ${ui.cardBg}`} />
                    <button type="button" onClick={() => removeBoqRow(row.id)} className="col-span-1 text-zinc-400 hover:text-rose-500 flex justify-center">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-2 border-t border-zinc-500/20">
                  {Boolean(currentComp?.hasGst) ? (
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" checked={form.withGst} onChange={(e) => setForm({ ...form, withGst: e.target.checked })} />
                      <span>Apply 18% GST ({currentComp.gst})</span>
                    </label>
                  ) : (
                    <span className="text-zinc-400">Non-GST ({(currentComp?.name || "Narnarayan Tubewell Company")})</span>
                  )}
                  <span className="font-mono-num font-extrabold text-sm">
                    Total: ? {boqGrandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Material Cost ?</label>
                  <input type="number" value={form.materialCost} onChange={(e) => setForm({ ...form, materialCost: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Rig Rent ?</label>
                  <input type="number" value={form.rigCost} onChange={(e) => setForm({ ...form, rigCost: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                </div>
                <div>
                  <label className="text-[10px] text-emerald-500 font-bold block mb-1">Advance / Paid ?</label>
                  <input type="number" value={form.receivedAmount} onChange={(e) => setForm({ ...form, receivedAmount: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                </div>
              </div>

              <button type="submit" className={`w-full py-3.5 rounded-2xl ${ui.primaryBtn}`}>
                {modal === 'EditDoc' ? 'Save & Sync to Cloud' : `Save ${form.docType}`}
              </button>
            </form>
          </div>
        </div>
      )}

      {modal && !['Quotation', 'Invoice', 'EditDoc'].includes(modal) && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className={`rounded-3xl max-w-md w-full p-6 space-y-4 text-xs shadow-2xl my-auto ${ui.cardBg}`}>
            <div className={`flex items-center justify-between border-b pb-3 ${isDark ? 'border-zinc-800' : 'border-stone-300'}`}>
              <h3 className="font-display font-bold text-base">
                {modal === 'DeliveryChallan' && 'Issue Material Delivery Challan'}
                {modal === 'BankQR' && `${(currentComp?.name || "Narnarayan Tubewell Company")} � Bank & UPI`}
                {modal === 'EditBank' && `Edit Bank & UPI (${currentComp.shortName})`}
                {modal === 'EditRig' && 'Update Rig Deployment'}
                {modal === 'EditStock' && 'Update Yard Stock'}
                {modal === 'AddVendor' && 'Add Supplier Purchase Bill'}
                {modal === 'PayVendor' && `Pay Supplier � ${selectedVendor?.vendorName}`}
                {modal === 'PinSettings' && 'Master PIN Security Settings'}
                {modal === 'Reports' && (Boolean(currentComp?.hasGst) ? `CA Summary (${currentComp.gst})` : `Summary (${(currentComp?.name || "Narnarayan Tubewell Company")})`)}
                {modal === 'Expense' && `${editingExpId ? 'Edit' : 'Add'} ${expForm.category}`}
                {modal === 'Payment' && 'Record Partial Payment'}
                {modal === 'Ledger' && `Payment Ledger � ${selectedDoc?.partyName}`}
              </h3>
              <button onClick={() => setModal(null)} className="text-zinc-400 hover:text-rose-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            {modal === 'DeliveryChallan' && (
              <form onSubmit={handleCreateChallan} className="space-y-3">
                <p className="text-zinc-400">??????????? ???? ?? ??? ?????? ? ?????????? ???????? ????? ?? ???.</p>
                <input required placeholder="Destination Site / Party Name *" value={challanForm.siteName} onChange={(e) => setChallanForm({ ...challanForm, siteName: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Select Material from Yard Stock</label>
                  <select value={challanForm.stockId} onChange={(e) => setChallanForm({ ...challanForm, stockId: e.target.value })} className={`w-full p-3 rounded-xl font-semibold ${ui.innerBoxBg}`}>
                    {stockList.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.item} (Available: {s.qty} {s.unit})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input required type="number" placeholder="Quantity Sent *" value={challanForm.qtySent} onChange={(e) => setChallanForm({ ...challanForm, qtySent: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                  <input placeholder="Vehicle / Tempo No" value={challanForm.vehicleNo} onChange={(e) => setChallanForm({ ...challanForm, vehicleNo: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                </div>
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>
                  Issue Challan &amp; Deduct Stock
                </button>
              </form>
            )}

            {modal === 'Purchase' && (
              <form onSubmit={handleSavePurchase} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Category</label>
                    <select
                      value={purchaseForm.category}
                      onChange={(e) => setPurchaseForm({ ...purchaseForm, category: e.target.value })}
                      className={`w-full p-2.5 rounded-xl font-semibold ${ui.innerBoxBg}`}
                    >
                      <option value="Pipe">Pipe</option>
                      <option value="Motor">Motor / Pump</option>
                      <option value="Gravel">Gravel / Kapchi</option>
                      <option value="Other Material">Other Material</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Purchase Date</label>
                    <input
                      type="date"
                      value={purchaseForm.date}
                      onChange={(e) => setPurchaseForm({ ...purchaseForm, date: e.target.value })}
                      className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`}
                    />
                  </div>
                </div>
                <input
                  required
                  placeholder='Item Name (e.g. 8" Jindal MS Pipe / 15HP KSB Motor / 8mm Gravel)'
                  value={purchaseForm.itemName}
                  onChange={(e) => setPurchaseForm({ ...purchaseForm, itemName: e.target.value })}
                  className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`}
                />
                <input
                  placeholder="Supplier / Dealer Name (Optional)"
                  value={purchaseForm.supplierName}
                  onChange={(e) => setPurchaseForm({ ...purchaseForm, supplierName: e.target.value })}
                  className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`}
                />
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Qty</label>
                    <input
                      type="number"
                      step="any"
                      placeholder="Qty"
                      value={purchaseForm.qty}
                      onChange={(e) => setPurchaseForm({ ...purchaseForm, qty: e.target.value })}
                      className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Unit</label>
                    <input
                      placeholder="FT / NOS / TON"
                      value={purchaseForm.unit}
                      onChange={(e) => setPurchaseForm({ ...purchaseForm, unit: e.target.value })}
                      className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Rate (₹)</label>
                    <input
                      type="number"
                      step="any"
                      placeholder="Rate"
                      value={purchaseForm.rate}
                      onChange={(e) => setPurchaseForm({ ...purchaseForm, rate: e.target.value })}
                      className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Total Amount (₹) *</label>
                    <input
                      required
                      type="number"
                      step="any"
                      placeholder={String((Number(purchaseForm.qty || 0) * Number(purchaseForm.rate || 0)) || 'Total ?')}
                      value={purchaseForm.amount}
                      onChange={(e) => setPurchaseForm({ ...purchaseForm, amount: e.target.value })}
                      className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Add to Yard Stock (Optional)</label>
                    <select
                      value={purchaseForm.stockId}
                      onChange={(e) => setPurchaseForm({ ...purchaseForm, stockId: e.target.value })}
                      className={`w-full p-2.5 rounded-xl font-semibold ${ui.innerBoxBg}`}
                    >
                      <option value="">-- Don&apos;t Link Stock --</option>
                      {stockList.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.item} ({s.qty} {s.unit})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <input
                  placeholder="Notes / Bill No (Optional)"
                  value={purchaseForm.notes}
                  onChange={(e) => setPurchaseForm({ ...purchaseForm, notes: e.target.value })}
                  className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`}
                />
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>
                  {editingPurchaseId ? 'Update & Sync Purchase' : 'Save & Sync Purchase'}
                </button>
              </form>
            )}

            {modal === 'AddVendor' && (
              <form onSubmit={handleSaveVendorEntry} className="space-y-3">
                <input required placeholder="Supplier / Dealer Name (e.g. Maheshwari Pipe Co.)" value={vendorForm.vendorName} onChange={(e) => setVendorForm({ ...vendorForm, vendorName: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
                <input required placeholder="Material / Pipe Description" value={vendorForm.itemDesc} onChange={(e) => setVendorForm({ ...vendorForm, itemDesc: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
                <div className="grid grid-cols-2 gap-2">
                  <input required type="number" placeholder="Total Bill Amount ?" value={vendorForm.billAmount} onChange={(e) => setVendorForm({ ...vendorForm, billAmount: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                  <input type="number" placeholder="Paid Now ?" value={vendorForm.paidAmount} onChange={(e) => setVendorForm({ ...vendorForm, paidAmount: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                </div>
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>
                  Save &amp; Sync Supplier Bill
                </button>
              </form>
            )}

            {modal === 'PayVendor' && (
              <form onSubmit={handlePayVendorSubmit} className="space-y-3">
                <input required type="number" placeholder="Payment Amount ?" value={vendorPayAmt} onChange={(e) => setVendorPayAmt(e.target.value)} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold">
                  Record Supplier Payment
                </button>
              </form>
            )}

            {modal === 'EditRig' && (
              <form onSubmit={handleSaveRigUpdate} className="space-y-3">
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Unit Name</label>
                  <input required value={rigEditForm.name} onChange={(e) => setRigEditForm({ ...rigEditForm, name: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Current Site / Location</label>
                  <input required value={rigEditForm.site} onChange={(e) => setRigEditForm({ ...rigEditForm, site: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Operational Status</label>
                  <select value={rigEditForm.status} onChange={(e) => setRigEditForm({ ...rigEditForm, status: e.target.value })} className={`w-full p-2.5 rounded-xl font-bold ${ui.innerBoxBg}`}>
                    <option value="DRILLING LIVE">DRILLING LIVE</option>
                    <option value="STANDBY">STANDBY</option>
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="MAINTENANCE">MAINTENANCE</option>
                  </select>
                </div>
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>
                  Save &amp; Sync Fleet Status
                </button>
              </form>
            )}

            {modal === 'EditStock' && (
              <form onSubmit={handleSaveStockUpdate} className="space-y-3">
                <p className="font-bold">{stockEditForm.item}</p>
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Available Quantity ({stockEditForm.unit})</label>
                  <input required type="number" value={stockEditForm.qty} onChange={(e) => setStockEditForm({ ...stockEditForm, qty: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num text-base font-bold ${ui.innerBoxBg}`} />
                </div>
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>
                  Save &amp; Sync Inventory
                </button>
              </form>
            )}

            {modal === 'PinSettings' && (
              <form onSubmit={handleAdminPinChange} className="space-y-3">
                <p className="text-zinc-400">??? PIN ??? ???? ? ?? Firebase Cloud ??? ??? ?? ???.</p>
                <input type="password" maxLength={4} required placeholder="Current 4-Digit PIN" value={pinChangeForm.oldPin} onChange={(e) => setPinChangeForm({ ...pinChangeForm, oldPin: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <input type="password" maxLength={4} required placeholder="New 4-Digit PIN" value={pinChangeForm.newPin} onChange={(e) => setPinChangeForm({ ...pinChangeForm, newPin: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <input type="password" maxLength={4} required placeholder="Confirm New 4-Digit PIN" value={pinChangeForm.confirmPin} onChange={(e) => setPinChangeForm({ ...pinChangeForm, confirmPin: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                {pinChangeMsg && <p className="font-semibold text-emerald-500">{pinChangeMsg}</p>}
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>
                  Update &amp; Sync Master PIN
                </button>
              </form>
            )}

            {modal === 'EditBank' && (
              <form onSubmit={handleSaveBankDetails} className="space-y-3">
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Account Holder Name</label>
                  <input required value={bankEditForm.accountName} onChange={(e) => setBankEditForm({ ...bankEditForm, accountName: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Bank Name</label>
                    <input required value={bankEditForm.bankName} onChange={(e) => setBankEditForm({ ...bankEditForm, bankName: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">IFSC Code</label>
                    <input required value={bankEditForm.ifsc} onChange={(e) => setBankEditForm({ ...bankEditForm, ifsc: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Account Number</label>
                  <input required value={bankEditForm.accountNo} onChange={(e) => setBankEditForm({ ...bankEditForm, accountNo: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Branch Address</label>
                  <input required value={bankEditForm.branch} onChange={(e) => setBankEditForm({ ...bankEditForm, branch: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-emerald-500 font-semibold block mb-1">UPI ID (for QR Code)</label>
                    <input placeholder="e.g. name@bank" value={bankEditForm.upiId || ''} onChange={(e) => setBankEditForm({ ...bankEditForm, upiId: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Contact Phone</label>
                    <input value={bankEditForm.phone || ''} onChange={(e) => setBankEditForm({ ...bankEditForm, phone: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                  </div>
                </div>
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>
                  Save &amp; Sync Bank Details
                </button>
              </form>
            )}

            {modal === 'Ledger' && selectedDoc && (
              <div className="space-y-3">
                <div className={`p-3 rounded-xl flex justify-between font-mono-num ${ui.innerBoxBg}`}>
                  <span>Total: <strong>₹{Number(selectedDoc.totalAmount).toLocaleString('en-IN')}</strong></span>
                  <span className="text-emerald-500">Paid: <strong>₹{Number(selectedDoc.receivedAmount || 0).toLocaleString('en-IN')}</strong></span>
                </div>

                {!Array.isArray(selectedDoc.payments) || selectedDoc.payments.length === 0 ? (
                  <p className="text-zinc-400 text-center py-4">No Cheque / RTGS / UPI receipts logged yet.</p>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {selectedDoc.payments.map((p) => (
                      <div key={p.id} className={`p-3 rounded-xl flex items-center justify-between gap-2 ${ui.innerBoxBg}`}>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-emerald-500 font-mono-num">
                              + ? {Number(p.amount).toLocaleString('en-IN')}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${ui.softBadge}`}>
                              {p.mode}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-400 font-mono-num">
                            Ref / Cheque: <strong>{p.refNo}</strong> {p.bankName ? `(${p.bankName})` : ''} � {p.date}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeletePaymentEntryWithPin(selectedDoc, p.id)}
                          title="PIN Protected Remove Entry"
                          className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {modal === 'Payment' && (
              <form onSubmit={handleRecordPayment} className="space-y-3">
                <p className="text-zinc-400">
                  Party: <strong>{selectedDoc?.partyName}</strong> � Due: <strong className="text-rose-500 font-mono-num">₹{getDocDue(selectedDoc || {}).toLocaleString('en-IN')}</strong>
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Amount Received (₹)</label>
                    <input required type="number" placeholder="? Amount" value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Payment Mode</label>
                    <select value={payForm.mode} onChange={(e) => setPayForm({ ...payForm, mode: e.target.value })} className={`w-full p-2.5 rounded-xl font-semibold ${ui.innerBoxBg}`}>
                      <option value="Cheque">Cheque</option>
                      <option value="RTGS / NEFT">RTGS / NEFT</option>
                      <option value="UPI">UPI</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Cheque No / UTR Ref</label>
                    <input placeholder="e.g. 000618 / UTR..." value={payForm.refNo} onChange={(e) => setPayForm({ ...payForm, refNo: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                  </div>
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Party Bank Name</label>
                    <input placeholder="e.g. HDFC / SBI" value={payForm.bankName} onChange={(e) => setPayForm({ ...payForm, bankName: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Receipt Date</label>
                  <input type="date" value={payForm.date} onChange={(e) => setPayForm({ ...payForm, date: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                </div>

                <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold">
                  Save &amp; Sync Payment Receipt
                </button>
              </form>
            )}

            {modal === 'BankQR' && (
              <div className="space-y-4">
                {currentBank.upiId && (
                  <div className="bg-white p-4 rounded-xl text-center space-y-2 border border-zinc-200">
                    <img src={getUpiQrUrl(0, currentBank.accountName)} alt={`${currentComp.shortName} UPI QR`} className="w-44 h-44 mx-auto object-contain" />
                    <p className="font-mono font-bold text-zinc-900 text-xs">UPI ID: {currentBank.upiId}</p>
                  </div>
                )}

                <div className={`p-4 rounded-xl space-y-1.5 ${ui.innerBoxBg}`}>
                  <p><strong>Account Name:</strong> {currentBank.accountName}</p>
                  <p><strong>Bank:</strong> {currentBank.bankName}</p>
                  <p className="font-mono-num"><strong>A/c No:</strong> {currentBank.accountNo}</p>
                  <p className="font-mono-num"><strong>IFSC:</strong> {currentBank.ifsc}</p>
                  <p><strong>Branch:</strong> {currentBank.branch}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={openBankEditorWithPin}
                    className={`flex-1 py-3 rounded-xl font-bold flex items-center justify-center space-x-1.5 ${ui.innerBoxBg}`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit (PIN)</span>
                  </button>
                  <button onClick={shareBankDetailsWhatsApp} className="flex-2 py-3 px-4 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Share WhatsApp</span>
                  </button>
                </div>
              </div>
            )}

            {modal === 'Reports' && (
              <div className="space-y-3">
                <div className={`p-4 rounded-2xl space-y-2 font-mono-num ${ui.innerBoxBg}`}>
                  <p className="font-sans"><strong>Company:</strong> {(currentComp?.name || "Narnarayan Tubewell Company")}</p>
                  {Boolean(currentComp?.hasGst) && <p><strong>GSTIN:</strong> {currentComp.gst}</p>}
                  <p><strong>Total Bills:</strong> {corpInvoices.length}</p>
                  <p><strong>Total Billed:</strong> ? {totalBilled.toLocaleString('en-IN')}</p>
                  <p><strong>Total Received:</strong> ? {totalReceived.toLocaleString('en-IN')}</p>
                  <p><strong>Outstanding Due:</strong> ? {totalDue.toLocaleString('en-IN')}</p>
                  <p className="text-emerald-500 font-bold"><strong>Net Profit:</strong> ? {netProfit.toLocaleString('en-IN')} ({profitMargin}%)</p>
                </div>
                {Boolean(currentComp?.hasGst) && (
                  <button onClick={downloadGstr1Csv} className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 ${ui.primaryBtn}`}>
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Download GSTR-1 CSV (Excel for CA)</span>
                  </button>
                )}
                <button onClick={exportBackup} className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold">
                  Download Full Backup (JSON)
                </button>
              </div>
            )}

            {modal === 'Expense' && (
              <form onSubmit={handleSaveExpense} className="space-y-3">
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Expense Category</label>
                  <select
                    value={expForm.category}
                    onChange={(e) => setExpForm({ ...expForm, category: e.target.value })}
                    className={`w-full p-2.5 rounded-xl font-semibold ${ui.innerBoxBg}`}
                  >
                    <option value="Pipes & Material">Pipes &amp; Material</option>
                    <option value="Rig Settlements">Rig &amp; Compressor</option>
                    <option value="Site Labour Cost">Site Labour Cost</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1">Select Linked Site / Party</label>
                  <select
                    value={expForm.docId}
                    onChange={(e) => setExpForm({ ...expForm, docId: e.target.value })}
                    className={`w-full p-2.5 rounded-xl font-semibold ${ui.innerBoxBg}`}
                  >
                    <option value="">-- General / Unlinked Site --</option>
                    {corpDocs.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.partyName} ({d.location})
                      </option>
                    ))}
                  </select>
                </div>

                {!expForm.docId && (
                  <input required placeholder="Site Name" value={expForm.site} onChange={(e) => setExpForm({ ...expForm, site: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                )}

                <input required placeholder="Item / Vendor Description (e.g. 250 Ft UPVC Pipe)" value={expForm.title} onChange={(e) => setExpForm({ ...expForm, title: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input required type="number" placeholder="Amount (₹)" value={expForm.amount} onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })} className={`w-full p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>
                  {editingExpId ? 'Update & Sync Expense' : 'Save & Sync Site Expense'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
