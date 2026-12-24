import React, { useState } from 'react';
const LOGO_MAP = {
  NTC: '/logos/ntc-logo.png',
  STC: '/logos/stc-logo.png',
  GTC: '/logos/gtc-logo.png',
};
export function CompanyLogo({ code = 'NTC', alt = 'Company Logo', className = 'w-9 h-9 rounded-xl object-contain' }) {
  const [idx, setIdx] = useState(0);
  const key = String(code || 'NTC').toUpperCase();
  const candidates = [
    LOGO_MAP[key] || LOGO_MAP.NTC,
    `/logos/${key.toLowerCase()}-logo.png`,
    `/logos/${key.toLowerCase()}.png`,
  ];
  if (idx >= candidates.length) {
    return (
      <div className={`${className} flex items-center justify-center font-extrabold text-xs bg-zinc-900 text-amber-300 border border-amber-400/50`}>
        {key}
      </div>
    );
  }
  return (
    <img
      src={candidates[idx]}
      alt={alt}
      className={className}
      onError={() => setIdx((v) => v + 1)}
    />
  );
}