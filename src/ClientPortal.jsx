import React, { useState } from 'react';
import { AiAssistantFab } from './erpExtensions';
export function ClientPortalPanel({
  corp = 'STC',
  payments = [],
  docs = [],
  isDark = true,
  onOpenAdminLogin,
}) {
  const [lang, setLang] = useState('gu');
  const [selectedCorp, setSelectedCorp] = useState(
    corp === 'NTC' ? 'NTC' : corp === 'GTC' ? 'GTC' : 'STC'
  );
  const [copied, setCopied] = useState(false);
  const companyName =
    selectedCorp === 'STC'
      ? 'Sahjanand Tubewell Company'
      : selectedCorp === 'GTC'
        ? 'Gopinath Tubewell Company'
        : 'Narnarayan Tubewell Company';
  const totalBilled = Array.isArray(docs) && docs.length
    ? docs.reduce((s, d) => s + Number(d.totalAmount || d.amount || 0), 0)
    : 1390380;
  const totalPaid = Array.isArray(payments) && payments.length
    ? payments.reduce((s, p) => s + Number(p.amount || 0), 0)
    : 0;
  async function handleCopySummary() {
    const text = [
      `${companyName} (${selectedCorp})`,
      'Party: ODHAV ESTATE INFRASTRUCTURE DEVELOPMENT LTD — Odhav, Ahmedabad',
      `Billed: ₹${Number(totalBilled || 1390380).toLocaleString('en-IN')} | Received: ₹${Number(totalPaid).toLocaleString('en-IN')}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className={`min-h-screen p-3 sm:p-6 ${isDark ? 'bg-[#09090B] text-zinc-100' : 'bg-[#F5F2EC] text-zinc-900'}`}>
      <section
        className={`dt-portal max-w-5xl mx-auto my-2 p-4 sm:p-6 rounded-2xl border space-y-4 text-sm ${
          isDark
            ? 'border-slate-700/60 bg-slate-900 text-slate-100'
            : 'border-stone-300 bg-white text-zinc-900 shadow-sm'
        }`}
      >
        <div className={`flex flex-wrap items-center justify-between gap-3 border-b pb-3 ${isDark ? 'border-slate-700' : 'border-stone-200'}`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-500">
              Client Portal • {selectedCorp}
            </p>
            <h2 className="text-lg font-bold">
              ODHAV ESTATE INFRASTRUCTURE DEVELOPMENT LTD
            </h2>
            <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-zinc-600'}`}>
              {companyName} • Odhav, Ahmedabad
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 print:hidden">
            {['STC', 'NTC', 'GTC'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setSelectedCorp(code)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                  selectedCorp === code
                    ? 'bg-amber-500 text-slate-950'
                    : isDark
                      ? 'bg-slate-800 text-slate-200'
                      : 'bg-stone-100 text-zinc-800 border border-stone-300'
                }`}
              >
                {code}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setLang('gu')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                lang === 'gu'
                  ? 'bg-amber-500 text-slate-950'
                  : isDark
                    ? 'bg-slate-800 text-slate-200'
                    : 'bg-stone-100 text-zinc-800 border border-stone-300'
              }`}
            >
              ગુજરાતી
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                lang === 'en'
                  ? 'bg-amber-500 text-slate-950'
                  : isDark
                    ? 'bg-slate-800 text-slate-200'
                    : 'bg-stone-100 text-zinc-800 border border-stone-300'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-stone-50 border-stone-300 text-zinc-800'
              }`}
            >
              {copied ? 'Copied' : 'Copy WhatsApp'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition"
            >
              Print / PDF
            </button>
            {typeof onOpenAdminLogin === 'function' && (
              <button
                type="button"
                onClick={onOpenAdminLogin}
                className="px-3 py-1.5 rounded-lg border border-amber-400/60 bg-amber-500/15 text-amber-500 font-semibold text-xs hover:bg-amber-500/25 transition"
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-800/90 border-slate-700' : 'bg-[#FAF8F5] border-stone-200'}`}>
            <div className={`text-xs ${isDark ? 'text-slate-300' : 'text-zinc-600'}`}>Total Depth / Nos.</div>
            <div className="text-base font-bold font-mono-num">1,010&apos; / 65 Nos.</div>
          </div>
          <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-800/90 border-slate-700' : 'bg-[#FAF8F5] border-stone-200'}`}>
            <div className={`text-xs ${isDark ? 'text-slate-300' : 'text-zinc-600'}`}>Total Billed</div>
            <div className="text-base font-bold text-amber-500 font-mono-num">
              ₹{Number(totalBilled || 1390380).toLocaleString('en-IN')}
            </div>
          </div>
          <div className={`p-3 rounded-lg border ${isDark ? 'bg-slate-800/90 border-slate-700' : 'bg-[#FAF8F5] border-stone-200'}`}>
            <div className={`text-xs ${isDark ? 'text-slate-300' : 'text-zinc-600'}`}>Received</div>
            <div className="text-base font-bold text-emerald-500 font-mono-num">
              ₹{Number(totalPaid).toLocaleString('en-IN')}
            </div>
          </div>
        </div>
        <div className={`p-4 rounded-xl border space-y-1.5 ${isDark ? 'bg-slate-950/80 border-slate-700' : 'bg-[#FAF8F5] border-stone-200'}`} lang={lang}>
          <h3 className="text-sm font-bold text-amber-500">
            {lang === 'gu' ? 'અમારા વિશે (About Us)' : 'About Us'}
          </h3>
          <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-200' : 'text-zinc-700'}`}>
            {lang === 'gu'
              ? `${companyName} અમદાવાદ અને ગુજરાતમાં બોરવેલ ડ્રિલિંગ, કેસિંગ, લોગિંગ અને ફ્લશિંગ સેવાઓ આપે છે. સંપર્ક: 6353045610 / 9227200334.`
              : `${companyName} provides tubewell drilling, casing, logging, and flushing across Ahmedabad and Gujarat. Contact: 6353045610 / 9227200334.`}
          </p>
        </div>
        <AiAssistantFab corp={selectedCorp} isDark={Boolean(isDark)} />
      </section>
    </div>
  );
}
export default ClientPortalPanel;