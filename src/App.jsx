import SkoteAdminWorkspace from './SkoteAdminWorkspace';
import SkoteLoginCard from './SkoteLoginCard';
import React, { useState, useEffect, useRef } from 'react';
import {
  Lock, CheckCircle2, FileText, Users, Wrench, Search, Plus, Download, Upload,
  Trash2, Send, MapPin, X, BarChart3, ChevronDown, FileCheck2, Printer, Sun, Moon,
  Award, Edit3, QrCode, ShieldAlert, Receipt, Cloud, ArrowRightLeft, BellRing,
  Settings, TrendingUp, Activity, Truck, Droplets, CalendarDays, Inbox, Building2,
  FileSpreadsheet, CheckCheck, ClipboardList
} from 'lucide-react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import LoginGate, { COMPANIES, CompanyLogo, BrandLogo } from './LoginGate';
import ClientPortal from './ClientPortal';

const INR = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

function getDocPaid(docItem) {
  if (!docItem) return 0;
  if (typeof docItem.paidAmount === 'number') return docItem.paidAmount;
  if (Array.isArray(docItem.payments)) {
    return docItem.payments.reduce((sum, p) => sum + Number(p?.amount || 0), 0);
  }
  return Number(docItem.paid || 0);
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
    scope: '200 Ft • 8" Cement Fiber ISI Class 20 + Airline & Mud Lifting',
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
    boqItems: [{ id: 1, desc: 'Gravel Packing Labour', unit: 'Job', qty: 1, rate: 52956 }],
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
    scope: '880 Ft • 8" x 6.35mm JINDAL Pipe (44 Nos)',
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
    boqItems: [{ id: 1, desc: '880 FOOT NEW BOREWELL LABOUR (WITH MATERIAL)', unit: 'NOS', qty: 2, rate: 222325 }],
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
    scope: '810 Ft • 8" MS New Tubewell Drilling on Labour Basis',
    footage: 810,
    rate: 618,
    totalAmount: 576580,
    receivedAmount: 576580,
    payments: [{ id: 707, amount: 576580, mode: 'Settled / Paid', refNo: 'STC/007', bankName: 'HDFC', date: '2026-06-08' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [{ id: 1, desc: '8" MS New Tubewell Drilling on Labour Basis, Depth: 810 Ft', unit: 'FT', qty: 810, rate: 618 }],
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
    scope: '1010 Ft • 8" MS Casing, Rotary Drilling, Logging, Tanker & Air Compressor',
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
    scope: '590 Ft (295ft x 2 Bor) • 8" Cement Fiber ISI Class 15 + Recharge Screen & Gravel',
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
    scope: '860 Ft • 18" Borehole for 8" Pipe + 8mm Gravel, Clay Ball & Compressor',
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
    scope: '910 Ft • 18" Borehole for 8" Pipe, Kapchi/Clay Packing & Break Washing',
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
    scope: '890 Ft • 8" MS New Tubewell Drilling on Labour Basis',
    footage: 890,
    rate: 552,
    totalAmount: 491280,
    receivedAmount: 491280,
    payments: [{ id: 801, amount: 491280, mode: 'Settled / Paid', refNo: 'GTC/001', bankName: 'IDFC FIRST', date: '2026-06-25' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [{ id: 1, desc: '8" MS New Tubewell Drilling on Labour Basis, Depth: 890 Ft (Only Labour Bill)', unit: 'FT', qty: 890, rate: 552 }],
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
    scope: '880 Ft • 8" MS New Tubewell Drilling on Labour Basis',
    footage: 880,
    rate: 482,
    totalAmount: 424160,
    receivedAmount: 424160,
    payments: [{ id: 802, amount: 424160, mode: 'Settled / Paid', refNo: 'GTC/002', bankName: 'IDFC FIRST', date: '2026-08-01' }],
    materialCost: 0,
    rigCost: 0,
    labourCost: 0,
    withGst: false,
    boqItems: [{ id: 1, desc: '8" MS New Tubewell Drilling on Labour Basis, Depth: 880 Ft (Only Labour Bill)', unit: 'FT', qty: 880, rate: 482 }],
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
  const [maintenanceMode, setMaintenanceMode] = useState(() => localStorage.getItem('dt_maintenance_mode') === 'true');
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

  const requireMasterPin = (title, actionCallback) => {
    setGuardInput('');
    setGuardError('');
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
      setGuardError('ખોટો Master PIN!');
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
        }
        setCloudSynced(true);
      },
      () => setCloudSynced(false)
    );
    return () => unsub();
  }, []);

  const syncStoreToCloud = (nextStore, nextMaint = maintenanceMode, nextPin = savedPin, nextBanks = bankProfiles) => {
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
    syncStoreToCloud({ ...store, leads: [newLead, ...(store.leads || [])] });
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

  const [expForm, setExpForm] = useState({ category: 'Pipes & Material', docId: '', title: '', site: '', amount: '', date: todayIso });
  const [payForm, setPayForm] = useState({ amount: '', mode: 'Cheque', refNo: '', bankName: '', date: todayIso, note: '' });
  const [vendorForm, setVendorForm] = useState({ vendorName: '', itemDesc: '', billAmount: '', paidAmount: '', date: todayIso });
  const [vendorPayAmt, setVendorPayAmt] = useState('');
  const [editingPurchaseId, setEditingPurchaseId] = useState(null);
  const [purchaseForm, setPurchaseForm] = useState({
    category: 'Pipe', itemName: '', supplierName: '', qty: '', unit: 'FT', rate: '', amount: '', stockId: '', date: todayIso, notes: '',
  });
  const [challanForm, setChallanForm] = useState({ siteName: '', vehicleNo: '', stockId: 'stk-1', qtySent: '', remarks: '' });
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
      <SkoteLoginCard
        defaultDivision="NTC"
        onAuthenticated={({ division, rememberMe }) => {
          const corpCode = division || 'NTC';
          try {
            if (rememberMe) sessionStorage.setItem('dt_skote_auth', '1');
            sessionStorage.setItem('dt_skote_division', corpCode);
          } catch {}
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

  const ui = {
    pageBg: isDark ? 'dt-poster-dark text-zinc-100' : 'dt-poster-light text-zinc-900',
    sidebarBg: isDark ? 'bg-[#111216] border-zinc-800' : 'bg-white border-stone-300',
    cardBg: isDark ? 'bg-[#14151A] border border-zinc-800 shadow-xl' : 'bg-white border border-stone-300/90 shadow-md',
    innerBoxBg: isDark ? 'bg-[#09090B] border border-zinc-800' : 'bg-[#F5F2EC] border border-stone-300/80',
    primaryBtn: 'bg-[#121214] hover:bg-zinc-800 text-[#F5DC8B] border border-[#C59B27]/50 font-bold shadow-sm',
    softBadge: isDark ? 'bg-zinc-800 text-zinc-200 border border-zinc-700' : 'bg-[#F5F2EC] text-zinc-800 border border-stone-300',
  };

  const getLinkedExpenseTotal = (docId) => corpExpenses.filter((e) => String(e.docId) === String(docId)).reduce((s, e) => s + Number(e.amount || 0), 0);
  const getDocTotalCost = (d) => Number(d.materialCost || 0) + Number(d.rigCost || 0) + Number(d.labourCost || 0) + getLinkedExpenseTotal(d.id);
  const getDocDue = (d) => Math.max(0, Number(d.totalAmount || 0) - Number(d.receivedAmount || 0));
  const getDocSettled = (d) => Number(d.totalAmount || 0) > 0 && getDocDue(d) <= 0;
  const getDocStageLabel = (d) => (getDocSettled(d) ? 'SETTLED IN FULL' : d.stage === 'PAID IN FULL' ? '04. FINAL BILLING DUE' : (d.stage || '04. FINAL BILLING DUE'));

  const totalBilled = corpDocs.reduce((s, d) => s + Number(d.totalAmount || 0), 0);
  const totalReceived = corpDocs.reduce((s, d) => s + Number(d.receivedAmount || 0), 0);
  const totalDue = corpDocs.reduce((s, d) => s + getDocDue(d), 0);
  const totalFootage = corpDocs.reduce((s, d) => s + Number(d.footage || 0), 0);
  const collectionPercent = totalBilled > 0 ? Math.min(100, Math.round((totalReceived / totalBilled) * 100)) : 0;

  const todayBilled = corpDocs.filter((d) => d.date === todayIso && d.type === 'Invoice').reduce((s, d) => s + Number(d.totalAmount || 0), 0);
  const todayCollected = corpDocs.reduce((sum, d) => sum + (Array.isArray(d.payments) ? d.payments.filter((p) => p.date === todayIso).reduce((ps, p) => ps + Number(p.amount || 0), 0) : 0), 0);
  const todayExpense = corpExpenses.filter((e) => e.date === todayIso).reduce((s, e) => s + Number(e.amount || 0), 0);

  const groupTotalBilled = store.docs.reduce((s, d) => s + Number(d.totalAmount || 0), 0);
  const groupTotalDue = store.docs.reduce((s, d) => s + getDocDue(d), 0);

  const totalExpensesAll = corpDocs.reduce((s, d) => s + Number(d.materialCost || 0) + Number(d.rigCost || 0) + Number(d.labourCost || 0), 0) + corpExpenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const netProfit = totalBilled - totalExpensesAll;
  const profitMargin = totalBilled > 0 ? ((netProfit / totalBilled) * 100).toFixed(1) : '100.0';
  const pendingAccountsCount = corpDocs.filter((d) => getDocDue(d) > 0).length;

  const partyMap = {};
  corpDocs.forEach((d) => {
    const key = (d.partyName || 'UNKNOWN PARTY').trim().toUpperCase();
    if (!partyMap[key]) partyMap[key] = { partyName: d.partyName, sites: new Set(), totalBilled: 0, totalPaid: 0, totalDue: 0, totalFootage: 0, docCount: 0, latestDoc: d };
    partyMap[key].sites.add(d.location);
    partyMap[key].totalBilled += Number(d.totalAmount || 0);
    partyMap[key].totalPaid += Number(d.receivedAmount || 0);
    partyMap[key].totalDue += getDocDue(d);
    partyMap[key].totalFootage += Number(d.footage || 0);
    partyMap[key].docCount += 1;
  });
  const partySummaries = Object.values(partyMap).filter((p) => p.partyName.toLowerCase().includes(search.toLowerCase()));
  const filterBySearch = (list) => list.filter((d) => {
    const q = search.toLowerCase();
    return d.partyName.toLowerCase().includes(q) || d.location.toLowerCase().includes(q) || d.refNo.toLowerCase().includes(q) || (d.chopdaPage || '').toLowerCase().includes(q);
  });

  const updateBoqRow = (id, field, value) => setBoqItems((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  const addBoqRow = () => setBoqItems((prev) => [...prev, { id: Date.now(), desc: 'Slotted Strainer Pipe / Gravel / Flushing', unit: 'FT', qty: 100, rate: 0 }]);
  const removeBoqRow = (id) => { if (boqItems.length > 1) setBoqItems((prev) => prev.filter((r) => r.id !== id)); };
  const boqSubTotal = boqItems.reduce((s, r) => s + Number(r.qty || 0) * Number(r.rate || 0), 0);
  const boqGrandTotal = Boolean(currentComp?.hasGst) && form.withGst ? Math.round(boqSubTotal * 1.18) : Math.round(boqSubTotal);

  const openCreateModal = (type, prefill = null) => {
    setEditingDocId(null);
    setForm({
      docType: type, partyName: prefill?.clientName || '', partyGst: '', poNo: '', location: prefill?.clientSite || '', phone: prefill?.clientPhone || '',
      chopdaPage: `Page ${String(corpDocs.length + 1).padStart(2, '0')}`, scope: prefill?.pipeType || '8" Cement Fiber ISI Class 20 + Flushing',
      footage: '', receivedAmount: '', materialCost: '', rigCost: '', labourCost: '',
      stage: type === 'Quotation' ? 'QUOTATION SENT' : '01. ADVANCE LOCKED (30%)', withGst: Boolean(currentComp?.hasGst),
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
        docType: docItem.type || 'Invoice', partyName: docItem.partyName || '', partyGst: docItem.partyGst || '', poNo: docItem.poNo || '',
        location: docItem.location || '', phone: docItem.phone || '', chopdaPage: docItem.chopdaPage || 'Page 01', scope: docItem.scope || '',
        footage: docItem.footage || '', receivedAmount: docItem.receivedAmount || '', materialCost: docItem.materialCost || '',
        rigCost: docItem.rigCost || '', labourCost: docItem.labourCost || '',
        stage: docItem.stage === 'PAID IN FULL' ? '04. FINAL BILLING DUE' : (docItem.stage || '01. ADVANCE LOCKED (30%)'),
        withGst: docItem.withGst !== undefined ? docItem.withGst : Boolean(currentComp?.hasGst),
      });
      setBoqItems(docItem.boqItems?.length ? docItem.boqItems : [{ id: 1, desc: docItem.scope || 'Borewell Drilling', unit: 'FT', qty: Number(docItem.footage || 0), rate: Number(docItem.rate || 0) }]);
      setModal('EditDoc');
    });
  };

  const handleQuickMarkPaidWithPin = (docItem) => {
    const due = getDocDue(docItem);
    if (due <= 0) return;
    requireMasterPin(`Mark Bill Paid in Full (${INR(due)}): ${docItem.partyName}`, () => {
      const paymentEntry = { id: Date.now(), amount: due, mode: 'Settled in Full', refNo: docItem.refNo, bankName: currentBank.bankName, date: todayIso };
      syncStoreToCloud({
        ...store,
        docs: store.docs.map((d) => d.id === docItem.id ? { ...d, receivedAmount: Number(d.totalAmount), stage: 'PAID IN FULL', payments: [paymentEntry, ...(Array.isArray(d.payments) ? d.payments : [])] } : d),
      });
    });
  };

  const convertQuoteToBillWithPin = (quoteDoc) => {
    requireMasterPin(`Convert Quotation to Bill: ${quoteDoc.partyName}`, () => {
      const nextNum = String(corpDocs.filter((d) => d.type === 'Invoice').length + 1).padStart(3, '0');
      const convertedBill = { ...quoteDoc, id: Date.now(), type: 'Invoice', refNo: `2026-27/${nextNum}`, date: todayIso, stage: '01. ADVANCE LOCKED (30%)' };
      syncStoreToCloud({ ...store, docs: [convertedBill, ...store.docs] });
      setActiveNav('bills');
    });
  };

  const handleSaveDoc = (e) => {
    e.preventDefault();
    const derivedFootage = Number(form.footage) || Number(boqItems[0]?.qty || 0);
    const isSettledNow = Number(form.receivedAmount || 0) >= boqGrandTotal && boqGrandTotal > 0;
    const finalStage = isSettledNow ? 'PAID IN FULL' : form.stage;
    let nextStore;
    if (modal === 'EditDoc' && editingDocId) {
      nextStore = {
        ...store,
        docs: store.docs.map((d) => d.id === editingDocId ? {
          ...d, type: form.docType, partyName: form.partyName, partyGst: form.partyGst, poNo: form.poNo, location: form.location,
          phone: form.phone, chopdaPage: form.chopdaPage, scope: form.scope, footage: derivedFootage, receivedAmount: Number(form.receivedAmount || 0),
          materialCost: Number(form.materialCost || 0), rigCost: Number(form.rigCost || 0), labourCost: Number(form.labourCost || 0),
          stage: finalStage, withGst: form.withGst, totalAmount: boqGrandTotal, boqItems: [...boqItems],
        } : d),
      };
    } else {
      const nextNum = String(corpDocs.length + 1).padStart(3, '0');
      const initPaid = Number(form.receivedAmount || 0);
      const newDoc = {
        id: Date.now(), corp, type: form.docType, refNo: `${corp}/${nextNum}`, date: todayIso, partyName: form.partyName, partyGst: form.partyGst,
        poNo: form.poNo, location: form.location, phone: form.phone, chopdaPage: form.chopdaPage, scope: form.scope, footage: derivedFootage,
        receivedAmount: initPaid, payments: initPaid > 0 ? [{ id: Date.now(), amount: initPaid, mode: 'Initial Advance', refNo: '-', bankName: '-', date: todayIso }] : [],
        materialCost: Number(form.materialCost || 0), rigCost: Number(form.rigCost || 0), labourCost: Number(form.labourCost || 0),
        stage: finalStage, withGst: form.withGst, totalAmount: boqGrandTotal, boqItems: [...boqItems],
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
    const entry = { id: Date.now(), amount: added, mode: payForm.mode, refNo: payForm.refNo || 'N/A', bankName: payForm.bankName || '', date: payForm.date || todayIso, note: payForm.note || '' };
    syncStoreToCloud({
      ...store,
      docs: store.docs.map((d) => {
        if (d.id !== selectedDoc.id) return d;
        const newRec = Number(d.receivedAmount || 0) + added;
        return { ...d, receivedAmount: newRec, stage: newRec >= Number(d.totalAmount) ? 'PAID IN FULL' : d.stage, payments: [entry, ...(d.payments || [])] };
      }),
    });
    setPayForm({ amount: '', mode: 'Cheque', refNo: '', bankName: '', date: todayIso, note: '' });
    setModal(null);
  };

  const handleDeletePaymentEntryWithPin = (docItem, paymentId) => {
    requireMasterPin(`Delete Payment Entry from ${docItem.partyName}`, () => {
      const nextStore = {
        ...store,
        docs: store.docs.map((d) => {
          if (d.id !== docItem.id) return d;
          const updated = (d.payments || []).filter((p) => p.id !== paymentId);
          const rec = updated.reduce((s, p) => s + Number(p.amount || 0), 0);
          return { ...d, payments: updated, receivedAmount: rec, stage: rec >= Number(d.totalAmount) ? 'PAID IN FULL' : '04. FINAL BILLING DUE' };
        }),
      };
      syncStoreToCloud(nextStore);
      setSelectedDoc(nextStore.docs.find((d) => d.id === docItem.id) || null);
    });
  };

  const handleSaveExpense = (e) => {
    e.preventDefault();
    const linkedDoc = corpDocs.find((d) => String(d.id) === String(expForm.docId));
    const siteLabel = linkedDoc ? `${linkedDoc.partyName} (${linkedDoc.location})` : expForm.site || 'General Site';
    const nextExpenses = editingExpId
      ? store.expenses.map((item) => (item.id === editingExpId ? { ...item, ...expForm, site: siteLabel } : item))
      : [{ id: Date.now(), corp, ...expForm, site: siteLabel }, ...store.expenses];
    syncStoreToCloud({ ...store, expenses: nextExpenses });
    setEditingExpId(null);
    setExpForm({ category: 'Pipes & Material', docId: '', title: '', site: '', amount: '', date: todayIso });
    setModal(null);
  };

  const handleEditExpenseWithPin = (expItem) => {
    requireMasterPin(`Edit Expense: ${expItem.title}`, () => {
      setEditingExpId(expItem.id);
      setExpForm({ category: expItem.category, docId: expItem.docId || '', title: expItem.title, site: expItem.site, amount: expItem.amount, date: expItem.date || todayIso });
      setModal('Expense');
    });
  };

  const handleDeleteExpenseWithPin = (expItem) => {
    requireMasterPin(`Delete Expense: ${expItem.title}`, () => syncStoreToCloud({ ...store, expenses: store.expenses.filter((e) => e.id !== expItem.id) }));
  };

  const handleDeleteDocWithPin = (docItem) => {
    requireMasterPin(`Delete Record: ${docItem.partyName}`, () => syncStoreToCloud({ ...store, docs: store.docs.filter((d) => d.id !== docItem.id) }));
  };

  const handleSavePurchase = (e) => {
    e.preventDefault();
    const qtyNum = Number(purchaseForm.qty || 0);
    const rateNum = Number(purchaseForm.rate || 0);
    const computedAmt = Number(purchaseForm.amount) > 0 ? Number(purchaseForm.amount) : qtyNum * rateNum;
    if (computedAmt <= 0) return;
    const existingItem = editingPurchaseId ? (store.purchases || []).find((p) => p.id === editingPurchaseId) : null;
    let nextStock = [...stockList];
    if (purchaseForm.stockId && qtyNum > 0) {
      const prevLinkedQty = existingItem && existingItem.stockId === purchaseForm.stockId ? Number(existingItem.qty || 0) : 0;
      const diffQty = qtyNum - prevLinkedQty;
      nextStock = nextStock.map((s) => (s.id === purchaseForm.stockId ? { ...s, qty: Math.max(0, Number(s.qty || 0) + diffQty) } : s));
    }
    const record = {
      id: editingPurchaseId || Date.now(), corp, category: purchaseForm.category, itemName: purchaseForm.itemName,
      supplierName: purchaseForm.supplierName || 'Direct Purchase', qty: qtyNum, unit: purchaseForm.unit || 'NOS', rate: rateNum,
      amount: computedAmt, stockId: purchaseForm.stockId || '', date: purchaseForm.date || todayIso, notes: purchaseForm.notes || '',
    };
    const nextPurchases = editingPurchaseId ? (store.purchases || []).map((p) => (p.id === editingPurchaseId ? record : p)) : [record, ...(store.purchases || [])];
    syncStoreToCloud({ ...store, purchases: nextPurchases, stock: nextStock });
    setEditingPurchaseId(null);
    setPurchaseForm({ category: 'Pipe', itemName: '', supplierName: '', qty: '', unit: 'FT', rate: '', amount: '', stockId: '', date: todayIso, notes: '' });
    setModal(null);
  };

  const handleDeletePurchaseWithPin = (purItem) => {
    requireMasterPin(`Delete Purchase: ${purItem.itemName}`, () => {
      let nextStock = [...stockList];
      if (purItem.stockId && Number(purItem.qty || 0) > 0) {
        nextStock = nextStock.map((s) => (s.id === purItem.stockId ? { ...s, qty: Math.max(0, Number(s.qty || 0) - Number(purItem.qty || 0)) } : s));
      }
      syncStoreToCloud({ ...store, purchases: (store.purchases || []).filter((p) => p.id !== purItem.id), stock: nextStock });
    });
  };

  const handleSaveVendorEntry = (e) => {
    e.preventDefault();
    const newVendor = { id: Date.now(), corp, vendorName: vendorForm.vendorName, itemDesc: vendorForm.itemDesc, billAmount: Number(vendorForm.billAmount || 0), paidAmount: Number(vendorForm.paidAmount || 0), date: vendorForm.date || todayIso };
    syncStoreToCloud({ ...store, vendors: [newVendor, ...(store.vendors || [])] });
    setVendorForm({ vendorName: '', itemDesc: '', billAmount: '', paidAmount: '', date: todayIso });
    setModal(null);
  };

  const handlePayVendorSubmit = (e) => {
    e.preventDefault();
    if (!selectedVendor || Number(vendorPayAmt || 0) <= 0) return;
    syncStoreToCloud({ ...store, vendors: (store.vendors || []).map((v) => (v.id === selectedVendor.id ? { ...v, paidAmount: Number(v.paidAmount || 0) + Number(vendorPayAmt) } : v)) });
    setVendorPayAmt('');
    setModal(null);
  };

  const handleCreateChallan = (e) => {
    e.preventDefault();
    const stk = stockList.find((s) => s.id === challanForm.stockId) || stockList[0];
    const qtyNum = Number(challanForm.qtySent || 0);
    if (qtyNum <= 0) return;
    const newChallan = { id: Date.now(), corp, challanNo: `DC-${String((store.challans || []).length + 1).padStart(3, '0')}`, siteName: challanForm.siteName, vehicleNo: challanForm.vehicleNo || 'Tempo / Truck', itemName: stk.item, unit: stk.unit, qtySent: qtyNum, remarks: challanForm.remarks, date: todayIso };
    const nextStock = stockList.map((s) => (s.id === stk.id ? { ...s, qty: Math.max(0, Number(s.qty || 0) - qtyNum) } : s));
    syncStoreToCloud({ ...store, stock: nextStock, challans: [newChallan, ...(store.challans || [])] });
    setChallanForm({ siteName: '', vehicleNo: '', stockId: 'stk-1', qtySent: '', remarks: '' });
    setModal(null);
  };

  const shareChallanWhatsApp = (ch) => {
    const msg = `*MATERIAL DELIVERY CHALLAN — ${currentComp?.name || 'Narnarayan Tubewell Company'}*%0A*Challan No:* ${ch.challanNo} (${ch.date})%0A*Site:* ${ch.siteName}%0A*Material:* ${ch.itemName} (${ch.qtySent} ${ch.unit})%0A*Vehicle:* ${ch.vehicleNo}`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const downloadGstr1Csv = () => {
    const gstInvoices = corpInvoices.filter((d) => Boolean(currentComp?.hasGst) && d.withGst !== false);
    const headers = ['Invoice No', 'Date', 'Party Name', 'Party GSTIN', 'Site Location', 'Taxable Value', 'CGST (9%)', 'SGST (9%)', 'Grand Total'];
    const rows = gstInvoices.map((inv) => {
      const grand = Number(inv.totalAmount || 0);
      const taxable = Math.round(grand / 1.18);
      const halfTax = Math.round((grand - taxable) / 2);
      return [inv.refNo, inv.date, `"${(inv.partyName || '').replace(/"/g, '""')}"`, inv.partyGst || 'URP', `"${(inv.location || '').replace(/"/g, '""')}"`, taxable, halfTax, halfTax, grand].join(',');
    });
    const link = document.createElement('a');
    link.href = encodeURI('data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n'));
    link.download = `${corp}_GSTR1_CA_Statement_${todayIso}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveRigUpdate = (e) => { e.preventDefault(); syncStoreToCloud({ ...store, rigs: rigsList.map((r) => (r.id === rigEditForm.id ? { ...r, ...rigEditForm } : r)) }); setModal(null); };
  const handleSaveStockUpdate = (e) => { e.preventDefault(); syncStoreToCloud({ ...store, stock: stockList.map((s) => (s.id === stockEditForm.id ? { ...s, qty: Math.max(0, Number(stockEditForm.qty || 0)) } : s)) }); setModal(null); };

  const toggleMaintenanceWithPin = () => {
    requireMasterPin(maintenanceMode ? 'Set Website LIVE' : 'Maintenance Mode', () => {
      const next = !maintenanceMode;
      setMaintenanceMode(next);
      localStorage.setItem('dt_maintenance_mode', String(next));
      syncStoreToCloud(store, next, savedPin, bankProfiles);
    });
  };

  const openBankEditorWithPin = () => requireMasterPin(`Edit Bank (${currentComp.shortName})`, () => { setBankEditForm({ ...currentBank }); setModal('EditBank'); });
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
    if (pinChangeForm.oldPin !== savedPin) return setPinChangeMsg('Current PIN ખોટો છે!');
    if (!/^\d{4}$/.test(pinChangeForm.newPin)) return setPinChangeMsg('નવો PIN 4 આંકડાનો હોવો જોઈએ.');
    if (pinChangeForm.newPin !== pinChangeForm.confirmPin) return setPinChangeMsg('બંને PIN સરખા નથી.');
    handleUpdateMasterPin(pinChangeForm.newPin);
    setPinChangeForm({ oldPin: '', newPin: '', confirmPin: '' });
    setPinChangeMsg('Master PIN બદલાઈ ગયો!');
  };

  const sendWhatsAppReminder = (docItem) => {
    const due = getDocDue(docItem);
    const msg = `*Payment Reminder — ${currentComp?.name || 'Narnarayan Tubewell Company'}*%0AParty: *${docItem.partyName}* (${docItem.refNo})%0ATotal: ${INR(docItem.totalAmount)} | Due: ${INR(due)}%0ABank: ${currentBank.bankName} | A/c: ${currentBank.accountNo} | IFSC: ${currentBank.ifsc}`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify({ ...store, bankProfiles }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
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
        requireMasterPin('Restore Backup', () => {
          const nextStore = { docs: parsed.docs || [], expenses: parsed.expenses || [], rigs: parsed.rigs || INITIAL_RIGS, stock: parsed.stock || INITIAL_STOCK, leads: parsed.leads || [], vendors: parsed.vendors || [], challans: parsed.challans || [], purchases: parsed.purchases || [] };
          const nextBanks = parsed.bankProfiles ? { ...bankProfiles, ...parsed.bankProfiles } : bankProfiles;
          setBankProfiles(nextBanks);
          syncStoreToCloud(nextStore, maintenanceMode, savedPin, nextBanks);
        });
      } catch { alert('Invalid backup file.'); }
    };
    reader.readAsText(file);
  };

  const studioItems = studioDoc?.boqItems?.length ? studioDoc.boqItems : studioDoc ? [{ id: 1, desc: studioDoc.scope || 'Tube Well Drilling', unit: 'FT', qty: Number(studioDoc.footage || 0), rate: Number(studioDoc.rate || 0) }] : [];
  const studioSubTotal = studioItems.reduce((sum, it) => sum + Number(it.qty || 0) * Number(it.rate || 0), 0);
  const studioApplyGst = Boolean(currentComp?.hasGst) && studioDoc?.withGst !== false;
  const studioCgst = studioApplyGst ? Math.round(studioSubTotal * 0.09) : 0;
  const studioSgst = studioApplyGst ? Math.round(studioSubTotal * 0.09) : 0;
  const studioGrandTotal = studioSubTotal + studioCgst + studioSgst;
  const studioReceived = Number(studioDoc?.receivedAmount || 0);
  const studioDue = Math.max(0, studioGrandTotal - studioReceived);
  const studioDepth = Number(studioDoc?.footage || 600);
  const studioWaterLevel = Math.round(studioDepth * 0.35);

  const getUpiQrUrl = (amount = 0, note = 'Borewell Payment') => {
    if (!currentBank.upiId) return '';
    const upiLink = `upi://pay?pa=${currentBank.upiId}&pn=${encodeURIComponent(currentBank.accountName)}${amount > 0 ? `&am=${amount}` : ''}&cu=INR&tn=${encodeURIComponent(note)}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiLink)}`;
  };

  const shareStudioWhatsApp = () => {
    if (!studioDoc) return;
    const msg = `*${currentComp?.name || 'Narnarayan Tubewell Company'}*%0A${studioDoc.type.toUpperCase()} (${studioDoc.refNo})%0AParty: ${studioDoc.partyName}%0AGrand Total: ${INR(studioGrandTotal)} | Due: ${INR(studioDue)}`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const shareBankDetailsWhatsApp = () => {
    const msg = `*${currentBank.accountName}*%0ABank: ${currentBank.bankName} | A/c: ${currentBank.accountNo} | IFSC: ${currentBank.ifsc}`;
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
    if (filtered.length === 0) return <div className={`rounded-3xl p-10 text-center text-xs text-zinc-400 ${ui.cardBg}`}>{emptyLabel}</div>;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((docItem) => {
          const due = getDocDue(docItem);
          const siteCost = getDocTotalCost(docItem);
          const siteProfit = Number(docItem.totalAmount) - siteCost;
          const isPaid = getDocSettled(docItem);
          return (
            <div key={docItem.id} className={`rounded-3xl p-5 space-y-4 ${ui.cardBg}`}>
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] font-mono-num font-bold px-2.5 py-1 rounded-lg ${isPaid ? 'bg-emerald-500/15 text-emerald-500' : ui.softBadge}`}>{getDocStageLabel(docItem)}</span>
                <span className="text-[11px] font-mono-num text-zinc-400">{docItem.refNo} • {docItem.chopdaPage || 'Page 01'}</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-base uppercase">{docItem.partyName}</h3>
                <p className="text-xs text-zinc-400 flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5 shrink-0" />{docItem.location}</p>
              </div>
              <div className={`grid grid-cols-3 gap-2 p-3 rounded-xl text-[11px] ${ui.innerBoxBg}`}>
                <div><span className="text-zinc-400 block text-[10px]">Gross Bill</span><strong className="font-mono-num">{INR(docItem.totalAmount)}</strong></div>
                <div><span className="text-zinc-400 block text-[10px]">Site Cost</span><strong className="font-mono-num">{INR(siteCost)}</strong></div>
                <div><span className="text-zinc-400 block text-[10px]">Net Profit</span><strong className="font-mono-num text-emerald-500">{INR(siteProfit)}</strong></div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-500/20">
                <div>
                  <p className="text-sm font-extrabold font-mono-num">{INR(docItem.totalAmount)}</p>
                  <p className={`text-[11px] font-bold font-mono-num ${isPaid ? 'text-emerald-500' : 'text-rose-500'}`}>{isPaid ? 'Due: ₹0' : `Due: ${INR(due)}`}</p>
                </div>
                <div className="flex items-center flex-wrap gap-1.5">
                  <button onClick={() => openEditModalWithPin(docItem)} className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${ui.innerBoxBg}`}>Edit</button>
                  {docItem.type === 'Quotation' && <button onClick={() => convertQuoteToBillWithPin(docItem)} className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${ui.softBadge}`}>To Bill</button>}
                  <button onClick={() => { setSelectedDoc(docItem); setModal('Ledger'); }} className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${ui.innerBoxBg}`}>Ledger ({docItem.payments?.length || 0})</button>
                  <button onClick={() => { setStudioDoc(docItem); setStudioTab('A4_DOC'); }} className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${ui.innerBoxBg}`}>A4</button>
                  {!isPaid && <button onClick={() => handleQuickMarkPaidWithPin(docItem)} className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Mark Paid</button>}
                  <button onClick={() => handleDeleteDocWithPin(docItem)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500"><Trash2 className="w-3.5 h-3.5" /></button>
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
              <p className="text-[11px] text-zinc-400 flex items-center gap-1"><Cloud className={`w-3 h-3 ${cloudSynced ? 'text-emerald-500' : 'text-zinc-400'}`} /><span>{cloudSynced ? 'DB & Cloud Saved' : 'Syncing DB...'}</span></p>
            </div>
          </div>

          <div className="relative">
            <button type="button" onClick={() => setSwitcherOpen(!switcherOpen)} className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between ${ui.innerBoxBg}`}>
              <div className="flex items-center space-x-3 min-w-0 pr-2">
                <CompanyLogo code={corp} size="sm" />
                <div className="min-w-0">
                  <p className="font-mono-num font-extrabold text-xs text-[#B88E28]">{corp}</p>
                  <p className="font-display font-bold text-xs truncate">{currentComp?.name || 'Narnarayan Tubewell Company'}</p>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0" />
            </button>
            {switcherOpen && (
              <div className={`absolute left-0 right-0 mt-1.5 rounded-2xl p-1.5 shadow-xl z-50 space-y-1 border ${ui.cardBg}`}>
                {COMPANIES.map((c) => (
                  <button key={c.code} type="button" onClick={() => { setAuthenticatedCorp(c.code); setSwitcherOpen(false); }} className="w-full text-left p-2.5 rounded-xl hover:bg-zinc-500/10 flex items-center justify-between">
                    <span className="text-xs font-bold">{c.code} — {c.name}</span>
                    {c.code === corp && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button key={item.id} onClick={() => setActiveNav(item.id)} className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold ${active ? ui.primaryBtn : 'text-zinc-500 hover:bg-zinc-500/10'}`}>
                  <span className="flex items-center space-x-2.5"><Icon className="w-4 h-4" /><span>{item.label}</span></span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-mono-num bg-zinc-500/15">{item.count}</span>
                </button>
              );
            })}
          </nav>

          <div className={`p-3.5 rounded-2xl space-y-2 text-[11px] ${ui.innerBoxBg}`}>
            <p className="text-[9px] font-mono-num font-bold uppercase text-zinc-400">GROUP TOTAL (NTC + STC + GTC)</p>
            <div className="flex justify-between"><span>Total Billed</span><strong className="font-mono-num">{INR(groupTotalBilled)}</strong></div>
            <div className="flex justify-between"><span>Total Due</span><strong className={`font-mono-num ${groupTotalDue > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>{INR(groupTotalDue)}</strong></div>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-500/20 space-y-2">
          <div className={`px-3 py-2.5 rounded-xl flex items-center justify-between ${ui.innerBoxBg}`}>
            <div className="flex items-center space-x-2"><Award className="w-4 h-4 text-[#B88E28]" /><span className="text-xs font-bold">{currentBank.signatory || 'Pratham Patel'}</span></div>
            <button onClick={() => { setPinChangeMsg(''); setModal('PinSettings'); }} className="p-1.5 rounded-lg text-zinc-400"><Settings className="w-3.5 h-3.5" /></button>
          </div>
          <button onClick={() => { setAuthenticatedCorp(null); setShowAdminGate(false); }} className="w-full flex items-center justify-center space-x-2 py-2 rounded-xl border border-zinc-500/25 text-xs font-semibold"><Lock className="w-3.5 h-3.5" /><span>Lock &amp; Exit to Portal</span></button>
          <div className="flex gap-2">
            <button onClick={exportBackup} className={`flex-1 py-2 rounded-xl text-xs font-semibold ${ui.innerBoxBg}`}>Backup</button>
            <button onClick={() => fileRef.current?.click()} className={`flex-1 py-2 rounded-xl text-xs font-semibold ${ui.innerBoxBg}`}>Restore</button>
            <input ref={fileRef} type="file" accept=".json" onChange={importBackup} className="hidden" />
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col justify-between overflow-x-hidden print:hidden">
        <div>
          <header className={`min-h-16 border-b px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5 ${ui.sidebarBg}`}>
            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search party, site, chopda..." className={`w-full rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none ${ui.innerBoxBg}`} />
            </div>
            <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
              <button onClick={() => setModal('BankQR')} className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${ui.innerBoxBg}`}><QrCode className="w-3.5 h-3.5" /><span>Bank / UPI</span></button>
              <button onClick={toggleMaintenanceWithPin} className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${maintenanceMode ? 'bg-rose-600 text-white' : 'bg-emerald-600/15 text-emerald-500'}`}><Wrench className="w-3.5 h-3.5" /><span>{maintenanceMode ? 'Maint: ON' : 'Site: LIVE'}</span></button>
              <button onClick={toggleTheme} className={`p-2 rounded-xl ${ui.innerBoxBg}`}>{isDark ? <Sun className="w-4 h-4 text-[#E5C158]" /> : <Moon className="w-4 h-4" />}</button>
              <button onClick={() => openCreateModal('Quotation')} className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 ${ui.innerBoxBg}`}><Plus className="w-3.5 h-3.5" /><span>Quote</span></button>
              <button onClick={() => openCreateModal('Invoice')} className={`px-3.5 py-2 rounded-xl text-xs flex items-center gap-1 ${ui.primaryBtn}`}><Plus className="w-3.5 h-3.5" /><span>Bill</span></button>
            </div>
          </header>

          <main className="p-4 sm:p-6 space-y-6">
            {activeNav === 'overview' && (
              <>
                <div className={`rounded-3xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs ${ui.cardBg}`}>
                  <div className={`p-4 rounded-2xl ${ui.innerBoxBg}`}>
                    <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">DIVISION PURCHASES (PIPE/MOTOR/GRAVEL)</span>
                    <p className="font-mono-num text-xl font-extrabold mt-1">{INR(corpPurchases.reduce((s, p) => s + Number(p.amount || 0), 0))}</p>
                  </div>
                  <div className={`p-4 rounded-2xl ${ui.innerBoxBg}`}>
                    <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">SITE &amp; RIG EXPENSES</span>
                    <p className="font-mono-num text-xl font-extrabold mt-1 text-amber-500">{INR(corpExpenses.reduce((s, e) => s + Number(e.amount || 0), 0))}</p>
                  </div>
                  <div className={`p-4 rounded-2xl ${ui.innerBoxBg}`}>
                    <span className="text-[10px] font-mono-num font-bold text-zinc-400 uppercase">NET CASH SURPLUS ESTIMATE</span>
                    <p className="font-mono-num text-xl font-extrabold mt-1 text-emerald-500">
                      {INR(corpInvoices.reduce((s, d) => s + getDocPaid(d), 0) - corpExpenses.reduce((s, e) => s + Number(e.amount || 0), 0) - corpPurchases.reduce((s, p) => s + Number(p.amount || 0), 0))}
                    </p>
                  </div>
                </div>

                <div className={`rounded-3xl p-5 sm:p-6 space-y-5 ${ui.cardBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center space-x-3.5">
                      <CompanyLogo code={corp} size="lg" />
                      <div>
                        <span className="font-mono-num text-xs font-extrabold text-[#B88E28]">{corp}</span>
                        <h1 className="font-display font-bold text-lg sm:text-xl">{currentComp?.name || 'Narnarayan Tubewell Company'}</h1>
                        <p className="text-xs text-zinc-400">{currentComp?.tagline}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`px-3 py-1.5 rounded-xl font-mono-num font-bold flex items-center gap-1.5 ${ui.innerBoxBg}`}><CalendarDays className="w-3.5 h-3.5" />{todayIso}</span>
                      <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-500 font-mono-num font-bold flex items-center gap-1.5"><Activity className="w-3.5 h-3.5" />Recovery: {collectionPercent}%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                    <div className={`rounded-2xl p-4 ${ui.innerBoxBg}`}><p className="text-[10px] font-mono-num text-zinc-400 uppercase">TOTAL BILLED TURNOVER</p><p className="text-xl sm:text-2xl font-extrabold font-mono-num mt-1.5">{INR(totalBilled)}</p></div>
                    <div className={`rounded-2xl p-4 ${ui.innerBoxBg}`}><p className="text-[10px] font-mono-num text-zinc-400 uppercase">NET POCKET PROFIT</p><p className="text-xl sm:text-2xl font-extrabold font-mono-num text-emerald-500 mt-1.5">{INR(netProfit)}</p><p className="text-[11px] text-zinc-400 mt-1 flex items-center gap-1"><TrendingUp className="w-3 h-3 text-emerald-500" />Margin: {profitMargin}%</p></div>
                    <div className={`rounded-2xl p-4 ${ui.innerBoxBg}`}><p className="text-[10px] font-mono-num text-zinc-400 uppercase">MARKET RECOVERY DUE</p><p className={`text-xl sm:text-2xl font-extrabold font-mono-num mt-1.5 ${totalDue > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>{INR(totalDue)}</p><p className="text-[11px] text-zinc-400 mt-1">{pendingAccountsCount === 0 ? 'All Accounts Settled' : `${pendingAccountsCount} Pending`}</p></div>
                    <div className={`rounded-2xl p-4 ${ui.innerBoxBg}`}><p className="text-[10px] font-mono-num text-zinc-400 uppercase">TOTAL DRILLED FOOTAGE</p><p className="text-xl sm:text-2xl font-extrabold font-mono-num mt-1.5">{totalFootage.toLocaleString('en-IN')} FT</p><p className="text-[11px] text-zinc-400 mt-1">Collected: {INR(totalReceived)}</p></div>
                  </div>

                  <div className={`rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num ${ui.innerBoxBg}`}>
                    <span>TODAY&apos;S PULSE ({todayIso}):</span>
                    <div className="flex flex-wrap gap-5">
                      <span>Billed: <strong>{INR(todayBilled)}</strong></span>
                      <span className="text-emerald-500">Collected: <strong>+{INR(todayCollected)}</strong></span>
                      <span className="text-rose-500">Site Expense: <strong>-{INR(todayExpense)}</strong></span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeNav === 'bills' && renderDocCardsGrid(corpInvoices, 'No official bills created for this division yet.')}
            {activeNav === 'quotes' && renderDocCardsGrid(corpQuotes, 'No quotations created for this division yet.')}

            {activeNav === 'leads' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allLeads.length === 0 ? <div className={`rounded-3xl p-8 text-center text-xs text-zinc-400 ${ui.cardBg}`}>No client inquiries yet.</div> : allLeads.map((lead) => (
                  <div key={lead.id} className={`rounded-3xl p-5 space-y-2 text-xs ${ui.cardBg}`}>
                    <div className="flex justify-between"><strong>{lead.clientName}</strong><span className="text-zinc-400">{lead.date}</span></div>
                    <p className="text-zinc-400">{lead.clientSite} • {lead.clientPhone}</p>
                    <p>{lead.notes}</p>
                    <div className="flex justify-end gap-2 pt-2">
                      <button onClick={() => openCreateModal('Quotation', lead)} className={`px-3 py-1.5 rounded-xl text-xs ${ui.primaryBtn}`}>Make Quotation</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeNav === 'parties' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {partySummaries.map((p, i) => (
                  <div key={i} className={`rounded-3xl p-5 space-y-3 text-xs ${ui.cardBg}`}>
                    <div className="flex justify-between items-center"><strong>{p.partyName}</strong>{p.totalDue > 0 && <button onClick={() => sendWhatsAppReminder(p.latestDoc)} className={`px-3 py-1 rounded-xl ${ui.softBadge}`}><BellRing className="w-3.5 h-3.5 inline mr-1" />Remind</button>}</div>
                    <div className={`grid grid-cols-3 gap-2 p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`}>
                      <div><span className="text-zinc-400 block text-[10px]">Billed</span><strong>{INR(p.totalBilled)}</strong></div>
                      <div><span className="text-zinc-400 block text-[10px]">Paid</span><strong className="text-emerald-500">{INR(p.totalPaid)}</strong></div>
                      <div><span className="text-zinc-400 block text-[10px]">Due</span><strong className="text-rose-500">{INR(p.totalDue)}</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeNav === 'vendors' && (
              <div className={`rounded-3xl p-5 space-y-4 ${ui.cardBg}`}>
                <div className="flex justify-between items-center"><h3 className="font-display font-bold text-lg">Supplier Ledger</h3><button onClick={() => setModal('AddVendor')} className={`px-3.5 py-2 rounded-xl text-xs ${ui.primaryBtn}`}>+ Add Supplier Bill</button></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {corpVendors.map((v) => {
                    const vDue = Math.max(0, Number(v.billAmount || 0) - Number(v.paidAmount || 0));
                    return (
                      <div key={v.id} className={`p-4 rounded-2xl space-y-2 ${ui.innerBoxBg}`}>
                        <div className="flex justify-between"><strong>{v.vendorName}</strong>{vDue > 0 && <button onClick={() => requireMasterPin(`Pay ${v.vendorName}`, () => { setSelectedVendor(v); setModal('PayVendor'); })} className="text-emerald-500 font-bold">+ Pay</button>}</div>
                        <p className="text-zinc-400">{v.itemDesc} • {v.date}</p>
                        <div className="flex justify-between font-mono-num"><span>Bill: {INR(v.billAmount)}</span><span className="text-rose-500">Due: {INR(vDue)}</span></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeNav === 'purchases' && (
              <div className={`rounded-3xl p-5 sm:p-6 space-y-5 ${ui.cardBg}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div><h3 className="font-display font-bold text-lg">Material Purchases • Pipe, Motor &amp; Gravel</h3><p className="text-xs text-zinc-400">{currentComp?.name}</p></div>
                  <button onClick={() => { setEditingPurchaseId(null); setPurchaseForm({ category: 'Pipe', itemName: '', supplierName: '', qty: '', unit: 'FT', rate: '', amount: '', stockId: '', date: todayIso, notes: '' }); setModal('Purchase'); }} className={`px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 ${ui.primaryBtn}`}><Plus className="w-3.5 h-3.5" />Add Purchase</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {['Pipe', 'Motor', 'Gravel'].map((cat) => (
                    <div key={cat} className={`p-4 rounded-2xl ${ui.innerBoxBg}`}><span className="text-[10px] font-mono-num text-zinc-400 uppercase">{cat} PURCHASES</span><p className="font-mono-num text-lg font-extrabold mt-1">{INR(corpPurchases.filter((p) => p.category === cat).reduce((s, p) => s + Number(p.amount || 0), 0))}</p></div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                  {corpPurchases.map((pur) => (
                    <div key={pur.id} className={`p-4 rounded-2xl flex justify-between items-start gap-2 ${ui.innerBoxBg}`}>
                      <div><span className={`text-[10px] font-mono-num px-2 py-0.5 rounded ${ui.softBadge}`}>{pur.category}</span><h4 className="font-bold text-sm mt-1">{pur.itemName}</h4><p className="text-zinc-400 text-[11px] font-mono-num">{pur.supplierName} • {pur.qty} {pur.unit} • {pur.date}</p></div>
                      <div className="flex items-center gap-1.5"><strong className="font-mono-num">{INR(pur.amount)}</strong><button onClick={() => handleDeletePurchaseWithPin(pur)} className="p-1.5 rounded-lg text-rose-500"><Trash2 className="w-3.5 h-3.5" /></button></div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeNav === 'rigs' && (
              <div className="space-y-6">
                <div className={`rounded-3xl p-5 space-y-4 ${ui.cardBg}`}>
                  <h3 className="font-display font-bold text-lg">Rig &amp; Compressor Fleet</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    {rigsList.map((rig) => (
                      <div key={rig.id} className={`p-4 rounded-2xl space-y-2 ${ui.innerBoxBg}`}>
                        <span className="text-[10px] font-mono-num font-bold text-emerald-500">{rig.status}</span>
                        <p className="font-bold text-sm">{rig.name}</p>
                        <p className="text-zinc-400">Site: {rig.site}</p>
                        <button onClick={() => requireMasterPin(`Update ${rig.name}`, () => { setRigEditForm({ ...rig }); setModal('EditRig'); })} className={`w-full py-2 rounded-xl font-bold ${ui.cardBg}`}>Update Site</button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`rounded-3xl p-5 space-y-4 ${ui.cardBg}`}>
                  <div className="flex justify-between items-center"><h3 className="font-display font-bold text-lg">Godown Stock</h3><button onClick={() => setModal('DeliveryChallan')} className={`px-4 py-2 rounded-xl text-xs ${ui.primaryBtn}`}>New Delivery Challan</button></div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    {stockList.map((stk) => (
                      <div key={stk.id} className={`p-4 rounded-2xl flex justify-between items-center ${ui.innerBoxBg}`}><div><p className="font-bold">{stk.item}</p><p className="font-mono-num text-lg font-extrabold mt-1">{Number(stk.qty).toLocaleString('en-IN')} {stk.unit}</p></div><button onClick={() => requireMasterPin(`Update ${stk.item}`, () => { setStockEditForm({ ...stk }); setModal('EditStock'); })} className={`px-3 py-1.5 rounded-xl ${ui.primaryBtn}`}>Edit</button></div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>

        <footer className={`px-6 py-3 border-t flex items-center justify-between text-[11px] text-zinc-400 ${ui.sidebarBg}`}>
          <span className="font-mono-num">DRILLTRACK • {currentComp?.name || 'Narnarayan Tubewell Company'}</span>
          <span>Signatory: <strong className={isDark ? 'text-white' : 'text-zinc-900'}>{currentBank.signatory || 'Pratham Patel'}</strong></span>
        </footer>
      </div>

      <nav className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t px-1 py-1.5 flex items-center justify-around print:hidden ${ui.sidebarBg}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeNav === item.id;
          return (
            <button key={item.id} onClick={() => setActiveNav(item.id)} className={`flex flex-col items-center px-1 py-1 rounded-xl text-[8.5px] font-bold ${active ? ui.primaryBtn : 'text-zinc-400'}`}>
              <Icon className="w-3.5 h-3.5 mb-0.5" /><span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {pinGuard.open && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className={`max-w-xs w-full rounded-2xl p-6 space-y-4 ${ui.cardBg}`}>
            <div className="flex justify-between items-center"><span className="font-bold text-xs uppercase flex items-center gap-2"><ShieldAlert className="w-4 h-4" />Master PIN</span><button onClick={() => setPinGuard({ open: false, title: '', onVerified: null })}><X className="w-4 h-4" /></button></div>
            <p className="text-xs font-semibold">{pinGuard.title}</p>
            <form onSubmit={handleGuardSubmit} className="space-y-3">
              <input type="password" maxLength={4} autoFocus required placeholder="4-Digit PIN" value={guardInput} onChange={(e) => setGuardInput(e.target.value)} className={`w-full p-3 rounded-xl text-center font-mono-num text-lg ${ui.innerBoxBg}`} />
              {guardError && <p className="text-xs text-rose-500">{guardError}</p>}
              <button type="submit" className={`w-full py-2.5 rounded-xl text-xs ${ui.primaryBtn}`}>Verify &amp; Proceed</button>
            </form>
          </div>
        </div>
      )}

      {studioDoc && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-[#13151A] border border-white/15 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl my-auto">
            <div className="px-5 py-3.5 bg-[#16181D] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 print:hidden">
              <div className="flex gap-2">
                <button onClick={() => setStudioTab('A4_DOC')} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${studioTab === 'A4_DOC' ? 'bg-white text-zinc-900' : 'text-zinc-400'}`}>Official A4 {studioDoc.type}</button>
                <button onClick={() => setStudioTab('STRATA_LOG')} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${studioTab === 'STRATA_LOG' ? 'bg-white text-zinc-900' : 'text-zinc-400'}`}>Strata &amp; Pump Cert</button>
              </div>
              <div className="flex gap-2">
                <button onClick={shareStudioWhatsApp} className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold">WhatsApp</button>
                <button onClick={() => window.print()} className="px-4 py-1.5 rounded-lg bg-zinc-100 text-zinc-900 text-xs font-bold">Print / PDF</button>
                <button onClick={() => setStudioDoc(null)} className="p-1.5 text-zinc-400"><X className="w-5 h-5" /></button>
              </div>
            </div>
            {studioTab === 'A4_DOC' ? (
              <div className="p-6 sm:p-10 bg-white text-zinc-900 space-y-6">
                <div className="flex justify-between border-b-2 border-zinc-900 pb-4">
                  <div><h1 className="text-xl font-black">{currentComp?.name}</h1><p className="text-xs text-zinc-600">{currentBank.address}</p></div>
                  <div className="text-right font-mono text-xs"><p className="font-bold">{studioDoc.refNo}</p><p>{studioDoc.date}</p></div>
                </div>
                <table className="w-full text-xs border border-zinc-300">
                  <thead><tr className="bg-zinc-900 text-white"><th className="p-2 text-center w-12">No.</th><th className="p-2 text-left">Description</th><th className="p-2 text-right w-36">Amount (₹)</th></tr></thead>
                  <tbody>
                    {studioItems.map((item, idx) => (
                      <tr key={item.id || idx} className="border-t border-zinc-200">
                        <td className="p-2 text-center">{idx + 1}</td>
                        <td className="p-2">{item.desc}{Number(item.qty) > 1 ? ` (${item.qty} ${item.unit || 'FT'} @ ${INR(item.rate)})` : ''}</td>
                        <td className="p-2 text-right font-mono font-bold">{(Number(item.qty || 0) * Number(item.rate || 0)).toLocaleString('en-IN')}/-</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="flex justify-between text-xs pt-2">
                  <div><p><strong>Bank:</strong> {currentBank.bankName} | A/c: {currentBank.accountNo} | IFSC: {currentBank.ifsc}</p>{currentBank.upiId && <img src={getUpiQrUrl(studioDue, studioDoc.refNo)} alt="UPI QR" className="w-24 h-24 mt-2" />}</div>
                  <div className="text-right font-mono space-y-1"><p>Taxable: {INR(studioSubTotal)}</p>{studioApplyGst && <p>GST (18%): {INR(studioCgst + studioSgst)}</p>}<p className="text-sm font-black">Grand Total: {INR(studioGrandTotal)}</p><p className="text-emerald-700">Due: {INR(studioDue)}</p></div>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-10 bg-white text-zinc-900 space-y-4 text-xs">
                <h2 className="text-lg font-black uppercase">{currentComp?.name} — Strata Certificate</h2>
                <p>Party: <strong>{studioDoc.partyName}</strong> • Site: <strong>{studioDoc.location}</strong> • Depth: <strong>{studioDepth} FT</strong> • Water Level: <strong>~{studioWaterLevel} FT</strong></p>
              </div>
            )}
          </div>
        </div>
      )}

      {(modal === 'Quotation' || modal === 'Invoice' || modal === 'EditDoc') && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className={`rounded-3xl max-w-2xl w-full p-6 space-y-4 text-xs ${ui.cardBg}`}>
            <div className="flex justify-between items-center border-b border-zinc-500/20 pb-3"><h3 className="font-display font-bold text-base">{modal === 'EditDoc' ? `Edit ${form.docType}` : `New ${form.docType}`}</h3><button onClick={() => setModal(null)}><X className="w-5 h-5" /></button></div>
            <form onSubmit={handleSaveDoc} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input required placeholder="Client / Party Name *" value={form.partyName} onChange={(e) => setForm({ ...form, partyName: e.target.value })} className={`p-3 rounded-xl ${ui.innerBoxBg}`} />
                <input required placeholder="Site Location *" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={`p-3 rounded-xl ${ui.innerBoxBg}`} />
              </div>
              <div className="space-y-2 p-3 rounded-2xl bg-zinc-500/5">
                <div className="flex justify-between"><span className="text-zinc-400">BOQ Items</span><button type="button" onClick={addBoqRow} className="font-bold">+ Add Row</button></div>
                {boqItems.map((row) => (
                  <div key={row.id} className="grid grid-cols-12 gap-1.5">
                    <input value={row.desc} onChange={(e) => updateBoqRow(row.id, 'desc', e.target.value)} className={`col-span-6 p-2 rounded-lg ${ui.cardBg}`} />
                    <input type="number" value={row.qty} onChange={(e) => updateBoqRow(row.id, 'qty', e.target.value)} className={`col-span-2 p-2 rounded-lg font-mono-num ${ui.cardBg}`} />
                    <input type="number" step="any" placeholder="Rate ₹" value={row.rate} onChange={(e) => updateBoqRow(row.id, 'rate', e.target.value)} className={`col-span-3 p-2 rounded-lg font-mono-num ${ui.cardBg}`} />
                    <button type="button" onClick={() => removeBoqRow(row.id)} className="col-span-1 text-rose-500"><Trash2 className="w-3.5 h-3.5 mx-auto" /></button>
                  </div>
                ))}
                <div className="flex justify-between pt-2 font-mono-num font-bold"><span>{Boolean(currentComp?.hasGst) && <label className="mr-3"><input type="checkbox" checked={form.withGst} onChange={(e) => setForm({ ...form, withGst: e.target.checked })} /> 18% GST</label>}</span><span>Total: {INR(boqGrandTotal)}</span></div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input type="number" placeholder="Material ₹" value={form.materialCost} onChange={(e) => setForm({ ...form, materialCost: e.target.value })} className={`p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <input type="number" placeholder="Rig Rent ₹" value={form.rigCost} onChange={(e) => setForm({ ...form, rigCost: e.target.value })} className={`p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <input type="number" placeholder="Advance / Paid ₹" value={form.receivedAmount} onChange={(e) => setForm({ ...form, receivedAmount: e.target.value })} className={`p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
              </div>
              <button type="submit" className={`w-full py-3.5 rounded-2xl ${ui.primaryBtn}`}>Save &amp; Sync</button>
            </form>
          </div>
        </div>
      )}

      {modal && !['Quotation', 'Invoice', 'EditDoc'].includes(modal) && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className={`rounded-3xl max-w-md w-full p-6 space-y-4 text-xs ${ui.cardBg}`}>
            <div className="flex justify-between items-center border-b border-zinc-500/20 pb-3"><h3 className="font-display font-bold text-base">{modal}</h3><button onClick={() => setModal(null)}><X className="w-5 h-5" /></button></div>

            {modal === 'Purchase' && (
              <form onSubmit={handleSavePurchase} className="space-y-3">
                <select value={purchaseForm.category} onChange={(e) => setPurchaseForm({ ...purchaseForm, category: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`}><option value="Pipe">Pipe</option><option value="Motor">Motor / Pump</option><option value="Gravel">Gravel / Kapchi</option></select>
                <input required placeholder="Item Name *" value={purchaseForm.itemName} onChange={(e) => setPurchaseForm({ ...purchaseForm, itemName: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
                <input placeholder="Supplier Name" value={purchaseForm.supplierName} onChange={(e) => setPurchaseForm({ ...purchaseForm, supplierName: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
                <div className="grid grid-cols-3 gap-2">
                  <input type="number" placeholder="Qty" value={purchaseForm.qty} onChange={(e) => setPurchaseForm({ ...purchaseForm, qty: e.target.value })} className={`p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                  <input placeholder="Unit" value={purchaseForm.unit} onChange={(e) => setPurchaseForm({ ...purchaseForm, unit: e.target.value })} className={`p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                  <input type="number" placeholder="Rate (₹)" value={purchaseForm.rate} onChange={(e) => setPurchaseForm({ ...purchaseForm, rate: e.target.value })} className={`p-2.5 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                </div>
                <input required type="number" placeholder="Total Amount (₹) *" value={purchaseForm.amount} onChange={(e) => setPurchaseForm({ ...purchaseForm, amount: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>Save &amp; Sync Purchase</button>
              </form>
            )}

            {modal === 'Expense' && (
              <form onSubmit={handleSaveExpense} className="space-y-3">
                <input required placeholder="Description *" value={expForm.title} onChange={(e) => setExpForm({ ...expForm, title: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
                <input required placeholder="Site *" value={expForm.site} onChange={(e) => setExpForm({ ...expForm, site: e.target.value })} className={`w-full p-3 rounded-xl ${ui.innerBoxBg}`} />
                <input required type="number" placeholder="Amount (₹) *" value={expForm.amount} onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>Save Expense</button>
              </form>
            )}

            {modal === 'Payment' && selectedDoc && (
              <form onSubmit={handleRecordPayment} className="space-y-3">
                <p>Due: <strong className="text-rose-500">{INR(getDocDue(selectedDoc))}</strong></p>
                <input required type="number" placeholder="Amount Received (₹)" value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} className={`w-full p-3 rounded-xl font-mono-num ${ui.innerBoxBg}`} />
                <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold">Save Payment</button>
              </form>
            )}

            {modal === 'Ledger' && selectedDoc && (
              <div className="space-y-2">{(selectedDoc.payments || []).map((p) => <div key={p.id} className={`p-3 rounded-xl flex justify-between ${ui.innerBoxBg}`}><span>{p.date} • {p.mode}</span><strong className="text-emerald-500">{INR(p.amount)}</strong></div>)}</div>
            )}

            {modal === 'BankQR' && (
              <div className="space-y-3">
                <div className={`p-4 rounded-xl space-y-1 ${ui.innerBoxBg}`}><p><strong>{currentBank.accountName}</strong></p><p>{currentBank.bankName}</p><p className="font-mono-num">A/c: {currentBank.accountNo}</p><p className="font-mono-num">IFSC: {currentBank.ifsc}</p></div>
                <div className="flex gap-2"><button onClick={openBankEditorWithPin} className={`flex-1 py-2.5 rounded-xl font-bold ${ui.innerBoxBg}`}>Edit (PIN)</button><button onClick={shareBankDetailsWhatsApp} className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold">WhatsApp</button></div>
              </div>
            )}

            {modal === 'EditBank' && (
              <form onSubmit={handleSaveBankDetails} className="space-y-2.5">
                <input required value={bankEditForm.accountName} onChange={(e) => setBankEditForm({ ...bankEditForm, accountName: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input required value={bankEditForm.bankName} onChange={(e) => setBankEditForm({ ...bankEditForm, bankName: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input required value={bankEditForm.accountNo} onChange={(e) => setBankEditForm({ ...bankEditForm, accountNo: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input required value={bankEditForm.ifsc} onChange={(e) => setBankEditForm({ ...bankEditForm, ifsc: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>Save Bank Details</button>
              </form>
            )}

            {modal === 'AddVendor' && (
              <form onSubmit={handleSaveVendorEntry} className="space-y-2.5">
                <input required placeholder="Supplier Name" value={vendorForm.vendorName} onChange={(e) => setVendorForm({ ...vendorForm, vendorName: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input required placeholder="Item" value={vendorForm.itemDesc} onChange={(e) => setVendorForm({ ...vendorForm, itemDesc: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input required type="number" placeholder="Bill Amount" value={vendorForm.billAmount} onChange={(e) => setVendorForm({ ...vendorForm, billAmount: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>Save Vendor</button>
              </form>
            )}

            {modal === 'PayVendor' && (
              <form onSubmit={handlePayVendorSubmit} className="space-y-2.5">
                <input required type="number" placeholder="Amount" value={vendorPayAmt} onChange={(e) => setVendorPayAmt(e.target.value)} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <button type="submit" className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold">Pay</button>
              </form>
            )}

            {modal === 'DeliveryChallan' && (
              <form onSubmit={handleCreateChallan} className="space-y-2.5">
                <input required placeholder="Site Name" value={challanForm.siteName} onChange={(e) => setChallanForm({ ...challanForm, siteName: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input required type="number" placeholder="Qty Sent" value={challanForm.qtySent} onChange={(e) => setChallanForm({ ...challanForm, qtySent: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>Issue Challan</button>
              </form>
            )}

            {modal === 'EditRig' && (
              <form onSubmit={handleSaveRigUpdate} className="space-y-2.5">
                <input required value={rigEditForm.site} onChange={(e) => setRigEditForm({ ...rigEditForm, site: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <select value={rigEditForm.status} onChange={(e) => setRigEditForm({ ...rigEditForm, status: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`}><option value="DRILLING LIVE">DRILLING LIVE</option><option value="ACTIVE">ACTIVE</option><option value="STANDBY">STANDBY</option></select>
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>Save Rig</button>
              </form>
            )}

            {modal === 'EditStock' && (
              <form onSubmit={handleSaveStockUpdate} className="space-y-2.5">
                <input required type="number" value={stockEditForm.qty} onChange={(e) => setStockEditForm({ ...stockEditForm, qty: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>Save Stock</button>
              </form>
            )}

            {modal === 'PinSettings' && (
              <form onSubmit={handleAdminPinChange} className="space-y-2.5">
                <input type="password" maxLength={4} required placeholder="Current PIN" value={pinChangeForm.oldPin} onChange={(e) => setPinChangeForm({ ...pinChangeForm, oldPin: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input type="password" maxLength={4} required placeholder="New PIN" value={pinChangeForm.newPin} onChange={(e) => setPinChangeForm({ ...pinChangeForm, newPin: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                <input type="password" maxLength={4} required placeholder="Confirm PIN" value={pinChangeForm.confirmPin} onChange={(e) => setPinChangeForm({ ...pinChangeForm, confirmPin: e.target.value })} className={`w-full p-2.5 rounded-xl ${ui.innerBoxBg}`} />
                {pinChangeMsg && <p className="text-emerald-500">{pinChangeMsg}</p>}
                <button type="submit" className={`w-full py-3 rounded-xl ${ui.primaryBtn}`}>Update PIN</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
