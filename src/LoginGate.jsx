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
    gst: '24IDMPP4151E1ZA',
    hasGst: true,
    badge: 'GST REGISTERED',
    accentBorder: 'border-blue-500/70 shadow-blue-500/15',
    tagline: 'Industrial & Commercial Tube Well Infrastructure',
  },
  {
    code: 'STC',
    shortName: 'SAHJANAND',
    name: 'SAHJANAND TUBEWELL COMPANY',
    gst: '',
    hasGst: false,
    badge: 'NON-GST DIVISION',
    accentBorder: 'border-emerald-500/70 shadow-emerald-500/15',
    tagline: 'Residential & Commercial Tube Well Engineering',
  },
  {
    code: 'GTC',
    shortName: 'GOPINATH',
    name: 'GOPINATH TUBEWELL COMPANY',
    gst: '',
    hasGst: false,
    badge: 'NON-GST DIVISION',
    accentBorder: 'border-sky-500/70 shadow-sky-500/15',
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
    <div className={`${dim} bg-[#141414] border border-blue-500/45 flex items-center justify-center shrink-0 shadow-md`}>
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
        <path
          d="M16 24H34C45.5 24 53 31.5 53 42.5C53 53.5 45.5 61 34 61H16V24ZM25 32V53H33.5C40 53 44 48.8 44 42.5C44 36.2 40 32 33.5 32H25Z"
          fill="#E5C158"
        />
        <path d="M47 24H72V32H53L47 24Z" fill="#E5C158" />
        <rect x="75" y="24" width="10" height="8" fill="#E5C158" />
        <path d="M59 32H68V40L59 44V32Z" fill="#E5C158" />
        <path d="M59 47L68 43V49L59 53V47Z" fill="#E5C158" />
        <path d="M59 56L68 52V58L59 62V56Z" fill="#E5C158" />
        <path d="M59 65L68 61V66L63.5 72L59 68V65Z" fill="#E5C158" />
        <path
          d="M14 71C28 63 42 66 56 72C68 77 78 74 86 67C77 78 65 81 52 75C39 69 26 68 14 71Z"
          fill="#E5C158"
        />
        <path
          d="M18 77C29 72 40 73 50 77C39 76 28 76 18 77Z"
          fill="#E5C158"
        />
      </svg>
    </div>
  );
}

export function CompanyLogo({ code = 'NTC', size = 'md' }) {
  const dim =
    size === 'sm'
      ? 'w-9 h-9 rounded-xl'
      : size === 'lg'
      ? 'w-12 h-12 rounded-2xl'
      : 'w-10 h-10 rounded-xl';

  if (code === 'NTC') {
    return (
      <div className={`${dim} bg-[#141824] border-2 border-blue-500/60 flex items-center justify-center shrink-0 shadow-md`}>
        <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
          <path d="M10 29V11L23 29V11" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 10V30M26.5 14.5H33.5M26.5 25.5H33.5" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (code === 'STC') {
    return (
      <div className={`${dim} bg-[#0F1F1C] border-2 border-emerald-500/60 flex items-center justify-center shrink-0 shadow-md`}>
        <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
          <path
            d="M25.5 13.5C25.5 11.2 23 9.5 20 9.5C17 9.5 14.5 11.2 14.5 13.5C14.5 15.8 17 17.2 20 18C23 18.8 25.5 20.2 25.5 22.8C25.5 25.3 23 27.2 20 27.2C17 27.2 14.5 25.4 14.5 23"
            stroke="#34D399"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M11 31.5C15.5 29.8 24.5 29.8 29 31.5" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`${dim} bg-[#101C26] border-2 border-sky-500/60 flex items-center justify-center shrink-0 shadow-md`}>
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <path
          d="M26.5 14.5C24.8 11.8 22.4 10.5 19.5 10.5C14.2 10.5 10.5 14.5 10.5 19.8C10.5 25 14.2 29 19.5 29C24.5 29 27.8 25.5 27.8 20.5H20.2"
          stroke="#38BDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="28" cy="12" r="2.5" fill="#F8FAFC" />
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
          {isDark ? <Sun className="w-4 h-4 text-blue-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
          <span>{isDark ? 'Daylight Mode' : 'Dark Mode'}</span>
        </button>
      </div>

      <div className="max-w-5xl w-full mx-auto my-auto py-8 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-2xl border border-blue-500/30 bg-blue-500/10">
            <BrandLogo size="sm" />
            <span className="font-display font-extrabold text-sm tracking-wider text-blue-500">
              DRILLTRACK
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Choose Division Workspace
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            àª¦àª°à«‡àª• àª•àª‚àªªàª¨à«€àª¨à«àª‚ àª…àª²àª— àª¡à«‡àª¶àª¬à«‹àª°à«àª¡, àª¬àª¿àª²àª¿àª‚àª—, àª–àª¾àª¤àª¾àªµàª¹à«€ àª…àª¨à«‡ àª¬à«‡àª‚àª• QR â€” àª¨à«€àªšà«‡àª¥à«€ àª¤àª®àª¾àª°à«€ àª•àª‚àªªàª¨à«€ àªªàª¸àª‚àª¦ àª•àª°à«‹
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {COMPANIES.map((c) => {
            const active = selectedCorp === c.code;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => setSelectedCorp(c.code)}
                className={`text-left p-6 rounded-3xl border-2 transition-all duration-200 flex flex-col justify-between space-y-5 relative overflow-hidden ${glassCard} ${
                  active
                    ? `${c.accentBorder} -translate-y-1 shadow-2xl`
                    : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <CompanyLogo code={c.code} size="lg" />
                  <span className="font-mono-num text-xs font-extrabold px-3 py-1 rounded-xl bg-zinc-500/15">
                    {c.code}
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="font-mono-num text-[11px] font-extrabold text-blue-500">{c.code}</p>
                  <h2 className="font-display font-extrabold text-base leading-snug">
                    {c.name}
                  </h2>
                  <p className="text-xs text-zinc-400 pt-0.5">{c.tagline}</p>
                </div>

                <div className="pt-2 border-t border-zinc-500/15 flex items-center justify-between text-[11px] font-mono-num">
                  <span className="text-zinc-400">{c.hasGst ? `GST: ${c.gst}` : c.badge}</span>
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

        <div className={`max-w-md mx-auto rounded-3xl border p-6 sm:p-7 space-y-5 ${glassCard}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <Building2 className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-bold">
                Entering: <strong className="text-blue-500">{activeCompanyObj.name}</strong>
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
                  placeholder="â€¢â€¢â€¢â€¢"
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
        <Sparkles className="w-3.5 h-3.5 text-blue-500" />
        <span>DRILLTRACK â€¢ Sole Authority: Pratham Patel</span>
      </p>
    </div>
  );
}

