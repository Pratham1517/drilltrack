import React, { useState } from 'react';
import { SkoteCheckbox } from './SkoteUI';
const DIVISION_META = {
  NTC: { label: 'Narnarayan Tubewell Company', sub: 'GSTIN: 24IDMPP4157E1ZA • HDFC ••••6101' },
  STC: { label: 'Sahjanand Tubewell Company', sub: 'Non-GST Division • HDFC ••••6080' },
  GTC: { label: 'Gopinath Tubewell Company', sub: 'Non-GST Division • IDFC FIRST ••••9495' },
};
export default function SkoteLoginCard({ onAuthenticated, defaultDivision = 'NTC' }) {
  const [division, setDivision] = useState(DIVISION_META[defaultDivision] ? defaultDivision : 'NTC');
  const [passcode, setPasscode] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const meta = DIVISION_META[division] || DIVISION_META.NTC;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError('Please enter admin access key to unlock DRILLTRACK ERP.');
      return;
    }
    setError('');
    try {
      sessionStorage.setItem('dt_skote_auth', '1');
      sessionStorage.setItem('dt_skote_division', division);
      if (rememberMe) localStorage.setItem('dt_skote_division', division);
    } catch {}
    if (onAuthenticated) onAuthenticated({ division, rememberMe, passcode: passcode.trim() });
    window.dispatchEvent(new Event('dt-skote-auth-change'));
  };
  return (
    <div data-dt-shell="login" className="dt-poster-light min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-stone-300/90 rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-[#121214] px-6 py-5 flex items-center justify-between text-white border-b border-[#C59B27]/40">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#F5DC8B]">DRILLTRACK Executive Studio</div>
            <h2 className="text-base font-extrabold mt-0.5">Welcome Back!</h2>
            <p className="text-xs text-zinc-300 mt-0.5">Sign in to continue to Borewell ERP.</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#1a1b20] border border-[#C59B27]/60 text-[#F5DC8B] font-black flex items-center justify-center text-sm shadow-lg">DT</div>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-zinc-700 mb-1.5">Active Contracting Division</label>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="w-full px-3.5 py-2.5 font-semibold border border-stone-300 rounded-xl bg-[#F5F2EC] text-zinc-900 focus:bg-white focus:outline-none focus:border-[#C59B27]"
            >
              <option value="NTC">Narnarayan Tubewell Company (GSTIN: 24IDMPP4157E1ZA)</option>
              <option value="STC">Sahjanand Tubewell Company — Ahmedabad (Non-GST)</option>
              <option value="GTC">Gopinath Tubewell Company — Ahmedabad (Non-GST)</option>
            </select>
          </div>
          <div>
            <label className="block font-bold text-zinc-700 mb-1.5">Admin Access Key</label>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter access key"
              className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl bg-[#F5F2EC] text-zinc-900 focus:bg-white focus:outline-none focus:border-[#C59B27]"
            />
          </div>
          {error ? <p className="font-bold text-rose-600">{error}</p> : null}
          <div className="flex items-center justify-between pt-1">
            <SkoteCheckbox checked={rememberMe} onChange={setRememberMe} label="Remember session" />
            <span className="text-[11px] text-zinc-500 font-semibold">{division} • Ahmedabad</span>
          </div>
          <p className="text-[11px] text-zinc-500 font-mono-num">{meta.sub}</p>
          <button type="submit" className="w-full py-3 rounded-xl bg-[#121214] hover:bg-zinc-800 text-[#F5DC8B] border border-[#C59B27]/50 font-extrabold tracking-wide shadow transition-colors cursor-pointer">
            Log In to Executive Studio →
          </button>
        </form>
      </div>
    </div>
  );
}
