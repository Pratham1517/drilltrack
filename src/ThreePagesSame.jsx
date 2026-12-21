import React from 'react';
import './dt-same-3.css';
import { COMPANIES as RAW_COMPANIES } from './LoginGate';
const COMPANIES = Array.isArray(RAW_COMPANIES) ? RAW_COMPANIES : Object.values(RAW_COMPANIES || {});
import { formatINR } from './formatMoney';
function BaseLayout({ title, activeTab, onTab, children }) {
  return (
    <div className="dt-same-page">
      <div className="dt-same-wrap">
        <header className="dt-same-bar">
          <strong>DRILLTRACK ? {title}</strong>
          <div style={{ display: 'flex', gap: 8 }}>
            {['login', 'client', 'user'].map((tab) => (
              <button
                key={tab}
                type="button"
                className="dt-same-btn"
                style={{ opacity: activeTab === tab ? 1 : 0.65 }}
                onClick={() => onTab?.(tab)}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
        </header>
        <div className="dt-same-grid">{children}</div>
      </div>
    </div>
  );
}
export function SameLoginView({ onTab, onAuth }) {
  return (
    <BaseLayout title="LOGIN" activeTab="login" onTab={onTab}>
      <section className="dt-same-card" style={{ gridColumn: 'span 12' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {COMPANIES.map((c) => (
            <button
              key={c.code}
              type="button"
              className="dt-same-card"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onAuth?.(c.code)}
            >
              <div style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>{c.code}</div>
              <div style={{ fontSize: 15, fontWeight: 800, marginTop: 4 }}>{c.name}</div>
            </button>
          ))}
        </div>
      </section>
    </BaseLayout>
  );
}
export function SameClientView({ onTab, stats }) {
  return (
    <BaseLayout title="CLIENT PORTAL" activeTab="client" onTab={onTab}>
      <section className="dt-same-card" style={{ gridColumn: 'span 12' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
          <div className="dt-same-card"><div>Quoted</div><strong className="dt-same-num">{formatINR(stats?.quoted || 0)}</strong></div>
          <div className="dt-same-card"><div>Paid</div><strong className="dt-same-num">{formatINR(stats?.paid || 0)}</strong></div>
          <div className="dt-same-card"><div>Due</div><strong className="dt-same-num">{formatINR(stats?.due || 0)}</strong></div>
        </div>
      </section>
    </BaseLayout>
  );
}
export function SameUserView({ onTab, stats }) {
  return (
    <BaseLayout title="USER ERP" activeTab="user" onTab={onTab}>
      <section className="dt-same-card" style={{ gridColumn: 'span 12' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
          <div className="dt-same-card"><div>Turnover</div><strong className="dt-same-num">{formatINR(stats?.turnover || 0)}</strong></div>
          <div className="dt-same-card"><div>Expense</div><strong className="dt-same-num">{formatINR(stats?.expense || 0)}</strong></div>
          <div className="dt-same-card"><div>Surplus</div><strong className="dt-same-num">{formatINR(stats?.surplus || 0)}</strong></div>
        </div>
      </section>
    </BaseLayout>
  );
}
