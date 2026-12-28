import { AiAssistantFab } from './erpExtensions';
import React, { useState } from 'react';
const PRESETS = {
  CUSTOM: null,
  ODHAV_STC: {
    billNo: '6',
    date: '2026-04-18',
    partyName: 'ODHAV ESTATE INFRASTRUCTURE DEVELOPMENT LTD',
    location: 'Odhav, Ahmedabad, Gujarat',
    workSummary: '8" MS & borewell drilling, logging, pipe, compressor & water tanker work (1010 ft + 65 tankers)',
    totalAmount: 1390380,
    receivedAmount: 0,
    phones: '6353045610 / 9227200334',
  },
};
export function ClientPortalPanel({
  corp = 'NTC',
  company = null,
  doc = null,
  payments = [],
  bank = null,
  siteTerms = 'Mud-pit & water tanker per agreed quotation',
  isDark = true,
}) {
  const [copied, setCopied] = useState(false);
  const [presetKey, setPresetKey] = useState('CUSTOM');
  const activeDoc = presetKey !== 'CUSTOM' ? PRESETS[presetKey] : doc;
  const compName = company?.name || (
    corp === 'STC'
      ? 'Sahjanand Tubewell Company'
      : corp === 'GTC'
        ? 'Gopinath Tubewell Company'
        : 'Narnarayan Tubewell Company'
  );
  const gst = company?.hasGst && company?.gst ? company.gst : null;
  const partyName = activeDoc?.partyName || activeDoc?.clientName || 'Client / Site Account';
  const siteLoc = activeDoc?.location || activeDoc?.site || 'Ahmedabad, Gujarat';
  const billNo = activeDoc?.billNo || activeDoc?.quoteNo || activeDoc?.id || 'DRAFT';
  const billDate = activeDoc?.date || new Date().toISOString().slice(0, 10);
  const workSummary =
    activeDoc?.workSummary ||
    'Borewell drilling, casing/pipe installation, flushing/compressor & site handover';
  const totalAmt = Number(activeDoc?.totalAmount ?? activeDoc?.amount ?? 0);
  const paidAmt = Number(activeDoc?.receivedAmount ?? activeDoc?.paidAmount ?? 0);
  const dueAmt = Math.max(0, totalAmt - paidAmt);
  const partyPayments = (Array.isArray(payments) ? payments : []).filter((p) => {
    if (corp && p?.corp && p.corp !== corp) return false;
    if (!activeDoc?.partyName) return true;
    return String(p?.party || p?.partyName || '')
      .toLowerCase()
      .includes(String(activeDoc.partyName).toLowerCase());
  });
  const summaryText = [
    `${compName} (${corp})${gst ? ` | GSTIN: ${gst}` : ''}`,
    `Bill/Ref: ${billNo} | Date: ${billDate}`,
    `Party: ${partyName} — ${siteLoc}`,
    `Scope: ${workSummary}`,
    `Billed: ₹${totalAmt.toLocaleString('en-IN')} | Paid: ₹${paidAmt.toLocaleString('en-IN')} | Balance: ₹${dueAmt.toLocaleString('en-IN')}`,
    bank?.accountNo ? `Bank: ${bank.bankName || ''} | A/c: ${bank.accountNo} | IFSC: ${bank.ifsc || ''}` : '',
    bank?.upiId ? `UPI: ${bank.upiId}` : '',
  ]
    .filter(Boolean)
    .join('\n');
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-4 print:bg-white print:text-zinc-900 print:border-zinc-300 print:rounded-none ${
        isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-700/30 pb-3">
        <div>
          <p className="text-[10px] font-mono-num uppercase tracking-wider text-amber-400 print:text-zinc-700 font-bold">
            Client Statement &amp; Site Handover ({corp}) • Bill #{billNo} • {billDate}
          </p>
          <h3 className="text-base sm:text-lg font-extrabold">{compName}</h3>
          {gst && <p className="text-[11px] font-mono-num opacity-75">GSTIN: {gst}</p>}
          {activeDoc?.phones && (
            <p className="text-[11px] font-mono-num opacity-75">Contact: {activeDoc.phones}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <select
            value={presetKey}
            onChange={(e) => setPresetKey(e.target.value)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-mono-num border outline-none ${
              isDark ? 'bg-[#0C0D11] border-zinc-700 text-zinc-200' : 'bg-[#F8F6F2] border-stone-300 text-zinc-900'
            }`}
          >
            <option value="CUSTOM">Active / Custom Doc</option>
            <option value="ODHAV_STC">Preset: Odhav Estate (Bill #6)</option>
          </select>
          <button
            type="button"
            onClick={handleCopy}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
              isDark ? 'bg-[#0C0D11] border-zinc-700 hover:border-amber-400/60' : 'bg-[#F8F6F2] border-stone-300'
            }`}
          >
            {copied ? 'Copied' : 'Copy WhatsApp'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-amber-500 text-zinc-950 hover:bg-amber-400 transition"
          >
            Print / PDF
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className={`p-3 rounded-xl border print:bg-zinc-50 print:border-zinc-300 ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
          <p className="opacity-65 text-[10px] uppercase">Party &amp; Site</p>
          <p className="font-bold mt-0.5">{partyName}</p>
          <p className="opacity-75 text-[11px]">{siteLoc}</p>
        </div>
        <div className={`p-3 rounded-xl border print:bg-zinc-50 print:border-zinc-300 ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
          <p className="opacity-65 text-[10px] uppercase">Billed / Received</p>
          <p className="font-mono-num font-bold mt-0.5">₹{totalAmt.toLocaleString('en-IN')}</p>
          <p className="font-mono-num text-emerald-400 print:text-emerald-700 text-[11px]">Paid: ₹{paidAmt.toLocaleString('en-IN')}</p>
        </div>
        <div className={`p-3 rounded-xl border print:bg-zinc-50 print:border-zinc-300 ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
          <p className="opacity-65 text-[10px] uppercase">Balance Due</p>
          <p className="font-mono-num font-extrabold text-amber-400 print:text-zinc-900 mt-0.5">₹{dueAmt.toLocaleString('en-IN')}</p>
          <p className="opacity-70 text-[11px]">{siteTerms}</p>
        </div>
      </div>
      <div className={`p-3 rounded-xl border text-xs print:bg-zinc-50 print:border-zinc-300 ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
        <p className="font-extrabold text-[10px] uppercase opacity-75">Work Scope &amp; Handover Summary</p>
        <p className="mt-1 leading-relaxed">{workSummary}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className={`p-3 rounded-xl border space-y-1 print:bg-zinc-50 print:border-zinc-300 ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
          <p className="font-extrabold text-[11px] uppercase opacity-80">Settlement &amp; Receipt Proof</p>
          {partyPayments.length === 0 ? (
            <p className="opacity-60">No receipt vouchers linked yet.</p>
          ) : (
            partyPayments.slice(0, 5).map((p, i) => (
              <div key={p.id || i} className="flex items-center justify-between font-mono-num text-[11px]">
                <span className="truncate">{p.date || '-'} • {String(p.mode || 'CASH').toUpperCase()} ({p.utr || p.chequeNo || p.ref || '-'})</span>
                <span className="font-bold ml-2">₹{Number(p.amount || 0).toLocaleString('en-IN')}</span>
              </div>
            ))
          )}
        </div>
        <div className={`p-3 rounded-xl border space-y-1 print:bg-zinc-50 print:border-zinc-300 ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
          <p className="font-extrabold text-[11px] uppercase opacity-80">Bank &amp; UPI Details</p>
          <p className="font-mono-num text-[11px]">Account: {bank?.accountName || compName}</p>
          <p className="font-mono-num text-[11px]">Bank: {bank?.bankName || 'HDFC Bank'} • IFSC: {bank?.ifsc || '-'}</p>
          <p className="font-mono-num text-[11px]">A/c No: {bank?.accountNo || '-'}</p>
          {bank?.upiId && <p className="font-mono-num text-[11px] text-emerald-400 print:text-emerald-700">UPI: {bank.upiId}</p>}
        </div>
      </div>
      <div className="pt-2 border-t border-zinc-700/20 flex flex-wrap items-center justify-between gap-2 text-[10px] opacity-70">
        <span>Declaration: Subject to site measurements, depth logs, and mutually agreed drilling terms.</span>
        <span className="font-mono-num">Authorized Signatory — {compName}</span>
      </div>
      <AiAssistantFab corp={typeof corp !== 'undefined' ? corp : 'STC'} isDark={typeof isDark !== 'undefined' ? isDark : false} />
    </div>
  );
}
export default ClientPortalPanel;