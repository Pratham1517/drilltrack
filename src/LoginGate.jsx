import React, { useState } from 'react';
import {
  Lock, ArrowRight, Sun, Moon, KeyRound, CheckCircle2,
  ArrowLeft, ShieldCheck, Building2, HardHat
} from 'lucide-react';
export const COMPANIES = [
  {
    code: 'NTC',
    shortName: 'NARNARAYAN',
    name: 'NARNARAYAN TUBEWELL COMPANY',
    gst: '24IDMPP4157E1ZA',
    hasGst: true,
    badge: 'GST REGISTERED',
    accentBorder: 'border-[#C59B27] ring-2 ring-[#C59B27]/25',
    tagline: 'Industrial & Commercial Tube Well Infrastructure',
  },
  {
    code: 'STC',
    shortName: 'SAHJANAND',
    name: 'SAHJANAND TUBEWELL COMPANY',
    gst: '',
    hasGst: false,
    badge: 'NON-GST DIVISION',
    accentBorder: 'border-emerald-600 ring-2 ring-emerald-600/25',
    tagline: 'Residential & Commercial Tube Well Engineering',
  },
  {
    code: 'GTC',
    shortName: 'GOPINATH',
    name: 'GOPINATH TUBEWELL COMPANY',
    gst: '',
    hasGst: false,
    badge: 'NON-GST DIVISION',
    accentBorder: 'border-zinc-900 dark:border-zinc-200 ring-2 ring-zinc-500/25',
    tagline: 'Heavy Rig & Field Tube Well Operations',
  },
];
export function BrandLogo({ size = 'md' }) {
  const dim =
    size === 'sm'
      ? 'w-9 h-9 rounded-xl p-1'
      : size === 'lg'
      ? 'w-14 h-14 rounded-2xl p-1.5'
      : 'w-11 h-11 rounded-xl p-1.5';
  return (
    <div data-dt-shell="login" className={`${dim} bg-[#121214] border border-[#C59B27]/60 flex items-center justify-center shrink-0 shadow-lg`}>
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="dtRoyalGold" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5DC8B" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9C7322" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="88" height="88" rx="18" stroke="url(#dtRoyalGold)" strokeWidth="2.5" strokeOpacity="0.45" />
        <path
          d="M18 24H35C46 24 53 31 53 41.5C53 52 46 59 35 59H18V24ZM26.5 31.5V51.5H34.5C40.5 51.5 44.2 47.5 44.2 41.5C44.2 35.5 40.5 31.5 34.5 31.5H26.5Z"
          fill="url(#dtRoyalGold)"
        />
        <path d="M47 24H71V31.5H53L47 24Z" fill="url(#dtRoyalGold)" />
        <rect x="74" y="24" width="9" height="7.5" fill="url(#dtRoyalGold)" />
        <path d="M58.5 31.5H67V39L58.5 43V31.5Z" fill="url(#dtRoyalGold)" />
        <path d="M58.5 46L67 42V48L58.5 52V46Z" fill="url(#dtRoyalGold)" />
        <path d="M58.5 55L67 51V57L58.5 61V55Z" fill="url(#dtRoyalGold)" />
        <path d="M58.5 64L67 60V65L62.8 71L58.5 67V64Z" fill="url(#dtRoyalGold)" />
        <path
          d="M15 70C28 62 42 65 56 71C67 76 77 73 85 66C76 77 64 80 51 74C38 68 26 67 15 70Z"
          fill="url(#dtRoyalGold)"
        />
        <path
          d="M19 76C29 71 40 72 50 76C39 75 28 75 19 76Z"
          fill="url(#dtRoyalGold)"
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
      <div className={`${dim} bg-[#141417] border border-[#C59B27]/60 flex items-center justify-center shrink-0 shadow-sm`}>
        <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
          <path d="M10 29V11L23 29V11" stroke="#E5C158" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 10V30M26.5 14.5H33.5M26.5 25.5H33.5" stroke="#F4F4F5" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  if (code === 'STC') {
    return (
      <div className={`${dim} bg-[#0F1E1A] border border-emerald-500/50 flex items-center justify-center shrink-0 shadow-sm`}>
        <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
          <path
            d="M25.5 13.5C25.5 11.2 23 9.5 20 9.5C17 9.5 14.5 11.2 14.5 13.5C14.5 15.8 17 17.2 20 18C23 18.8 25.5 20.2 25.5 22.8C25.5 25.3 23 27.2 20 27.2C17 27.2 14.5 25.4 14.5 23"
            stroke="#34D399"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M11 31.5C15.5 29.8 24.5 29.8 29 31.5" stroke="#F4F4F5" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  return (
    <div className={`${dim} bg-[#18181B] border border-zinc-500/50 flex items-center justify-center shrink-0 shadow-sm`}>
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <path
          d="M26.5 14.5C24.8 11.8 22.4 10.5 19.5 10.5C14.2 10.5 10.5 14.5 10.5 19.8C10.5 25 14.2 29 19.5 29C24.5 29 27.8 25.5 27.8 20.5H20.2"
          stroke="#F4F4F5"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="28" cy="12" r="2.5" fill="#E5C158" />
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
  staffPin = '2222',
  setSavedPin,
}) {
  const [selectedCorp, setSelectedCorp] = useState('NTC');
  const [roleMode, setRoleMode] = useState('OWNER');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [showReset, setShowReset] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');
  const activeCompanyObj = COMPANIES.find((c) => c.code === selectedCorp) || COMPANIES[0];
  const handleUnlock = (e) => {
    e.preventDefault();
    if (roleMode === 'OWNER') {
      if (pin === savedPin) {
        setError('');
        onLoginSuccess(selectedCorp, 'OWNER');
      } else {
        setError('Invalid Owner PIN. Restricted to Pratham Patel.');
        setPin('');
      }
    } else {
      if (pin === staffPin || pin === savedPin) {
        setError('');
        onLoginSuccess(selectedCorp, 'SUPERVISOR');
      } else {
        setError('Invalid Site Supervisor PIN (Default: 2222).');
        setPin('');
      }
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
    ? 'bg-[#131418]/95 border-zinc-800 shadow-2xl'
    : 'bg-white border-stone-300/90 shadow-lg';
  const inputSurface = isDark
    ? 'bg-[#09090B] border-zinc-800 text-white focus:border-[#C59B27]'
    : 'bg-[#F5F2EC] border-stone-300 text-zinc-900 focus:border-zinc-900';
  return (
    <div className={`min-h-screen flex flex-col justify-between p-4 sm:p-8 transition-colors duration-200 ${pageSurface}`}>
      <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
        {onBackToClientPortal ? (
          <button
            onClick={onBackToClientPortal}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition ${glassCard}`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Website</span>
          </button>
        ) : (
          <div />
        )}
        <button
          onClick={toggleTheme}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition ${glassCard}`}
        >
          {isDark ? <Sun className="w-4 h-4 text-[#E5C158]" /> : <Moon className="w-4 h-4 text-zinc-800" />}
          <span>{isDark ? 'Daylight Stone' : 'Obsidian Dark'}</span>
        </button>
      </div>
      <div className="max-w-5xl w-full mx-auto my-auto py-8 space-y-8">
        <div className="text-center space-y-3">
          <div className={`inline-flex items-center space-x-3 px-4 py-2 rounded-xl border ${glassCard}`}>
            <BrandLogo size="sm" />
            <span className="font-display font-extrabold text-sm tracking-widest">
              DRILLTRACK
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Choose Division Workspace
          </h1>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Select your operating company &amp; role below to open dedicated ERP or Site Supervisor console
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
                className={`text-left p-6 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between space-y-5 relative overflow-hidden ${glassCard} ${
                  active
                    ? `${c.accentBorder} -translate-y-1`
                    : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <CompanyLogo code={c.code} size="lg" />
                  <span className={`font-mono-num text-xs font-extrabold px-3 py-1 rounded-lg ${isDark ? 'bg-zinc-800 text-[#E5C158]' : 'bg-[#F5F2EC] text-zinc-900'}`}>
                    {c.code}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="font-mono-num text-[11px] font-extrabold text-[#B88E28]">{c.code}</p>
                  <h2 className="font-display font-extrabold text-base leading-snug">
                    {c.name}
                  </h2>
                  <p className={`text-xs pt-0.5 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{c.tagline}</p>
                </div>
                <div className="pt-2 border-t border-zinc-500/20 flex items-center justify-between text-[11px] font-mono-num">
                  <span className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>{c.hasGst ? `GST: ${c.gst}` : c.badge}</span>
                  {active && (
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" /> Selected
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
        <div className={`max-w-md mx-auto rounded-2xl border p-6 sm:p-7 space-y-5 ${glassCard}`}>
          {/* ROLE SELECTOR: OWNER VS SITE SUPERVISOR */}
          <div className={`grid grid-cols-2 gap-1.5 p-1.5 rounded-xl border ${inputSurface}`}>
            <button
              type="button"
              onClick={() => {
                setRoleMode('OWNER');
                setError('');
              }}
              className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                roleMode === 'OWNER'
                  ? 'bg-[#121214] text-[#F5DC8B] border border-[#C59B27]/50 shadow-sm'
                  : 'text-zinc-400'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Owner Full ERP</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRoleMode('SUPERVISOR');
                setError('');
              }}
              className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                roleMode === 'SUPERVISOR'
                  ? 'bg-[#121214] text-[#F5DC8B] border border-[#C59B27]/50 shadow-sm'
                  : 'text-zinc-400'
              }`}
            >
              <HardHat className="w-3.5 h-3.5" />
              <span>Site Supervisor</span>
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-[#B88E28]" />
              <span className="text-xs font-bold">
                Division: <strong className="text-[#B88E28]">{activeCompanyObj.shortName}</strong>
              </span>
            </div>
            <span className="text-[10px] font-mono-num text-zinc-400">
              {roleMode === 'OWNER' ? 'Full Access' : 'Stock & Challan Only'}
            </span>
          </div>
          {!showReset ? (
            <form onSubmit={handleUnlock} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    {roleMode === 'OWNER' ? '4-Digit Owner Master PIN' : '4-Digit Supervisor PIN (2222)'}
                  </label>
                  {roleMode === 'OWNER' && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowReset(true);
                        setError('');
                      }}
                      className="text-[11px] font-semibold text-[#B88E28] hover:underline flex items-center gap-1"
                    >
                      <KeyRound className="w-3 h-3" /> Change PIN
                    </button>
                  )}
                </div>
                <input
                  type="password"
                  maxLength={4}
                  required
                  autoFocus
                  placeholder="****"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className={`w-full border rounded-xl px-4 py-3.5 text-center text-2xl tracking-[0.65em] font-mono-num focus:outline-none ${inputSurface}`}
                />
              </div>
              {error && <p className="text-xs font-semibold text-rose-500 text-center">{error}</p>}
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-extrabold text-sm flex items-center justify-center space-x-2 transition shadow-md bg-[#121214] hover:bg-zinc-800 text-[#F5DC8B] border border-[#C59B27]/50"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {roleMode === 'OWNER'
                    ? `Launch ${activeCompanyObj.shortName} ERP`
                    : `Open ${activeCompanyObj.shortName} Site Console`}
                </span>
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
                  className="flex-1 py-2.5 rounded-xl bg-[#121214] text-[#F5DC8B] text-xs font-bold"
                >
                  Save PIN
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      <p className="text-center text-[11px] text-zinc-500">
        DRILLTRACK • Sole Authority: Pratham Patel
      </p>
    </div>
  );
}
