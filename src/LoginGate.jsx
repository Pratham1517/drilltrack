import React from 'react';
import SkoteLoginCard from './SkoteLoginCard';
export const COMPANIES = [
  {
    code: 'NTC',
    name: 'Narnarayan Tubewell Company',
    shortName: 'Narnarayan',
    badge: 'GST ? NTC',
    gstin: '24IDMPP4157E1ZA',
    hasGst: true,
    city: 'Ahmedabad',
    bank: 'HDFC Bank',
  },
  {
    code: 'STC',
    name: 'Sahjanand Tubewell Company',
    shortName: 'Sahjanand',
    badge: 'Odhav ? STC',
    gstin: '',
    hasGst: false,
    city: 'Odhav, Ahmedabad',
    bank: 'HDFC Bank',
  },
];
export function BrandLogo() {
  return <span className="font-black tracking-wide text-sm">DRILLTRACK</span>;
}
export function CompanyLogo({ code = 'NTC' }) {
  return <span className="font-bold text-xs">{code}</span>;
}
export default function LoginGate(props) {
  const defaultDivision =
    props.defaultDivision ||
    props.activeCompany ||
    props.companyCode ||
    'NTC';
  const handleAuth = (payload) => {
    if (typeof props.onAuthenticated === 'function') props.onAuthenticated(payload);
    if (typeof props.onLogin === 'function') props.onLogin(payload);
    if (typeof props.onSuccess === 'function') props.onSuccess(payload);
    if (typeof props.onUnlock === 'function') props.onUnlock(payload);
  };
  return <SkoteLoginCard defaultDivision={defaultDivision} onAuthenticated={handleAuth} />;
}
