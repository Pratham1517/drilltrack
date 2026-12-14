import React, { useState, useEffect } from 'react';
import {
  Lock, KeyRound, Delete, CheckCircle2, Eye, EyeOff,
  Settings2, ArrowRight, ArrowLeft, AlertTriangle, Sun, Moon, Award
} from 'lucide-react';

export const COMPANIES = [
  {
    code: 'NTC',
    shortName: 'Narnarayan',
    name: 'NARNARAYAN TUBEWELL CO.',
    tagline: 'Industrial & Infrastructure Drilling',
    hasGst: true,
    gst: '24IDMPP4157E1ZA',
    badge: 'GST REGISTERED',
    gradient: 'from-blue-600 via-indigo-600 to-cyan-600',
    accentBorder: 'border-blue-500/40',
    accentText: 'text-blue-500',
    accentGlow: 'shadow-blue-600/20',
  },
  {
    code: 'STC',
    shortName: 'Sahjanand',
    name: 'SAHJANAND TUBEWELL CO.',
    tagline: 'Commercial & Society Borewell Division',
    hasGst: false,
    gst: null,
    badge: 'PROPRIETARY FIRM',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
    accentBorder: 'border-emerald-500/40',
    accentText: 'text-emerald-500',
    accentGlow: 'shadow-emerald-600/20',
  },
  {
    code: 'GTC',
    shortName: 'Gopinath',
    name: 'GOPINATH TUBEWELL CO.',
    tagline: 'Rig Operations & Subsurface Maintenance',
    hasGst: false,
    gst: null,
    badge: 'FIELD DIVISION',
    gradient: 'from-violet-600 via-purple-600 to-indigo-700',
    accentBorder: 'border-violet-500/40',
    accentText: 'text-violet-400',
    accentGlow: 'shadow-violet-600/20',
  },
];

export function CompanyLogo({ code = 'NTC', size = 'md' }) {
  const dim = size === 'lg' ? 'w-14 h-14' : size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';

  if (code === 'STC') {
    return (
      <div className={`${dim} rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-700 to-slate-950 border border-emerald-400/40 shadow-lg shadow-emerald-900/25 flex items-center justify-center relative overflow-hidden shrink-0`}>
        <svg viewBox="0 0 48 48" fill="none" className="w-7 h-7">
          <circle cx="24" cy="24" r="17" stroke="#A7F3D0" strokeWidth="2.2" strokeDasharray="5 3" />
          <path d="M14 27C17 23 21 23 24 27C27 31 31 31 34 27" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M16 19C19 16 22 16 24 19C26 22 29 22 32 19" stroke="#6EE7B7" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="11" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  if (code === 'GTC') {
    return (
      <div className={`${dim} rounded-2xl bg-gradient-to-br from-violet-600 via-purple-800 to-slate-950 border border-violet-400/40 shadow-lg shadow-violet-950/30 flex items-center justify-center relative overflow-hidden shrink-0`}>
        <svg viewBox="0 0 48 48" fill="none" className="w-7 h-7">
          <rect x="11" y="8" width="26" height="32" rx="6" stroke="#DDD6FE" strokeWidth="2.2" />
          <path d="M18 14V34M24 11V37M30 14V34" stroke="#C4B5FD" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 24H33" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`${dim} rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-950 border border-blue-400/40 shadow-lg shadow-blue-900/25 flex items-center justify-center relative overflow-hidden shrink-0`}>
      <svg viewBox="0 0 48 48" fill="none" className="w-7 h-7">
        <path d="M24 4L41 14V34L24 44L7 34V14L24 4Z" stroke="#93C5FD" strokeWidth="2.2" fill="rgba(15, 23, 42, 0.35)" />
        <path d="M24 10V38M19 16L29 20M19 23L29 27M21 31L27 34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="10" r="2.3" fill="#38BDF8" />
      </svg>
    </div>
  );
}

export default function LoginGate({
  isDark,
  toggleTheme,
  savedPin,
  setSavedPin,
  onLoginSuccess,
  onBackToClientPortal,
}) {
  const [selectedCorp, setSelectedCorp] = useState('NTC');
  const [authMode, setAuthMode] = useState('PIN');
  const [savedPass] = useState(() => localStorage.getItem('dt_master_pass_v3') || 'Pratham@1503');
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [shake, setShake] = useState(false);

  const triggerError = (msg) => {
    setError(msg);
    setShake(true);
    setTimeout(() => setShake(false), 450);
  };

  useEffect(() => {
    if (authMode === 'PIN' && pin.length === 4) {
      if (pin === savedPin) {
        setError('');
        onLoginSuccess(selectedCorp);
        setPin('');
      } else {
        triggerError('Invalid Security PIN! Try again.');
        setTimeout(() => setPin(''), 300);
      }
    }
  }, [pin, authMode, savedPin, selectedCorp, onLoginSuccess]);

  useEffect(() => {
    if (authMode !== 'PIN') return;
    const onKeyDown = (e) => {
      if (/^[0-9]$/.test(e.key)) {
        setPin((prev) => (prev.length < 4 ? prev + e.key : prev));
        setError('');
      } else if (e.key === 'Backspace') {
        setPin((prev) => prev.slice(0, -1));
        setError('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authMode]);

  const handleDigitClick = (digit) => {
    if (pin.length < 4) {
      setError('');
      setPin((prev) => prev + digit);
    }
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
    setError('');
  };

  const handlePasswordLogin = (e) => {
    e.preventDefault();
    if (password === savedPass || password === savedPin) {
      setError('');
      onLoginSuccess(selectedCorp);
      setPassword('');
    } else {
      triggerError('Incorrect Administrator Password!');
    }
  };

  const handleUpdatePin = (e) => {
    e.preventDefault();
    if (oldPin !== savedPin) {
      triggerError('Current PIN is incorrect!');
      return;
    }
    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
      triggerError('New PIN must be exactly 4 digits.');
      return;
    }
    if (newPin !== confirmPin) {
      triggerError('New PINs do not match!');
      return;
    }
    localStorage.setItem('dt_master_pin_v3', newPin);
    setSavedPin(newPin);
    setOldPin('');
    setNewPin('');
    setConfirmPin('');
    setError('');
    setSuccessMsg('New Master PIN saved!');
    setTimeout(() => {
      setSuccessMsg('');
      setAuthMode('PIN');
      setPin('');
    }, 1200);
  };

  const activeCompany = COMPANIES.find((c) => c.code === selectedCorp);
  const pageSurface = isDark ? 'client-hero-mesh text-slate-100' : 'client-light-mesh text-slate-900';
  const glassCard = isDark ? 'glass-panel-dark' : 'glass-panel-light';

  return (
    <div className={`min-h-screen flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden select-none transition-colors duration-300 ${pageSurface}`}>
      {/* TOP NAVIGATION BAR: Back to Client Portal + Theme Switch */}
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between z-30 pb-4">
        <button
          type="button"
          onClick={onBackToClientPortal}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full border text-xs font-bold shadow-sm transition ${
            isDark
              ? 'bg-[#111318]/90 border-white/15 text-slate-200 hover:border-cyan-400 hover:text-cyan-300'
              : 'bg-white/95 border-slate-300 text-slate-800 hover:border-blue-600 hover:text-blue-600'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Client Portal</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full border text-xs font-semibold shadow-sm transition ${
            isDark
              ? 'bg-[#111318]/90 border-white/15 text-slate-200 hover:border-blue-500'
              : 'bg-white/95 border-slate-300 text-slate-800 hover:border-blue-600'
          }`}
        >
          {isDark ? <Sun className="w-3.5 h-3.5 text-sky-400" /> : <Moon className="w-3.5 h-3.5 text-blue-600" />}
          <span>{isDark ? 'Daylight Studio' : 'Carbon Dark'}</span>
        </button>
      </div>

      {/* MAIN EXECUTIVE LOGIN VAULT */}
      <div className={`w-full max-w-4xl mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden z-10 transition-all ${glassCard}`}>
        <div className={`lg:col-span-5 p-7 sm:p-8 border-b lg:border-b-0 lg:border-r flex flex-col justify-between space-y-7 ${isDark ? 'bg-[#0C101B]/90 border-white/[0.08]' : 'bg-slate-50/90 border-slate-200'}`}>
          <div className="space-y-6">
            <div className="flex items-center space-x-3.5">
              <CompanyLogo code={selectedCorp} size="lg" />
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`font-display font-bold text-xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    DRILLTRACK
                  </span>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-blue-600/15 text-blue-500 border border-blue-500/30">
                    VAULT
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                  Executive Command &amp; ERP Access
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                SELECT WORKSPACE ENTITY
              </label>
              <div className="space-y-2.5">
                {COMPANIES.map((comp) => {
                  const isSelected = selectedCorp === comp.code;
                  return (
                    <button
                      key={comp.code}
                      type="button"
                      onClick={() => setSelectedCorp(comp.code)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                        isSelected
                          ? isDark
                            ? `bg-white/[0.07] ${comp.accentBorder} shadow-md`
                            : 'bg-blue-600/10 border-blue-600 shadow-sm'
                          : isDark
                          ? 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.05]'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3 min-w-0 pr-2">
                        <CompanyLogo code={comp.code} size="sm" />
                        <div className="min-w-0">
                          <p className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            {comp.name}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5 font-mono-num">
                            {comp.hasGst ? `GSTIN: ${comp.gst}` : comp.badge}
                          </p>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'border-blue-500 bg-blue-600' : 'border-slate-500'}`}>
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${isDark ? 'bg-white/[0.03] border-white/[0.09]' : 'bg-white border-slate-200 shadow-sm'}`}>
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-500">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                  FOUNDER &amp; MANAGING DIRECTOR
                </p>
                <p className={`font-display font-bold text-xs tracking-wide ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Pratham Patel
                </p>
              </div>
            </div>
            <span className="text-[9px] font-mono-num font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              VERIFIED
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
          <div className={`flex items-center justify-between gap-2 pb-6 border-b ${isDark ? 'border-white/[0.08]' : 'border-slate-200'}`}>
            <div className={`flex p-1 rounded-xl border ${isDark ? 'bg-[#08090C] border-white/[0.08]' : 'bg-slate-100 border-slate-200'}`}>
              <button
                type="button"
                onClick={() => { setAuthMode('PIN'); setError(''); setPin(''); }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center space-x-1.5 ${authMode === 'PIN' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-blue-500'}`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Quick PIN</span>
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode('PASSWORD'); setError(''); }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center space-x-1.5 ${authMode === 'PASSWORD' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-blue-500'}`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Password</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => { setAuthMode(authMode === 'CHANGE_PIN' ? 'PIN' : 'CHANGE_PIN'); setError(''); setSuccessMsg(''); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center space-x-1.5 ${authMode === 'CHANGE_PIN' ? 'bg-blue-600 text-white border-blue-600' : isDark ? 'bg-white/[0.03] border-white/[0.08] text-slate-300 hover:border-blue-500' : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-blue-500'}`}
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>{authMode === 'CHANGE_PIN' ? 'Back to Login' : 'Change PIN'}</span>
            </button>
          </div>

          <div className={`my-auto py-6 ${shake ? 'animate-bounce' : ''}`}>
            {authMode === 'PIN' && (
              <div className="max-w-xs mx-auto text-center space-y-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/25">
                    DRILLTRACK • {activeCompany?.code} GATE
                  </span>
                  <h2 className={`font-display text-xl font-bold mt-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Enter 4-Digit Master PIN
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Authorized Executive Access Only</p>
                </div>

                <div className="flex justify-center space-x-4">
                  {[0, 1, 2, 3].map((idx) => {
                    const filled = pin.length > idx;
                    return (
                      <div key={idx} className={`w-12 h-14 rounded-2xl border flex items-center justify-center transition-all ${filled ? 'bg-blue-600/15 border-blue-500 shadow-md shadow-blue-600/15' : isDark ? 'bg-[#08090C] border-white/10' : 'bg-slate-100 border-slate-300'}`}>
                        <div className={`w-3.5 h-3.5 rounded-full transition-all ${filled ? 'bg-blue-500 scale-110' : 'bg-slate-400/40'}`} />
                      </div>
                    );
                  })}
                </div>

                {error && (
                  <div className="flex items-center justify-center space-x-1.5 text-xs font-semibold text-rose-500 bg-rose-500/10 border border-rose-500/20 py-2 px-3 rounded-xl">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleDigitClick(num)}
                      className={`py-3.5 rounded-2xl active:scale-95 border font-mono-num text-lg font-bold transition ${isDark ? 'bg-[#151821] hover:bg-blue-600/20 border-white/[0.08] text-white' : 'bg-slate-50 hover:bg-blue-50 border-slate-200 text-slate-900 shadow-sm'}`}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setPin('')}
                    className={`py-3.5 rounded-2xl border text-xs font-bold transition ${isDark ? 'bg-white/[0.03] border-white/[0.06] text-slate-400 hover:text-rose-400' : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-rose-600'}`}
                  >
                    CLEAR
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDigitClick('0')}
                    className={`py-3.5 rounded-2xl active:scale-95 border font-mono-num text-lg font-bold transition ${isDark ? 'bg-[#151821] hover:bg-blue-600/20 border-white/[0.08] text-white' : 'bg-slate-50 hover:bg-blue-50 border-slate-200 text-slate-900 shadow-sm'}`}
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={handleBackspace}
                    className={`py-3.5 rounded-2xl border flex items-center justify-center transition ${isDark ? 'bg-white/[0.03] border-white/[0.06] text-slate-300 hover:text-blue-400' : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-blue-600'}`}
                  >
                    <Delete className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {authMode === 'PASSWORD' && (
              <form onSubmit={handlePasswordLogin} className="max-w-sm mx-auto space-y-5">
                <div>
                  <h2 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Administrator Password</h2>
                  <p className="text-xs text-slate-400 mt-1">Sign in to {activeCompany?.name}</p>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">FOUNDER ID</label>
                    <input type="text" disabled value="pratham.patel@drilltrack.in" className={`w-full px-4 py-3 rounded-xl border text-xs font-mono-num ${isDark ? 'bg-[#08090C] border-white/10 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'}`} />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">MASTER PASSWORD</label>
                    <div className="relative">
                      <input type={showPass ? 'text' : 'password'} required autoFocus value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Master Password" className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-blue-500 pr-11 ${isDark ? 'bg-[#08090C] border-white/15 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                      <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
                {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
                <button type="submit" className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/25 transition">
                  <span>Access {selectedCorp} Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {authMode === 'CHANGE_PIN' && (
              <form onSubmit={handleUpdatePin} className="max-w-sm mx-auto space-y-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-blue-500">Update Security PIN</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Set a new 4-digit master PIN</p>
                </div>
                <div className="space-y-3">
                  <input type="password" maxLength={4} required placeholder="Current 4-Digit PIN" value={oldPin} onChange={(e) => setOldPin(e.target.value)} className={`w-full px-4 py-3 rounded-xl border text-sm font-mono-num focus:outline-none focus:border-blue-500 ${isDark ? 'bg-[#08090C] border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                  <input type="password" maxLength={4} required placeholder="New 4-Digit PIN" value={newPin} onChange={(e) => setNewPin(e.target.value)} className={`w-full px-4 py-3 rounded-xl border text-sm font-mono-num focus:outline-none focus:border-blue-500 ${isDark ? 'bg-[#08090C] border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                  <input type="password" maxLength={4} required placeholder="Confirm New 4-Digit PIN" value={confirmPin} onChange={(e) => setConfirmPin(e.target.value)} className={`w-full px-4 py-3 rounded-xl border text-sm font-mono-num focus:outline-none focus:border-blue-500 ${isDark ? 'bg-[#08090C] border-white/10 text-white' : 'bg-white border-slate-300 text-slate-900'}`} />
                </div>
                {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
                {successMsg && (
                  <p className="text-xs font-semibold text-emerald-500 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> {successMsg}
                  </p>
                )}
                <button type="submit" className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition">
                  Save New Master PIN
                </button>
              </form>
            )}
          </div>

          <div className={`pt-4 border-t flex items-center justify-between text-[11px] ${isDark ? 'border-white/[0.08] text-slate-400' : 'border-slate-200 text-slate-500'}`}>
            <span className="font-bold text-blue-500">DRILLTRACK ERP</span>
            <span>Ahmedabad, Gujarat • India</span>
          </div>
        </div>
      </div>
    </div>
  );
}
