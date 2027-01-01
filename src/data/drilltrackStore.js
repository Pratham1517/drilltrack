export function toNum(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
export function docPaidTotal(doc) {
  if (!doc) return 0;
  if (Array.isArray(doc.payments) && doc.payments.length > 0) {
    return doc.payments.reduce((s, p) => s + toNum(p?.amount), 0);
  }
  return toNum(doc.receivedAmount ?? doc.paidAmount ?? doc.paid);
}
export function docGrossTotal(doc) {
  if (!doc) return 0;
  return toNum(doc.totalAmount ?? doc.grossAmount ?? doc.total ?? doc.amount);
}
export function buildPartyLedger(docs = [], purchases = [], corpFilter = 'ALL') {
  const map = new Map();
  for (const d of docs || []) {
    if (!d) continue;
    const corp = String(d.corp || d.entity || 'NTC').toUpperCase();
    if (corpFilter !== 'ALL' && corp !== corpFilter) continue;
    const party = String(d.partyName || d.clientName || d.party || 'Unknown Party').trim();
    const key = `${corp}::${party.toUpperCase()}`;
    const gross = docGrossTotal(d);
    const paid = docPaidTotal(d);
    const due = Math.max(0, gross - paid);
    const cur = map.get(key) || {
      key,
      corp,
      partyName: party,
      gstin: d.partyGst || d.partyGstin || d.gstin || '-',
      location: d.location || d.siteAddress || 'Ahmedabad, Gujarat',
      totalBilled: 0,
      paid: 0,
      due: 0,
      billCount: 0,
      bills: [],
      lastDate: d.date || '',
      lastRefNo: d.refNo || d.billNo || '',
    };
    cur.totalBilled += gross;
    cur.paid += paid;
    cur.due = Math.max(0, cur.totalBilled - cur.paid);
    cur.billCount += 1;
    cur.bills.push(d);
    if (d.date && (!cur.lastDate || d.date >= cur.lastDate)) {
      cur.lastDate = d.date;
      cur.lastRefNo = d.refNo || d.billNo || cur.lastRefNo;
    }
    if (d.partyGst) cur.gstin = d.partyGst;
    if (d.location) cur.location = d.location;
    map.set(key, cur);
  }
  for (const p of purchases || []) {
    if (!p) continue;
    const corp = String(p.corp || p.entity || 'NTC').toUpperCase();
    if (corpFilter !== 'ALL' && corp !== corpFilter) continue;
    const vendor = String(p.vendorName || p.partyName || 'Vendor').trim();
    const key = `PUR::${corp}::${vendor.toUpperCase()}`;
    const amt = toNum(p.totalAmount ?? p.amount ?? p.total);
    const cur = map.get(key) || {
      key,
      corp,
      partyName: `${vendor} (Purchase)`,
      gstin: p.gstin || '-',
      location: p.location || 'Vendor Account',
      totalBilled: 0,
      paid: amt,
      due: 0,
      billCount: 0,
      bills: [],
      lastDate: p.date || '',
      lastRefNo: p.refNo || '',
      isPurchase: true,
    };
    cur.totalBilled += amt;
    cur.paid += amt;
    cur.billCount += 1;
    map.set(key, cur);
  }
  return Array.from(map.values()).sort((a, b) => b.totalBilled - a.totalBilled);
}