import React, { useState } from 'react';
import { SkoteCheckbox } from './SkoteUI';
export default function SkoteLoginCard({ onAuthenticated, defaultDivision = 'NTC' }) {
  const [division, setDivision] = useState(defaultDivision);
  const [passcode, setPasscode] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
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
      if (rememberMe) {
        localStorage.setItem('dt_skote_division', division);
      }
    } catch {}
    if (onAuthenticated) {
      onAuthenticated({ division, rememberMe, passcode: passcode.trim() });
    }
    window.dispatchEvent(new Event('dt-skote-auth-change'));
  };
  return (
    <div data-dt-shell="login" className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md dt-glass dt-lift overflow-hidden dt-pop-in">
        <div className="bg-gradient-to-r from-[#151b2b] to-[#26314f] px-6 py-5 flex items-center justify-between text-white">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300">
              DRILLTRACK Executive Studio
            </div>
            <h2 className="text-base font-extrabold mt-0.5">Welcome Back !</h2>
            <p className="text-xs text-slate-300 mt-0.5">Sign in to continue to Borewell ERP.</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#556ee6] to-[#12b886] text-white font-black flex items-center justify-center text-sm shadow-lg">
            DT
          </div>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Active Contracting Division</label>
            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs font-semibold border border-slate-200 rounded-xl bg-slate-50/80 focus:bg-white focus:outline-none focus:border-[#556ee6]"
            >
              <option value="NTC">Narnarayan Tubewell Company (GSTIN: 24IDMPP4157E1ZA)</option>
              <option value="STC">Sahjanand Tubewell Company ? Ahmedabad</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Admin Access Key</label>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter access key"
              className="w-full px-3.5 py-2.5 text-xs border border-slate-200 rounded-xl bg-slate-50/80 focus:bg-white focus:outline-none focus:border-[#556ee6]"
            />
          </div>
          {error ? <p className="text-xs font-bold text-[#f03e3e]">{error}</p> : null}
          <div className="flex items-center justify-between pt-1">
            <SkoteCheckbox checked={rememberMe} onChange={setRememberMe} label="Remember session" />
            <span className="text-[11px] text-slate-400 font-semibold">Odhav · Ahmedabad</span>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#151b2b] hover:bg-[#556ee6] text-white text-xs font-extrabold tracking-wide shadow transition-colors cursor-pointer"
          >
            Log In to Executive Studio →
          </button>
        </form>
      </div>
    </div>
  );
}
