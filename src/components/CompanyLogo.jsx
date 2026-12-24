import React, { useState } from 'react';
const LOGO_MAP = {
  NTC: '/logos/ntc-logo.png',
  STC: '/logos/stc-logo.png',
  GTC: '/logos/gtc-logo.png',
};
export function CompanyLogo({ code = 'NTC', alt = 'Company Logo', className = 'w-9 h-9 rounded-xl object-contain' }) {
  const [failed, setFailed] = useState(false);
  const key = String(code || 'NTC').toUpperCase();
  const src = LOGO_MAP[key] || LOGO_MAP.NTC;
  if (failed) {
    return (
      <div className={`${className} flex items-center justify-center font-extrabold text-xs bg-amber-500/15 text-amber-400 border border-amber-500/30`}>
        {key}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}