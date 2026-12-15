import React, { useState } from 'react';
import {
  Lock, ArrowRight, Sun, Moon, KeyRound, CheckCircle2,
  ArrowLeft, ShieldCheck, Building2, Sparkles
} from 'lucide-react';

export const COMPANIES = [
  {
    code: 'NTC',
    shortName: 'NARNARAYAN',
    name: 'NARNARAYAN TUBEWELL COMPANY',
    gst: '24AAKFN4848P1ZD',
    hasGst: true,
    badge: 'GST REGISTERED',
    accentBorder: 'border-amber-500/60 shadow-amber-500/10',
    accentPill: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    tagline: 'Industrial & Commercial Tube Well Infrastructure',
  },
  {
    code: 'STC',
    shortName: 'SAHJANAND',
    name: 'SAHJANAND TUBEWELL COMPANY',
    gst: '',
    hasGst: false,
    badge: 'NON-GST DIVISION',
    accentBorder: 'border-emerald-500/60 shadow-emerald-500/10',
    accentPill: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    tagline: 'Residential & Commercial Tube Well Engineering',
  },
  {
    code: 'GTC',
    shortName: 'GOPINATH',
    name: 'GOPINATH TUBEWELL COMPANY',
    gst: '',
    hasGst: false,
    badge: 'NON-GST DIVISION',
    accentBorder: 'border-sky-500/60 shadow-sky-500/10',
    accentPill: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    tagline: 'Heavy Rig & Field Tube Well Operations',
  },
];

export function BrandLogo({ size = 'md' }) {
  const dim =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg p-1'
      : size === 'lg'
      ? 'w-12 h-12 rounded-2xl p-1.5'
      : 'w-10 h-10 rounded-xl p-1.5';

  return (
    <div className={`${dim} bg-[#141414] border border-amber-500/40 flex items-center justify-center shrink-0 shadow-md`}>
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="dtGold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3D37A" />
            <stop offset="100%" stopColor="#B88E34" />
          </linearGradient>
        </defs>
        <path
          d="M16 24H34C45.5 24 53 31.5 53 42.5C53 53.5 45.5 61 34 61H16V24ZM25 32V53H33.5C40 53 44 48.8 44 42.5C44 36.2 40 32 33.5 32H25Z"
          fill="url(#dtGold)"
        />
        <path d="M47 24H72V32H53L47 24Z" fill="url(#dtGold)" />
        <rect x="75" y="24" width="10" height="8" fill="url(#dtGold)" />
        <path d="M59 32H68V40L59 44V32Z" fill="url(#dtGold)" />
        <path d="M59 47L68 43V49L59 53V47Z" fill="url(#dtGold)" />
        <path d="M59 56L68 52V58L59 62V56Z" fill="url(#dtGold)" />
        <path d="M59 65L68 61V66L63.5 72L59 68V65Z" fill="url(#dtGold)" />
        <path
          d="M14 71C28 63 42 66 56 72C68 77 78 74 86 67C77 78 65 81 52 75C39 69 26 68 14 71Z"
          fill="url(#dtGold)"
        />
        <path
          d="M18 77C29 72 40 73 50 77C39 76 28 76 18 77Z"
          fill="url(#dtGold)"
        />
      </svg>
    </div>
  );
}

export function CompanyLogo({ code = 'NTC', size = 'md' }) {
  const dim =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
      ? 'w-12 h-12 rounded-2xl'
      : 'w-10 h-10 rounded-xl';

  if (code === 'NTC') {
    return (
      <div className={`${dim} bg-zinc-900 border border-amber-500/40 flex items-center justify-center shrink-0 shadow-sm`}>
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6">
          <path d="M9 26V10L21 26V10" stroke="#FBBF24" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 9V27M24 13H30M24 23H30" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (code === 'STC') {
    return (
      <div className={`${dim} bg-slate-900 border border-emerald-500/40 flex items-center justify-center shrink-0 shadow-sm`}>
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6">
          <path
            d="M23 12.5C23 10.5 20.8 9 18 9C15.2 9 13 10.5 13 12.5C13 14.5 15.2 15.8 18 16.5C20.8 17.2 23 18.5 23 20.8C23 23 20.8 24.8 18 24.8C15.2 24.8 13 23.2 13 21"
            stroke="#34D399"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M10 28.5C14 27 22 27 26 28.5" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`${dim} bg-stone-900 border border-sky-500/40 flex items-center justify-center shrink-0 shadow-sm`}>
      <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6">
        <path
          d="M24 13.5C22.5 11.2 20.4 10 17.8 10C13.2 10 10 13.5 10 18C10 22.5 13.2 26 17.8 26C22.2 26 25 23 25 18.5H18.5"
          stroke="#38BDF8"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="25" cy="11" r="2" fill="#A8A29E" />
      </svg>
    </div>
  );
}

export default function LoginGate({
  onLoginSuccess,
  onBackToClientPortal,
  isDark,
  toggleTheme,
  savedPin,
  setSavedPin,
}) {
  const [selectedCorp, setSelectedCorp] = useState('NTC');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [showReset, setShowReset] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');

  const activeCompanyObj = COMPANIES.find((c) => c.code === selectedCorp) || COMPANIES[0];

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pin === savedPin) {
      setError('');
      onLoginSuccess(selectedCorp);
    } else {
      setError('Invalid Master PIN. Access restricted to Pratham Patel.');
      setPin('');
    }
  };

  const handleChangePin = (e) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(newPin)) {
      setError('PIN must be exactly 4 digits.');
      return;
    }
    if (newPin !== confirmPin) {
      setError('Both PIN entries do not match.');
      return;
    }
    setSavedPin(newPin);
    setNewPin('');
    setConfirmPin('');
    setError('');
    setResetSuccess('Master PIN updated & synced to Cloud.');
    setTimeout(() => {
      setShowReset(false);
      setResetSuccess('');
    }, 1200);
  };

  const pageSurface = isDark ? 'dt-poster-dark text-zinc-100' : 'dt-poster-light text-zinc-900';
  const glassCard = isDark
    ? 'bg-[#10141D]/90 border-white/10 shadow-2xl backdrop-blur-2xl'
    : 'bg-white/90 border-slate-200 shadow-xl backdrop-blur-2xl';
  const inputSurface = isDark
    ? 'bg-[#080B10] border-white/10 text-white'
    : 'bg-slate-50 border-slate-200 text-slate-900';

  return (
    <div className={`min-h-screen flex flex-col justify-between p-4 sm:p-8 transition-colors duration-200 ${pageSurface}`}>
      {/* TOP BAR */}
      <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
        {onBackToClientPortal ? (
          <button
            onClick={onBackToClientPortal}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl border text-xs font-bold transition hover:-translate-x-0.5 ${glassCard}`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Website</span>
          </button>
        ) : (
          <div />
        )}

        <button
          onClick={toggleTheme}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl border text-xs font-bold transition ${glassCard}`}
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
          <span>{isDark ? 'Daylight Mode' : 'Dark Mode'}</span>
        </button>
      </div>

      {/* CENTER COMMAND GATE */}
      <div className="max-w-5xl w-full mx-auto my-auto py-8 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-2xl border border-amber-500/30 bg-amber-500/10">
            <BrandLogo size="sm" />
            <span className="font-display font-extrabold text-sm tracking-wider text-amber-500">
              DRILLTRACK COMMAND GATEWAY
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Choose Division Workspace
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            દરેક કંપનીનું અલગ ડેશબોર્ડ, બિલિંગ, ખાતાવહી અને બેંક QR — નીચેથી તમારી કંપની પસંદ કરો
          </p>
        </div>

        {/* 3 SPOTLIGHT DIVISION CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {COMPANIES.map((c, index) => {
            const active = selectedCorp === c.code;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => setSelectedCorp(c.code)}
                className={`text-left p-6 rounded-3xl border-2 transition-all duration-200 flex flex-col justify-between space-y-5 relative overflow-hidden ${glassCard} ${
                  active
                    ? `${c.accentBorder} -translate-y-1 shadow-2xl`
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <CompanyLogo code={c.code} size="lg" />
                  <span className="font-mono-num text-xs font-extrabold px-3 py-1 rounded-xl bg-zinc-500/15">
                    0{index + 1} • {c.code}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-display font-extrabold text-base sm:text-lg leading-snug">
                    {c.name}
                  </h2>
                  <p className="text-xs text-zinc-400">{c.tagline}</p>
                </div>

                <div className="pt-2 border-t border-zinc-500/15 flex items-center justify-between text-[11px] font-mono-num">
                  <span className="text-zinc-400">{c.hasGst ? c.gst : c.badge}</span>
                  {active && (
                    <span className="flex items-center gap-1 text-emerald-500 font-bold">
                      <CheckCircle2 className="w-4 h-4" /> Selected
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* FLOATING MASTER PIN VAULT */}
        <div className={`max-w-md mx-auto rounded-3xl border p-6 sm:p-7 space-y-5 ${glassCard}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <Building2 className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold">
                Entering: <strong className="text-amber-500">{activeCompanyObj.shortName}</strong>
              </span>
            </div>
            <span className="text-[10px] font-mono-num font-bold text-zinc-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Pratham Patel
            </span>
          </div>

          {!showReset ? (
            <form onSubmit={handleUnlock} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    4-Digit Master PIN
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowReset(true);
                      setError('');
                    }}
                    className="text-[11px] font-semibold text-zinc-400 hover:underline flex items-center gap-1"
                  >
                    <KeyRound className="w-3 h-3" /> Change PIN
                  </button>
                </div>
                <input
                  type="password"
                  maxLength={4}
                  required
                  autoFocus
                  placeholder="••••"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className={`w-full border rounded-2xl px-4 py-3.5 text-center text-2xl tracking-[0.65em] font-mono-num focus:outline-none ${inputSurface}`}
                />
              </div>

              {error && <p className="text-xs font-semibold text-rose-500 text-center">{error}</p>}

              <button
                type="submit"
                className={`w-full py-4 rounded-2xl font-extrabold text-sm flex items-center justify-center space-x-2 transition shadow-lg ${
                  isDark ? 'bg-white text-zinc-950 hover:bg-zinc-200' : 'bg-zinc-900 text-white hover:bg-zinc-800'
                }`}
              >
                <Lock className="w-4 h-4" />
                <span>Launch {activeCompanyObj.shortName} Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleChangePin} className="space-y-3 pt-2 border-t border-zinc-500/20">
              <p className="text-xs font-bold">Set New 4-Digit Master PIN</p>
              <input
                type="password"
                maxLength={4}
                required
                placeholder="New 4-Digit PIN"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                className={`w-full border rounded-xl px-3.5 py-2.5 text-center font-mono-num tracking-[0.5em] ${inputSurface}`}
              />
              <input
                type="password"
                maxLength={4}
                required
                placeholder="Confirm New PIN"
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value)}
                className={`w-full border rounded-xl px-3.5 py-2.5 text-center font-mono-num tracking-[0.5em] ${inputSurface}`}
              />
              {error && <p className="text-xs text-rose-500 text-center">{error}</p>}
              {resetSuccess && (
                <p className="text-xs text-emerald-500 font-semibold flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {resetSuccess}
                </p>
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowReset(false)}
                  className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold ${inputSurface}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-bold"
                >
                  Save PIN
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <p className="text-center text-[11px] text-zinc-500 flex items-center justify-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        <span>DRILLTRACK Enterprise Suite • Sole Authority: Pratham Patel</span>
      </p>
    </div>
  );
}
