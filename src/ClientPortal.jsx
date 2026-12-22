import React from 'react';
import { Lock, Sun, Moon, PhoneCall, Send, ArrowUpRight, Layers, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './LoginGate';
export default function ClientPortal({
  isDark,
  toggleTheme,
  onOpenAdminLogin,
  maintenanceMode = false,
  onNewLeadSubmit,
}) {
  const [page, setPage] = React.useState('home');
  const [name, setName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [site, setSite] = React.useState('');
  const [sent, setSent] = React.useState(false);
  const shell = isDark ? 'bg-[#09090B] text-zinc-100' : 'bg-[#F5F2EC] text-zinc-900';
  const card = isDark ? 'bg-[#14151A] border border-zinc-800' : 'bg-white border border-stone-300';
  const btn = 'bg-[#121214] text-[#F5DC8B] border border-[#C59B27]/50 font-bold';
  const submitLead = (e) => {
    e.preventDefault();
    onNewLeadSubmit?.({
      id: Date.now(),
      corp: 'NTC',
      clientName: name,
      clientPhone: phone,
      clientSite: site,
      projectType: 'Site Survey',
      pipeType: '8" Casing',
      notes: 'Submitted from ClientPortal',
      status: 'NEW',
      date: new Date().toISOString().slice(0, 10),
    });
    setSent(true);
  };
  return (
    <div data-dt-shell="client" className={`min-h-screen flex flex-col justify-between ${shell}`}>
      <header className={`border-b px-6 h-16 flex items-center justify-between ${card}`}>
        <div className="flex items-center gap-3">
          <BrandLogo size="sm" />
          <span className="font-display font-extrabold text-lg">DRILLTRACK</span>
        </div>
        <div className="flex items-center gap-2">
          {['home', 'quote'].map((tab) => (
            <button key={tab} type="button" onClick={() => setPage(tab)} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${page === tab ? btn : 'text-zinc-500'}`}>
              {tab.toUpperCase()}
            </button>
          ))}
          <button type="button" onClick={toggleTheme} className={`p-2 rounded-lg ${card}`}>
            {isDark ? <Sun className="w-4 h-4 text-[#F5DC8B]" /> : <Moon className="w-4 h-4" />}
          </button>
          <button type="button" onClick={onOpenAdminLogin} className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 ${btn}`}>
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
        </div>
      </header>
      <main className="max-w-5xl w-full mx-auto p-6 space-y-6">
        {maintenanceMode ? (
          <div className={`rounded-2xl p-8 text-center space-y-3 ${card}`}>
            <h1 className="text-xl font-extrabold">DRILLTRACK Update in Progress</h1>
            <a href="tel:+918141618229" className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs ${btn}`}>
              <PhoneCall className="w-4 h-4" /> +91 81416 18229
            </a>
          </div>
        ) : page === 'home' ? (
          <section className={`rounded-2xl p-8 space-y-4 ${card}`}>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#B88E28] flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Ahmedabad &amp; GIDC Borewell Desk
            </span>
            <h1 className="text-3xl font-extrabold">Tubewell Drilling &amp; Casing Portal</h1>
            <p className="text-xs text-zinc-500">NTC, STC, and GTC client inquiry desk with unified DRILLTRACK styling.</p>
            <button type="button" onClick={() => setPage('quote')} className={`px-5 py-3 rounded-xl text-xs inline-flex items-center gap-2 ${btn}`}>
              Request Quote <ArrowUpRight className="w-4 h-4" />
            </button>
          </section>
        ) : (
          <form onSubmit={submitLead} className={`rounded-2xl p-8 space-y-4 text-xs ${card}`}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">Request Site Survey</h2>
              <span className="text-emerald-600 font-bold flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Free Inspection</span>
            </div>
            {sent && <p className="text-emerald-600 font-bold">Inquiry saved to ERP.</p>}
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Client / Company Name" className={`w-full p-3 rounded-xl ${card}`} />
            <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile Number" className={`w-full p-3 rounded-xl ${card}`} />
            <input required value={site} onChange={(e) => setSite(e.target.value)} placeholder="Site Location / GIDC" className={`w-full p-3 rounded-xl ${card}`} />
            <button type="submit" className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 ${btn}`}>
              <Send className="w-4 h-4" /> Submit Inquiry
            </button>
          </form>
        )}
      </main>
      <footer className={`border-t px-6 py-3 text-xs flex justify-between ${card}`}>
        <span>DRILLTRACK • Ahmedabad</span>
        <span>Authority: Pratham Patel</span>
      </footer>
    </div>
  );
}
