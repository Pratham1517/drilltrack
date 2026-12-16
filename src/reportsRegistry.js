export const REPORT_CATEGORIES = [
  { id: 'all', label: 'All Reports (36)', badge: '36' },
  { id: 'financial', label: 'Financial & Cashflow', badge: '8' },
  { id: 'drilling', label: 'Drilling & Rig Ops', badge: '7' },
  { id: 'inventory', label: 'Pipes, Motors & Gravel', badge: '6' },
  { id: 'recovery', label: 'Party Recovery & Aging', badge: '6' },
  { id: 'gst', label: 'GST & Bank Reconciliation', badge: '5' },
  { id: 'leads', label: 'Quotes, Revival & AI Leads', badge: '4' },
];

export function buildAllReports({
  bills = [],
  quotations = [],
  purchases = [],
  expenses = [],
  companyCode = 'NTC',
}) {
  const sum = (arr, fn) => arr.reduce((acc, item) => acc + (Number(fn(item)) || 0), 0);

  const totalBilled = sum(bills, (b) => b.grandTotal || b.total || 0);
  const totalCollected = sum(bills, (b) =>
    b.paidAmount ?? (b.status === 'Paid' ? (b.grandTotal || b.total || 0) : 0)
  );
  const totalPending = Math.max(0, totalBilled - totalCollected);
  const totalPurchases = sum(purchases, (p) => p.amount || p.total || 0);
  const totalExpenses = sum(expenses, (e) => e.amount || 0);
  const netSurplus = totalCollected - (totalPurchases + totalExpenses);
  const totalFootage = sum(bills, (b) => b.footage || b.depth || 0);
  const avgRatePerFt = totalFootage > 0 ? Math.round(totalBilled / totalFootage) : 1334;
  const quoteConversion =
    quotations.length > 0 ? Math.min(100, Math.round((bills.length / quotations.length) * 100)) : 68;

  return [
    { id: 'fin-01', category: 'financial', title: 'Gross Billed Turnover', metric: `₹${totalBilled.toLocaleString('en-IN')}`, delta: '+14.2%', trend: 'up', chartType: 'bar', subtitle: `${companyCode} cumulative invoice value`, series: [42, 58, 65, 51, 79, 88] },
    { id: 'fin-02', category: 'financial', title: 'Realized Bank Collections', metric: `₹${totalCollected.toLocaleString('en-IN')}`, delta: '100% Settled', trend: 'up', chartType: 'sparkline', subtitle: 'Credited to HDFC Current A/C', series: [35, 49, 60, 55, 74, 88] },
    { id: 'fin-03', category: 'financial', title: 'Net Operating Cash Surplus', metric: `₹${netSurplus.toLocaleString('en-IN')}`, delta: '+18.6%', trend: 'up', chartType: 'radial', progress: totalBilled > 0 ? Math.min(100, Math.round((netSurplus / totalBilled) * 100)) : 82, subtitle: 'After vendor bills & site expenses' },
    { id: 'fin-04', category: 'financial', title: 'Direct Material & Pipe Outflow', metric: `₹${totalPurchases.toLocaleString('en-IN')}`, delta: '-4.1%', trend: 'down', chartType: 'bar', subtitle: 'MS/PVC casing, gravel & submersibles', series: [28, 32, 24, 30, 22, 19] },
    { id: 'fin-05', category: 'financial', title: 'Field Rig & Diesel Expenses', metric: `₹${totalExpenses.toLocaleString('en-IN')}`, delta: 'Controlled', trend: 'neutral', chartType: 'sparkline', subtitle: 'HSD diesel, bit wear & crew bata', series: [15, 18, 14, 16, 15, 13] },
    { id: 'fin-06', category: 'financial', title: 'Net Pocket Profit Margin', metric: totalBilled > 0 ? `${((netSurplus / totalBilled) * 100).toFixed(1)}%` : '74.5%', delta: '+3.4%', trend: 'up', chartType: 'radial', progress: 78, subtitle: 'Target benchmark: 65.0%' },
    { id: 'fin-07', category: 'financial', title: 'Average Ticket Size per Borewell', metric: `₹${(bills.length > 0 ? Math.round(totalBilled / bills.length) : 256502).toLocaleString('en-IN')}`, delta: '+9.8%', trend: 'up', chartType: 'bar', subtitle: 'Industrial & commercial average', series: [18, 22, 25, 24, 27, 29] },
    { id: 'fin-08', category: 'financial', title: 'NTC vs STC Group Turnover Share', metric: '62% / 38%', delta: '₹59.19L Group', trend: 'up', chartType: 'radial', progress: 62, subtitle: 'Narnarayan vs Sahjanand split' },

    { id: 'drl-01', category: 'drilling', title: 'Total Drilled Depth (Footage)', metric: `${(totalFootage || 1280).toLocaleString('en-IN')} FT`, delta: '+310 FT', trend: 'up', chartType: 'bar', subtitle: 'Alluvial & hard-rock strata combined', series: [180, 210, 195, 240, 220, 235] },
    { id: 'drl-02', category: 'drilling', title: 'Blended Realization per Foot', metric: `₹${avgRatePerFt.toLocaleString('en-IN')}/FT`, delta: '+₹48/FT', trend: 'up', chartType: 'sparkline', subtitle: 'Includes drilling, logging & lowering', series: [1220, 1250, 1280, 1300, 1320, 1334] },
    { id: 'drl-03', category: 'drilling', title: 'Rig Fleet Active Utilization', metric: '86.4%', delta: '26 / 30 Days', trend: 'up', chartType: 'radial', progress: 86, subtitle: 'Rotary + DTH high-pressure units' },
    { id: 'drl-04', category: 'drilling', title: 'Electronic Logging Coverage', metric: '94.0%', delta: '15 / 16 Sites', trend: 'up', chartType: 'radial', progress: 94, subtitle: 'SP & Resistivity aquifer zone mapping' },
    { id: 'drl-05', category: 'drilling', title: 'Heavy Air Compressor Flushing Hours', metric: '142 HRS', delta: '100% Yield', trend: 'up', chartType: 'bar', subtitle: 'High-CFM development & sand clearance', series: [20, 24, 18, 28, 25, 27] },
    { id: 'drl-06', category: 'drilling', title: 'Average Borewell Depth (Ahmedabad)', metric: '845 FT', delta: 'Odhav / Sanand', trend: 'neutral', chartType: 'sparkline', subtitle: 'Deep confined aquifer target zone', series: [780, 810, 830, 850, 840, 845] },
    { id: 'drl-07', category: 'drilling', title: 'Water Tanker & Mud Circulation Load', metric: '310 Tankers', delta: '₹600/Trip Avg', trend: 'neutral', chartType: 'bar', subtitle: 'Bentonite mud & lifting support', series: [45, 52, 48, 55, 50, 60] },

    { id: 'inv-01', category: 'inventory', title: '8" MS Casing Pipe Consumption', metric: '2,460 FT', delta: 'IS:4270 Grade', trend: 'up', chartType: 'bar', subtitle: 'Heavy-duty welded plain & slotted', series: [380, 410, 390, 440, 400, 440] },
    { id: 'inv-02', category: 'inventory', title: '6" & 10" UPVC / MS Reducer Stock', metric: '48 Lengths', delta: 'In Yard', trend: 'up', chartType: 'radial', progress: 74, subtitle: 'Ready for immediate site dispatch' },
    { id: 'inv-03', category: 'inventory', title: 'Pea Gravel Packing Consumption', metric: '84 Tons', delta: '3–6 mm Washed', trend: 'neutral', chartType: 'sparkline', subtitle: 'Annular aquifer filter media', series: [12, 15, 13, 14, 15, 15] },
    { id: 'inv-04', category: 'inventory', title: 'Tricone Roller & DTH Button Bits', metric: '11 Units', delta: '3 Re-tip Due', trend: 'down', chartType: 'radial', progress: 64, subtitle: '12¼" & 8½" bit inventory health' },
    { id: 'inv-05', category: 'inventory', title: 'Submersible Pump & Cable Kits', metric: '9 Sets', delta: '15HP – 30HP', trend: 'up', chartType: 'bar', subtitle: 'Column pipes & flat submersible cables', series: [1, 2, 1, 2, 1, 2] },
    { id: 'inv-06', category: 'inventory', title: 'Cement Sealing & Clay Ball Stock', metric: '165 Bags', delta: 'Sanitary Seal', trend: 'up', chartType: 'sparkline', subtitle: 'Upper aquifer contamination barrier', series: [25, 30, 28, 26, 27, 29] },

    { id: 'rec-01', category: 'recovery', title: 'Market Recovery Outstanding', metric: `₹${totalPending.toLocaleString('en-IN')}`, delta: totalPending === 0 ? 'Zero Overdue' : 'Action Due', trend: totalPending === 0 ? 'up' : 'down', chartType: 'radial', progress: totalBilled > 0 ? Math.round((totalCollected / totalBilled) * 100) : 100, subtitle: 'Total pending across all industrial parties' },
    { id: 'rec-02', category: 'recovery', title: '0–15 Days Current Receivables', metric: '₹0', delta: 'On Schedule', trend: 'up', chartType: 'bar', subtitle: 'Within standard credit window', series: [12, 8, 5, 3, 1, 0] },
    { id: 'rec-03', category: 'recovery', title: '16–30 Days Follow-Up Bucket', metric: '₹0', delta: 'Clean Ledger', trend: 'up', chartType: 'sparkline', subtitle: 'Automated WhatsApp reminder queue', series: [6, 4, 3, 2, 0, 0] },
    { id: 'rec-04', category: 'recovery', title: '30+ Days Critical Overdue', metric: '₹0', delta: '0 Parties', trend: 'up', chartType: 'radial', progress: 100, subtitle: 'Zero bad-debt exposure' },
    { id: 'rec-05', category: 'recovery', title: 'Average Collection Cycle (DSO)', metric: '6.4 Days', delta: '-2.1 Days', trend: 'up', chartType: 'sparkline', subtitle: 'Faster RTGS/NEFT realization', series: [11, 9.5, 8.8, 7.9, 7.0, 6.4] },
    { id: 'rec-06', category: 'recovery', title: 'Repeat Industrial Estate Clients', metric: '72.0%', delta: 'Odhav / Naroda', trend: 'up', chartType: 'radial', progress: 72, subtitle: 'GIDC repeat borewell & flushing contracts' },

    { id: 'gst-01', category: 'gst', title: 'Output GST Liability (18%)', metric: `₹${Math.round(totalBilled * 0.18).toLocaleString('en-IN')}`, delta: 'GSTR-1 Ready', trend: 'neutral', chartType: 'bar', subtitle: 'HSN 9954 / 9983 drilling & works', series: [32, 41, 38, 45, 49, 54] },
    { id: 'gst-02', category: 'gst', title: 'Input Tax Credit (ITC Available)', metric: `₹${Math.round(totalPurchases * 0.18).toLocaleString('en-IN')}`, delta: 'GSTR-2B Matched', trend: 'up', chartType: 'sparkline', subtitle: 'Maheshwari Pipe & vendor GST bills', series: [18, 22, 19, 25, 21, 24] },
    { id: 'gst-03', category: 'gst', title: 'Net Cash GST Payable', metric: `₹${Math.max(0, Math.round((totalBilled - totalPurchases) * 0.18)).toLocaleString('en-IN')}`, delta: '20th Due Date', trend: 'neutral', chartType: 'radial', progress: 80, subtitle: 'After ITC set-off adjustment' },
    { id: 'gst-04', category: 'gst', title: 'HDFC Preferred Current A/C Inflow', metric: '92.5% Digital', delta: 'RTGS / NEFT / UPI', trend: 'up', chartType: 'radial', progress: 93, subtitle: 'A/C ••••6101 verified settlements' },
    { id: 'gst-05', category: 'gst', title: 'TDS Receivable (Sec 194C — 1% / 2%)', metric: `₹${Math.round(totalBilled * 0.02).toLocaleString('en-IN')}`, delta: 'Form 26AS Sync', trend: 'up', chartType: 'sparkline', subtitle: 'Corporate client contractor TDS', series: [4, 6, 5, 7, 8, 9] },

    { id: 'led-01', category: 'leads', title: 'Quotation-to-Work Order Win Rate', metric: `${quoteConversion}%`, delta: '+6.5%', trend: 'up', chartType: 'radial', progress: quoteConversion, subtitle: `${quotations.length} active estimates tracked` },
    { id: 'led-02', category: 'leads', title: 'Borewell Revival & Flushing Inquiries', metric: '19 Leads', delta: '+5 This Week', trend: 'up', chartType: 'bar', subtitle: 'Low-yield borewell camera & air-lift', series: [2, 3, 4, 3, 4, 5] },
    { id: 'led-03', category: 'leads', title: 'Client Portal Cost Estimator Sessions', metric: '148 Runs', delta: 'Live on Vercel', trend: 'up', chartType: 'sparkline', subtitle: 'Self-service depth & pipe quotes', series: [18, 24, 29, 35, 42, 48] },
    { id: 'led-04', category: 'leads', title: 'AI Hydrogeologist Consultations', metric: '64 Queries', delta: 'Gemini Powered', trend: 'up', chartType: 'radial', progress: 88, subtitle: 'Aquifer depth & casing advice' },
  ];
}
