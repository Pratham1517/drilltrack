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
  const [selectedCorp, setSelectedCorp] = useState(corp === 'NTC' ? 'NTC' : 'STC');
  const isSTC = selectedCorp === 'STC';
  const companyName = isSTC ? 'Sahjanand Tubewell Company' : 'Narnarayan Tubewell Company';
  const totalBilled = Array.isArray(docs) && docs.length
    ? docs.reduce((s, d) => s + Number(d.totalAmount || d.amount || 0), 0)
    : 1390380;
  const totalPaid = Array.isArray(payments) && payments.length
    ? payments.reduce((s, p) => s + Number(p.amount || 0), 0)
    : 0;
  return (
    <section className="dt-portal max-w-5xl mx-auto my-4 p-4 rounded-xl border border-slate-700/60 bg-slate-900 text-slate-100 space-y-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 pb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Client Portal • {selectedCorp}
          </p>
          <h2 className="text-lg font-bold text-white">
            ODHAV ESTATE INFRASTRUCTURE DEVELOPMENT LTD
          </h2>
          <p className="text-xs text-slate-300">
            {companyName} • Odhav, Ahmedabad
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={() => setSelectedCorp('STC')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${isSTC ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-200'}`}
          >
            STC
          </button>
          <button
            type="button"
            onClick={() => setSelectedCorp('NTC')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${!isSTC ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-200'}`}
          >
            NTC
          </button>
          <button
            type="button"
            onClick={() => setLang('gu')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${lang === 'gu' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-200'}`}
          >
            ગુજરાતી
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${lang === 'en' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-200'}`}
          >
            English
          </button>
          {typeof onOpenAdminLogin === 'function' && (
            <button
              type="button"
              onClick={onOpenAdminLogin}
              className="px-3 py-1.5 rounded-lg border border-amber-400/60 bg-amber-500/15 text-amber-300 font-semibold text-xs hover:bg-amber-500/25 transition"
            >
              Admin Login
            </button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-lg bg-slate-800/90 border border-slate-700">
          <div className="text-xs text-slate-300">Total Depth / Nos.</div>
          <div className="text-base font-bold text-white font-mono-num">1,010&apos; / 65 Nos.</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-800/90 border border-slate-700">
          <div className="text-xs text-slate-300">Total Billed</div>
          <div className="text-base font-bold text-amber-400 font-mono-num">
            ₹{Number(totalBilled || 1390380).toLocaleString('en-IN')}
          </div>
        </div>
        <div className="p-3 rounded-lg bg-slate-800/90 border border-slate-700">
          <div className="text-xs text-slate-300">Received</div>
          <div className="text-base font-bold text-emerald-400 font-mono-num">
            ₹{Number(totalPaid).toLocaleString('en-IN')}
          </div>
        </div>
      </div>
      <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-700 space-y-1.5" lang={lang}>
        <h3 className="text-sm font-bold text-amber-400">
          {lang === 'gu' ? 'અમારા વિશે (About Us)' : 'About Us'}
        </h3>
        <p className="text-xs leading-relaxed text-slate-200">
          {lang === 'gu'
            ? `${companyName} અમદાવાદ અને ગુજરાતમાં બોરવેલ ડ્રિલિંગ, કેસિંગ, લોગિંગ અને ફ્લશિંગ સેવાઓ આપે છે. સંપર્ક: 6353045610 / 9227200334.`
            : `${companyName} provides tubewell drilling, casing, logging, and flushing across Ahmedabad and Gujarat. Contact: 6353045610 / 9227200334.`}
        </p>
      </div>
      <AiAssistantFab corp={selectedCorp} isDark={Boolean(isDark)} />
    </section>
  );
}
export default ClientPortalPanel;