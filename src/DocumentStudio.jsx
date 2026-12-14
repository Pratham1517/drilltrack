import React, { useState } from 'react';
import {
  X, Printer, Send, Layers, Droplets, ShieldCheck, Building2, CheckCircle2
} from 'lucide-react';

export default function DocumentStudio({ doc, company, onClose }) {
  const [viewTab, setViewTab] = useState('A4_DOC'); // 'A4_DOC' | 'STRATA_LOG'

  if (!doc || !company) return null;

  const items = doc.boqItems && doc.boqItems.length > 0
    ? doc.boqItems
    : [
        {
          id: 1,
          desc: doc.scope || 'Tube Well Drilling & Casing Installation',
          unit: 'FT',
          qty: Number(doc.footage || 0),
          rate: Number(doc.rate || 0),
        },
      ];

  const subTotal = items.reduce((sum, it) => sum + Number(it.qty || 0) * Number(it.rate || 0), 0);
  const applyGst = company.hasGst && doc.withGst !== false;
  const cgst = applyGst ? Math.round(subTotal * 0.09) : 0;
  const sgst = applyGst ? Math.round(subTotal * 0.09) : 0;
  const grandTotal = subTotal + cgst + sgst;
  const received = Number(doc.receivedAmount || 0);
  const balanceDue = grandTotal - received;

  const totalDepth = Number(doc.footage || 600);
  const casingDepth = Number(doc.casingDepth || Math.round(totalDepth * 0.55));
  const strainerStart = Number(doc.strainerStart || Math.round(totalDepth * 0.55));
  const strainerEnd = Number(doc.strainerEnd || Math.round(totalDepth * 0.88));
  const waterLevel = Number(doc.waterLevel || Math.round(totalDepth * 0.35));

  const shareWhatsApp = () => {
    const gstText = applyGst ? `%0AGSTIN: ${company.gst} (18% GST Incl.)` : '';
    const msg = `*${company.name}*${gstText}%0ADoc: ${doc.type.toUpperCase()} (${doc.refNo})%0AParty: ${doc.partyName}%0ASite: ${doc.location}%0ATotal Depth: ${totalDepth} FT%0AGrand Total: ₹${grandTotal.toLocaleString('en-IN')}%0AReceived: ₹${received.toLocaleString('en-IN')}%0ABalance Due: ₹${balanceDue.toLocaleString('en-IN')}`;
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#0B0F19] border border-white/15 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl my-auto">
        {/* Top Studio Toolbar (Hidden during Print) */}
        <div className="px-5 py-3.5 bg-[#0F1524] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewTab('A4_DOC')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                viewTab === 'A4_DOC'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white'
              }`}
            >
              Official A4 {doc.type}
            </button>
            <button
              onClick={() => setViewTab('STRATA_LOG')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                viewTab === 'STRATA_LOG'
                  ? 'bg-cyan-600 text-white shadow'
                  : 'bg-white/[0.04] text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Borehole Strata &amp; Casing Log</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={shareWhatsApp}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30 text-xs font-bold transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center space-x-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/[0.06] text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* TAB 1: A4 CORPORATE LETTERHEAD */}
        {viewTab === 'A4_DOC' && (
          <div className="p-4 sm:p-8 bg-slate-900/60 max-h-[82vh] overflow-y-auto print:p-0 print:bg-white print:max-h-none">
            <div className="bg-white text-slate-900 rounded-2xl print:rounded-none p-6 sm:p-10 shadow-xl space-y-6 max-w-3xl mx-auto">
              {/* Letterhead Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-900 pb-5">
                <div>
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">
                      DT
                    </div>
                    <div>
                      <h1 className="text-xl font-black tracking-tight text-slate-900">
                        {company.name}
                      </h1>
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Subsurface Tube Well Drilling &amp; Water Infrastructure Engineers
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    Ahmedabad, Gujarat • Contact: +91 81416 18229
                  </p>
                  {company.hasGst && (
                    <p className="text-xs font-extrabold text-slate-900 mt-1">
                      GSTIN: <span className="font-mono">{company.gst}</span>
                    </p>
                  )}
                </div>

                <div className="sm:text-right">
                  <span className="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-xs font-black uppercase tracking-widest">
                    {applyGst && doc.type === 'Invoice' ? 'TAX INVOICE' : doc.type.toUpperCase()}
                  </span>
                  <p className="text-xs font-bold text-slate-700 mt-2 font-mono">
                    Ref No: {doc.refNo}
                  </p>
                  <p className="text-xs text-slate-500">Date: {doc.date}</p>
                  {doc.chopdaPage && (
                    <p className="text-[11px] font-semibold text-slate-500">
                      Ledger Ref: {doc.chopdaPage}
                    </p>
                  )}
                </div>
              </div>

              {/* Client & Site Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
                <div>
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    BILLED TO / CLIENT DETAILS
                  </p>
                  <p className="font-black text-sm text-slate-900 mt-1 uppercase">
                    {doc.partyName}
                  </p>
                  <p className="text-slate-600 mt-0.5">Site Location: {doc.location}</p>
                  {doc.phone && <p className="text-slate-600">Contact: {doc.phone}</p>}
                </div>
                <div className="sm:text-right">
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    TECHNICAL SPECIFICATIONS
                  </p>
                  <p className="font-bold text-slate-800 mt-1">Target Depth: {totalDepth} FT</p>
                  <p className="text-slate-600">Casing Depth: {casingDepth} FT</p>
                  <p className="text-slate-600">Stage: {doc.stage}</p>
                </div>
              </div>

              {/* BOQ Engineering Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 text-white uppercase text-[10px] tracking-wider">
                      <th className="py-2.5 px-3 rounded-tl-lg">#</th>
                      <th className="py-2.5 px-3">Description of Engineering Work &amp; Material</th>
                      <th className="py-2.5 px-3 text-right">Qty / Unit</th>
                      <th className="py-2.5 px-3 text-right">Rate (₹)</th>
                      <th className="py-2.5 px-3 text-right rounded-tr-lg">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 border-b border-slate-300">
                    {items.map((item, index) => {
                      const rowTotal = Number(item.qty || 0) * Number(item.rate || 0);
                      return (
                        <tr key={item.id || index}>
                          <td className="py-3 px-3 font-mono text-slate-500">{index + 1}</td>
                          <td className="py-3 px-3 font-bold text-slate-800">{item.desc}</td>
                          <td className="py-3 px-3 text-right font-mono">
                            {item.qty} {item.unit || 'FT'}
                          </td>
                          <td className="py-3 px-3 text-right font-mono">
                            {Number(item.rate).toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                            {rowTotal.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Totals & Bank Info */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-7 space-y-3 text-[11px] text-slate-600">
                  {company.hasGst && (
                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-slate-800">
                      <p className="font-extrabold text-xs text-blue-950 uppercase">
                        Bank Details for NEFT / RTGS:
                      </p>
                      <p className="mt-1">
                        <strong>A/c Name:</strong> {company.name}
                      </p>
                      <p>
                        <strong>Bank:</strong> HDFC Bank Ltd. (Current Account) • Ahmedabad
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="font-extrabold text-slate-800 uppercase">Terms &amp; Conditions:</p>
                    <ul className="list-disc pl-4 space-y-0.5 mt-1">
                      <li>30% Advance required before Rig Mobilization at site.</li>
                      <li>Final billing based on actual drilled &amp; lowered casing footage.</li>
                      <li>Water yield depends on natural subsurface aquifer strata.</li>
                    </ul>
                  </div>
                </div>

                <div className="sm:col-span-5 bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Sub-Total</span>
                    <span className="font-mono font-bold">₹ {subTotal.toLocaleString('en-IN')}</span>
                  </div>
                  {applyGst && (
                    <>
                      <div className="flex justify-between text-slate-600">
                        <span>CGST (9%)</span>
                        <span className="font-mono">₹ {cgst.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>SGST (9%)</span>
                        <span className="font-mono">₹ {sgst.toLocaleString('en-IN')}</span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between pt-2 border-t border-slate-300 text-sm font-black text-slate-900">
                    <span>Grand Total</span>
                    <span className="font-mono">₹ {grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Advance / Paid</span>
                    <span className="font-mono">₹ {received.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-rose-700 font-extrabold pt-1 border-t border-slate-200">
                    <span>Balance Payable</span>
                    <span className="font-mono">₹ {balanceDue.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Signature Block */}
              <div className="pt-8 flex justify-between items-end text-xs">
                <div className="text-slate-400">
                  <p>Receiver&apos;s Signature &amp; Stamp</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-slate-900">For, {company.name}</p>
                  <p className="text-slate-500 mt-6 font-bold">Authorized Signatory</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BOREHOLE STRATA & CASING CROSS-SECTION */}
        {viewTab === 'STRATA_LOG' && (
          <div className="p-6 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-base text-white">
                  Subsurface Borehole Strata &amp; Pipe Lowering Chart
                </h3>
                <p className="text-xs text-slate-400">
                  Site: {doc.location} • Total Drilled Depth: {totalDepth} FT
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono-num font-bold">
                Static Water Level: ~{waterLevel} FT
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#070A11] border border-white/10 rounded-2xl p-6">
              {/* Visual Cross-Section Column */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="w-full max-w-[220px] border-2 border-slate-700 rounded-xl overflow-hidden text-[11px] font-mono-num">
                  {/* Top Soil Layer */}
                  <div className="bg-amber-950/60 border-b border-amber-700/40 p-3 flex justify-between items-center">
                    <span className="text-amber-300 font-bold">0 - {Math.round(totalDepth * 0.25)} FT</span>
                    <span className="text-slate-300">Alluvial Soil / Clay</span>
                  </div>
                  {/* Sand & Gravel Aquifer */}
                  <div className="bg-cyan-950/50 border-b border-cyan-700/40 p-4 flex justify-between items-center relative">
                    <span className="text-cyan-300 font-bold">
                      {Math.round(totalDepth * 0.25)} - {strainerEnd} FT
                    </span>
                    <span className="text-cyan-100 font-bold">Sand + Gravel Zone</span>
                  </div>
                  {/* Hard Rock / Bottom */}
                  <div className="bg-slate-900 p-4 flex justify-between items-center">
                    <span className="text-slate-400 font-bold">
                      {strainerEnd} - {totalDepth} FT
                    </span>
                    <span className="text-slate-400">Hard Strata / Sump</span>
                  </div>
                </div>
              </div>

              {/* Engineering Specifications Breakdown */}
              <div className="md:col-span-7 space-y-3 text-xs">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white">1. Blank Casing Pipe Assembly</p>
                    <p className="text-slate-400 text-[11px]">{doc.scope}</p>
                  </div>
                  <span className="font-mono-num font-extrabold text-blue-400">
                    0 to {casingDepth} FT
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-cyan-300">2. Slotted Strainer Pipe (જારી ઝોન)</p>
                    <p className="text-slate-300 text-[11px]">Precision V-Wire / Machine Slotted Filter</p>
                  </div>
                  <span className="font-mono-num font-extrabold text-cyan-300">
                    {strainerStart} to {strainerEnd} FT
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] flex justify-between items-center">
                  <div>
                    <p className="font-bold text-white">3. Pea Gravel Packing &amp; Compressor Flushing</p>
                    <p className="text-slate-400 text-[11px]">Washed River Gravel + High-Pressure Air Development</p>
                  </div>
                  <span className="font-mono-num font-extrabold text-emerald-400">COMPLETED</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
