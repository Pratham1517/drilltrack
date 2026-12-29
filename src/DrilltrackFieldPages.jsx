import React, { useEffect, useState } from 'react';
const FIELD_LOG_KEY = 'drilltrack_borewell_field_logs_v1';
const DEFAULT_LOGS = [
  { id: 'ntc-1', corp: 'NTC', site: 'Odhav GIDC', depthFt: 1010, casing: '8" MS / UPVC', compressor: '1200/300 CFM', tankers: 65, status: 'Completed' },
  { id: 'stc-1', corp: 'STC', site: 'Sanand Industrial', depthFt: 810, casing: '8" MS Slotted', compressor: 'Air Lift', tankers: 24, status: 'Active' },
  { id: 'gtc-1', corp: 'GTC', site: 'Kalol Highway', depthFt: 920, casing: 'Cement Fiber', compressor: 'High-CFM Flush', tankers: 30, status: 'Logged' },
];
export function DrilltrackFieldPages({ ui, corp = 'NTC', currentComp }) {
  const [tab, setTab] = useState('LOGS');
  const [logs, setLogs] = useState(() => {
    try {
      const raw = localStorage.getItem(FIELD_LOG_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_LOGS;
    } catch {
      return DEFAULT_LOGS;
    }
  });
  const [site, setSite] = useState('');
  const [depthFt, setDepthFt] = useState('');
  const [casing, setCasing] = useState('8" MS / UPVC');
  const [tankers, setTankers] = useState('');
  useEffect(() => {
    try {
      localStorage.setItem(FIELD_LOG_KEY, JSON.stringify(logs));
    } catch {
      // ignore storage errors
    }
  }, [logs]);
  const corpLogs = logs.filter((l) => l.corp === corp);
  const addLog = (e) => {
    e.preventDefault();
    if (!site.trim()) return;
    setLogs((prev) => [
      {
        id: `${corp.toLowerCase()}-${Date.now()}`,
        corp,
        site: site.trim(),
        depthFt: Number(depthFt || 0),
        casing,
        compressor: '1200/300 CFM',
        tankers: Number(tankers || 0),
        status: 'Logged',
      },
      ...prev,
    ]);
    setSite('');
    setDepthFt('');
    setTankers('');
  };
  return (
    <section className={`dt-field-shell dt-field-card p-5 space-y-4 ${ui.cardBg}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="dt-field-badge">BOREWELL &amp; TUBEWELL FIELD PAGES</span>
          <h3 className="font-display font-bold text-base mt-1.5">
            {currentComp?.name || 'Narnarayan Tubewell Company'} — Field Operations
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { id: 'LOGS', label: 'Drilling Logs' },
            { id: 'CASING', label: 'Casing & Strata' },
            { id: 'TANKER', label: 'Tanker & Flushing' },
            { id: 'PRINT', label: 'Bill / Quote Sheet' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-xl font-bold ${
                tab === t.id ? 'bg-[#121214] text-[#F5DC8B]' : `${ui.innerBoxBg} text-zinc-500`
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {tab === 'LOGS' && (
        <div className="space-y-3">
          <form onSubmit={addLog} className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
            <input
              value={site}
              onChange={(e) => setSite(e.target.value)}
              placeholder="Site / GIDC / Village"
              className={`sm:col-span-2 p-2.5 rounded-xl border border-zinc-500/20 ${ui.innerBoxBg}`}
            />
            <input
              type="number"
              value={depthFt}
              onChange={(e) => setDepthFt(e.target.value)}
              placeholder="Depth (FT)"
              className={`p-2.5 rounded-xl border border-zinc-500/20 ${ui.innerBoxBg}`}
            />
            <input
              type="number"
              value={tankers}
              onChange={(e) => setTankers(e.target.value)}
              placeholder="Tankers"
              className={`p-2.5 rounded-xl border border-zinc-500/20 ${ui.innerBoxBg}`}
            />
            <button type="submit" className="p-2.5 rounded-xl bg-amber-500 text-zinc-950 font-extrabold">
              + Add Log
            </button>
          </form>
          <div className="overflow-x-auto">
            <table className="dt-field-table w-full text-xs text-left">
              <thead>
                <tr><th>Site</th><th>Depth</th><th>Casing</th><th>Tankers</th><th>Status</th></tr>
              </thead>
              <tbody>
                {(corpLogs.length ? corpLogs : logs).map((row) => (
                  <tr key={row.id}>
                    <td className="font-semibold">{row.site}</td>
                    <td>{Number(row.depthFt || 0).toLocaleString('en-IN')} FT</td>
                    <td>{row.casing}</td>
                    <td>{row.tankers}</td>
                    <td className="text-emerald-600 font-semibold">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {tab === 'CASING' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {[
            { title: 'Rotary & DTH Drilling', desc: 'Hard rock & alluvial strata drilling with electrical logging.' },
            { title: 'MS / UPVC / Cement Fiber', desc: 'Slotted & plain casing pipe lowering with gravel packing.' },
            { title: 'Submersible & Yield Test', desc: 'Pump lowering, discharge check & handover sign-off.' },
          ].map((c) => (
            <div key={c.title} className={`p-4 rounded-xl border border-zinc-500/15 ${ui.innerBoxBg}`}>
              <p className="font-bold">{c.title}</p>
              <p className="text-zinc-500 mt-1">{c.desc}</p>
            </div>
          ))}
        </div>
      )}
      {tab === 'TANKER' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className={`p-4 rounded-xl ${ui.innerBoxBg}`}>
            <p className="text-zinc-500">Compressor Rating</p>
            <p className="text-base font-extrabold mt-1">1200 / 300 CFM</p>
          </div>
          <div className={`p-4 rounded-xl ${ui.innerBoxBg}`}>
            <p className="text-zinc-500">Active Division Logs</p>
            <p className="text-base font-extrabold mt-1">{corpLogs.length} Sites</p>
          </div>
          <div className={`p-4 rounded-xl ${ui.innerBoxBg}`}>
            <p className="text-zinc-500">Total Tankers ({corp})</p>
            <p className="text-base font-extrabold mt-1">
              {corpLogs.reduce((s, r) => s + Number(r.tankers || 0), 0)} Nos.
            </p>
          </div>
        </div>
      )}
      {tab === 'PRINT' && (
        <div className={`p-4 rounded-xl border border-zinc-500/15 flex flex-wrap items-center justify-between gap-3 text-xs ${ui.innerBoxBg}`}>
          <div>
            <p className="font-bold">Labor &amp; Quotation Print Format ({corp})</p>
            <p className="text-zinc-500 mt-0.5">
              8&quot; MS / Borewell labor wording, casing schedule, tanker count &amp; authority declaration.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-[#121214] text-[#F5DC8B] font-bold"
          >
            Print Sheet
          </button>
        </div>
      )}
    </section>
  );
}