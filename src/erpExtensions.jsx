import { ClientPortalPanel } from "./ClientPortal";
import React, { useEffect, useState } from 'react';
const STORAGE_KEY = 'drilltrack_erp_ext_v1';
const CLOUD_DOC_PATH = 'drilltrack_erp_extensions/shared_v1';
const DEFAULT_PIN = '1503';
function readExtStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw
      ? JSON.parse(raw)
      : { followUps: {}, auditLogs: [], vendorSettlements: {}, supervisorPin: DEFAULT_PIN };
  } catch {
    return { followUps: {}, auditLogs: [], vendorSettlements: {}, supervisorPin: DEFAULT_PIN };
  }
}
function writeExtStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}
async function tryGetFirestore() {
  try {
    const mod = await import('./firebase');
    const db = mod?.db || mod?.firestore || null;
    if (!db) return null;
    const fs = await import('firebase/firestore');
    return { db, fs };
  } catch {
    return null;
  }
}
export function DivisionSwitcherPopover({ corp, companies = [], onSelectCorp, isDark = true }) {
  const [open, setOpen] = useState(false);
  const active = companies.find((c) => c.code === corp) || { code: corp, name: corp };
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-bold transition ${
          isDark
            ? 'bg-[#181A20] border-zinc-700 text-zinc-100 hover:border-amber-400/60'
            : 'bg-[#F5F2EC] border-stone-300 text-zinc-900 hover:border-amber-600/60'
        }`}
      >
        <span className="truncate">Switch Company</span>
        <span className="font-mono-num text-[11px] px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-400 shrink-0">
          {active.code} {open ? '▴' : '▾'}
        </span>
      </button>
      {open && (
        <div
          className={`mt-2 rounded-xl border p-1.5 space-y-1 shadow-xl z-30 ${
            isDark ? 'bg-[#121318] border-zinc-700' : 'bg-white border-stone-300'
          }`}
        >
          {companies.map((c) => {
            const isCurrent = c.code === corp;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  onSelectCorp(c.code);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center justify-between ${
                  isCurrent
                    ? 'bg-amber-500/20 text-amber-300 font-bold'
                    : isDark
                      ? 'hover:bg-zinc-800/80 text-zinc-200'
                      : 'hover:bg-stone-100 text-zinc-800'
                }`}
              >
                <span className="truncate">{c.name}</span>
                <span className="font-mono-num text-[10px] opacity-80 ml-2">{c.code}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
export function PaymentVoucherLogPanel({ payments = [], corp = 'NTC', roleMode = 'OWNER', isDark = true }) {
  const [modeFilter, setModeFilter] = useState('ALL');
  const [query, setQuery] = useState('');
  const rows = (payments || []).filter((p) => {
    if (corp && p.corp && p.corp !== corp) return false;
    const mode = String(p.mode || 'CASH').toUpperCase();
    if (modeFilter !== 'ALL' && mode !== modeFilter) return false;
    if (!query.trim()) return true;
    const hay = `${p.party || ''} ${p.ref || ''} ${p.utr || ''} ${p.chequeNo || ''} ${p.note || ''}`.toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });
  const total = rows.reduce((s, r) => s + Number(r.amount || 0), 0);
  return (
    <div className={`rounded-2xl border p-4 space-y-3 ${isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold">Payment Voucher Log ({corp})</h3>
          <p className="text-[11px] opacity-70">
            Role: <strong className="font-mono-num">{roleMode}</strong> • Filtered Total:{' '}
            <strong className="font-mono-num">₹{total.toLocaleString('en-IN')}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['ALL', 'RTGS', 'NEFT', 'CHEQUE', 'CASH'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(m)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-bold border ${
                modeFilter === m
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'border-zinc-700/60 opacity-75 hover:opacity-100'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search party, UTR, cheque no., voucher ref..."
        className={`w-full px-3 py-2 rounded-xl border text-xs outline-none ${
          isDark ? 'bg-[#0C0D11] border-zinc-800 text-zinc-100' : 'bg-[#F8F6F2] border-stone-300 text-zinc-900'
        }`}
      />
      <div className="overflow-x-auto max-h-64">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-zinc-700/40 text-left opacity-70">
              <th className="py-1.5 pr-2">Date</th>
              <th className="py-1.5 pr-2">Party</th>
              <th className="py-1.5 pr-2">Mode</th>
              <th className="py-1.5 pr-2">UTR / Cheque</th>
              <th className="py-1.5 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-4 text-center opacity-60">
                  No matching payment vouchers.
                </td>
              </tr>
            ) : (
              rows.map((r, i) => (
                <tr key={r.id || i} className="border-b border-zinc-800/30">
                  <td className="py-1.5 pr-2 font-mono-num whitespace-nowrap">{r.date || '-'}</td>
                  <td className="py-1.5 pr-2 font-medium">{r.party || r.partyName || '-'}</td>
                  <td className="py-1.5 pr-2 font-mono-num">{String(r.mode || 'CASH').toUpperCase()}</td>
                  <td className="py-1.5 pr-2 font-mono-num">{r.utr || r.chequeNo || r.ref || '-'}</td>
                  <td className="py-1.5 text-right font-mono-num font-bold">
                    ₹{Number(r.amount || 0).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export function ClientFollowUpPanel({ corp = 'NTC', roleMode = 'OWNER', isDark = true, externalStore, onPersistStore, syncState = 'LOCAL' }) {
  const [localStore, setLocalStore] = useState(() => readExtStore());
  const store = externalStore || localStore;
  const [party, setParty] = useState('');
  const [advancePct, setAdvancePct] = useState('30');
  const [siteTerms, setSiteTerms] = useState('Mud-pit & water tanker by client');
  const [nextDate, setNextDate] = useState('');
  const [note, setNote] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  async function saveStore(nextStore) {
    setLocalStore(nextStore);
    writeExtStore(nextStore);
    if (onPersistStore) await onPersistStore(nextStore);
  }
  const list = store.followUps?.[corp] || [];
  const isOwner = String(roleMode || 'OWNER').toUpperCase() === 'OWNER';
  const expectedPin = String(store.supervisorPin || DEFAULT_PIN);
  async function addEntry(e) {
    e.preventDefault();
    if (!isOwner && pinInput.trim() !== expectedPin) {
      setStatusMsg('Invalid 4-digit supervisor PIN.');
      return;
    }
    if (!party.trim()) return;
    const at = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const entry = {
      id: `${Date.now()}`,
      party: party.trim(),
      advancePct: Number(advancePct || 0),
      siteTerms: siteTerms.trim(),
      nextDate,
      note: note.trim(),
      by: roleMode,
      at,
    };
    const nextStore = {
      ...store,
      followUps: {
        ...(store.followUps || {}),
        [corp]: [entry, ...list],
      },
      auditLogs: [
        { id: `${Date.now()}_a`, corp, action: 'FOLLOWUP_ADD', party: entry.party, by: roleMode, at },
        ...(store.auditLogs || []).slice(0, 99),
      ],
    };
    await saveStore(nextStore);
    setParty('');
    setNote('');
    setPinInput('');
    setStatusMsg('Saved & synced.');
  }
  return (
    <div className={`rounded-2xl border p-4 space-y-3 ${isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'}`}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-extrabold">Client Follow-up & Site Notes ({corp})</h3>
        <span className="text-[10px] font-mono-num px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400">
          {syncState} • {list.length} notes
        </span>
      </div>
      <form onSubmit={addEntry} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <input
          value={party}
          onChange={(e) => setParty(e.target.value)}
          placeholder="Party / Site (e.g. Odhav Estate)"
          className={`px-3 py-2 rounded-xl border outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            max="100"
            value={advancePct}
            onChange={(e) => setAdvancePct(e.target.value)}
            placeholder="Advance %"
            className={`px-3 py-2 rounded-xl border outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
          />
          <input
            type="date"
            value={nextDate}
            onChange={(e) => setNextDate(e.target.value)}
            className={`px-3 py-2 rounded-xl border outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
          />
        </div>
        <input
          value={siteTerms}
          onChange={(e) => setSiteTerms(e.target.value)}
          placeholder="Mud-pit / tanker / rig terms"
          className={`px-3 py-2 rounded-xl border outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
        />
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Revision / follow-up note"
          className={`px-3 py-2 rounded-xl border outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
        />
        {!isOwner && (
          <input
            type="password"
            maxLength={4}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="4-digit supervisor PIN"
            className={`px-3 py-2 rounded-xl border outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
          />
        )}
        <button
          type="submit"
          className="sm:col-span-2 py-2 px-4 rounded-xl bg-amber-500 text-zinc-950 font-extrabold hover:bg-amber-400 transition"
        >
          Save & Sync Site Note
        </button>
      </form>
      {statusMsg && <p className="text-[11px] text-emerald-400 font-mono-num">{statusMsg}</p>}
      <div className="space-y-2 max-h-56 overflow-y-auto">
        {list.map((item) => (
          <div
            key={item.id}
            className={`p-2.5 rounded-xl border text-xs ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}
          >
            <div className="flex items-center justify-between font-bold">
              <span>{item.party}</span>
              <span className="font-mono-num text-[10px] opacity-70">
                Adv {item.advancePct}% {item.nextDate ? `• Due ${item.nextDate}` : ''}
              </span>
            </div>
            <p className="opacity-80 mt-0.5">{item.siteTerms}</p>
            {item.note && <p className="opacity-70 mt-0.5">{item.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
export function VendorLedgerPanel({ corp = 'NTC', roleMode = 'OWNER', isDark = true, store, onPersistStore }) {
  const [vendor, setVendor] = useState('Maheshwari Pipe Co.');
  const [mode, setMode] = useState('RTGS');
  const [refNo, setRefNo] = useState('');
  const [amount, setAmount] = useState('');
  const [msg, setMsg] = useState('');
  const entries = store?.vendorSettlements?.[corp] || [];
  const totalSettled = entries.reduce((s, r) => s + Number(r.amount || 0), 0);
  async function addSettlement(e) {
    e.preventDefault();
    const amt = Number(amount || 0);
    if (!vendor.trim() || amt <= 0) return;
    const at = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const row = {
      id: `${Date.now()}`,
      vendor: vendor.trim(),
      mode,
      refNo: refNo.trim() || '-',
      amount: amt,
      by: roleMode,
      at,
    };
    const nextStore = {
      ...store,
      vendorSettlements: {
        ...(store.vendorSettlements || {}),
        [corp]: [row, ...entries],
      },
      auditLogs: [
        { id: `${Date.now()}_v`, corp, action: 'VENDOR_SETTLEMENT', party: row.vendor, by: roleMode, at },
        ...(store.auditLogs || []).slice(0, 99),
      ],
    };
    writeExtStore(nextStore);
    if (onPersistStore) await onPersistStore(nextStore);
    setRefNo('');
    setAmount('');
    setMsg('Vendor settlement logged.');
  }
  return (
    <div className={`rounded-2xl border p-4 space-y-3 ${isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'}`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold">Vendor Ledger & Partial Settlements ({corp})</h3>
          <p className="text-[11px] opacity-70">
            Settled Total: <strong className="font-mono-num">₹{totalSettled.toLocaleString('en-IN')}</strong>
          </p>
        </div>
      </div>
      <form onSubmit={addSettlement} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
        <input
          value={vendor}
          onChange={(e) => setVendor(e.target.value)}
          placeholder="Supplier name"
          className={`px-3 py-2 rounded-xl border outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
        />
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className={`px-3 py-2 rounded-xl border font-mono-num outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
        >
          <option value="RTGS">RTGS</option>
          <option value="NEFT">NEFT</option>
          <option value="CHEQUE">CHEQUE</option>
          <option value="CASH">CASH</option>
        </select>
        <input
          value={refNo}
          onChange={(e) => setRefNo(e.target.value)}
          placeholder="UTR / Cheque no."
          className={`px-3 py-2 rounded-xl border font-mono-num outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
        />
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount ₹"
          className={`px-3 py-2 rounded-xl border font-mono-num outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
        />
        <button
          type="submit"
          className="sm:col-span-4 py-2 px-4 rounded-xl bg-amber-500 text-zinc-950 font-extrabold hover:bg-amber-400 transition"
        >
          Record Partial Settlement
        </button>
      </form>
      {msg && <p className="text-[11px] text-emerald-400 font-mono-num">{msg}</p>}
      <div className="overflow-x-auto max-h-56">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-zinc-700/40 text-left opacity-70">
              <th className="py-1.5 pr-2">Time</th>
              <th className="py-1.5 pr-2">Vendor</th>
              <th className="py-1.5 pr-2">Mode</th>
              <th className="py-1.5 pr-2">Ref</th>
              <th className="py-1.5 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {entries.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-4 text-center opacity-60">
                  No vendor settlements logged yet.
                </td>
              </tr>
            ) : (
              entries.map((r) => (
                <tr key={r.id} className="border-b border-zinc-800/30">
                  <td className="py-1.5 pr-2 font-mono-num">{r.at}</td>
                  <td className="py-1.5 pr-2 font-medium">{r.vendor}</td>
                  <td className="py-1.5 pr-2 font-mono-num">{r.mode}</td>
                  <td className="py-1.5 pr-2 font-mono-num">{r.refNo}</td>
                  <td className="py-1.5 text-right font-mono-num font-bold">
                    ₹{Number(r.amount || 0).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export function ErpWorkspaceTabs({ payments = [], corp = 'NTC', roleMode = 'OWNER', isDark = true }) {
  const [tab, setTab] = useState('VOUCHERS');
  const [store, setStore] = useState(() => readExtStore());
  const [syncState, setSyncState] = useState('LOCAL');
  const [newPin, setNewPin] = useState('');
  const [pinMsg, setPinMsg] = useState('');
  useEffect(() => {
    let active = true;
    (async () => {
      const ctx = await tryGetFirestore();
      if (!ctx || !active) return;
      try {
        const ref = ctx.fs.doc(ctx.db, CLOUD_DOC_PATH);
        const snap = await ctx.fs.getDoc(ref);
        if (snap.exists() && active) {
          const remote = snap.data();
          const local = readExtStore();
          const merged = {
            followUps: { ...(remote.followUps || {}), ...(local.followUps || {}) },
            vendorSettlements: { ...(remote.vendorSettlements || {}), ...(local.vendorSettlements || {}) },
            auditLogs: [...(local.auditLogs || []), ...(remote.auditLogs || [])].slice(0, 100),
            supervisorPin: local.supervisorPin || remote.supervisorPin || DEFAULT_PIN,
          };
          setStore(merged);
          writeExtStore(merged);
          setSyncState('CLOUD SYNCED');
        } else if (active) {
          setSyncState('CLOUD READY');
        }
      } catch {
        if (active) setSyncState('LOCAL ONLY');
      }
    })();
    return () => {
      active = false;
    };
  }, []);
  async function persistStore(nextStore) {
    setStore(nextStore);
    writeExtStore(nextStore);
    const ctx = await tryGetFirestore();
    if (!ctx) return;
    try {
      const ref = ctx.fs.doc(ctx.db, CLOUD_DOC_PATH);
      await ctx.fs.setDoc(ref, { ...nextStore, updatedAt: new Date().toISOString() }, { merge: true });
      setSyncState('CLOUD SYNCED');
    } catch {
      setSyncState('LOCAL ONLY');
    }
  }
  async function savePin(e) {
    e.preventDefault();
    const cleaned = newPin.trim();
    if (!/^\d{4}$/.test(cleaned)) {
      setPinMsg('Enter a 4-digit numeric PIN.');
      return;
    }
    const at = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const nextStore = {
      ...store,
      supervisorPin: cleaned,
      auditLogs: [
        { id: `${Date.now()}_p`, corp, action: 'PIN_UPDATED', party: 'SUPERVISOR_PIN', by: roleMode, at },
        ...(store.auditLogs || []).slice(0, 99),
      ],
    };
    await persistStore(nextStore);
    setNewPin('');
    setPinMsg('Supervisor PIN updated.');
  }
  const tabs = [
    { id: 'VOUCHERS', label: 'Voucher Log' },
    { id: 'FOLLOWUPS', label: 'Site Notes' },
    { id: 'VENDORS', label: 'Vendor Ledger' },
    { id: 'AUDIT', label: 'PIN & Audit' },
    { id: 'CLIENT', label: 'Client View' },
    { id: 'BACKUP', label: 'Backup & Export' },
  ];
  const logs = (store.auditLogs || []).filter((a) => !a.corp || a.corp === corp);
  return (
    <section className="px-4 sm:px-6 py-4 space-y-3 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                tab === t.id
                  ? 'bg-amber-500 text-zinc-950 border-amber-500'
                  : isDark
                    ? 'bg-[#14151A] text-zinc-300 border-zinc-800 hover:border-zinc-700'
                    : 'bg-white text-zinc-800 border-stone-300 hover:border-stone-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="text-[10px] font-mono-num opacity-70">{corp} ERP • {syncState}</span>
      </div>
      {tab === 'VOUCHERS' && (
        <PaymentVoucherLogPanel payments={payments} corp={corp} roleMode={roleMode} isDark={isDark} />
      )}
      {tab === 'FOLLOWUPS' && (
        <ClientFollowUpPanel
          corp={corp}
          roleMode={roleMode}
          isDark={isDark}
          externalStore={store}
          onPersistStore={persistStore}
          syncState={syncState}
        />
      )}
      {tab === 'VENDORS' && (
        <VendorLedgerPanel
          corp={corp}
          roleMode={roleMode}
          isDark={isDark}
          store={store}
          onPersistStore={persistStore}
        />
      )}
      {tab === 'AUDIT' && (
        <div className={`rounded-2xl border p-4 space-y-3 ${isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold">Supervisor PIN Lock & Audit Trail ({corp})</h3>
            <span className="text-[11px] font-mono-num opacity-70">{logs.length} events</span>
          </div>
          <form onSubmit={savePin} className="flex flex-wrap gap-2 text-xs">
            <input
              type="password"
              maxLength={4}
              value={newPin}
              onChange={(e) => setNewPin(e.target.value)}
              placeholder="Set 4-digit PIN"
              className={`px-3 py-2 rounded-xl border font-mono-num outline-none ${isDark ? 'bg-[#0C0D11] border-zinc-800' : 'bg-[#F8F6F2] border-stone-300'}`}
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-extrabold hover:bg-amber-400 transition"
            >
              Update PIN
            </button>
          </form>
          {pinMsg && <p className="text-[11px] text-emerald-400 font-mono-num">{pinMsg}</p>}
          <div className="max-h-52 overflow-y-auto space-y-1.5 text-xs">
            {logs.length === 0 ? (
              <p className="opacity-60">No audit entries yet.</p>
            ) : (
              logs.map((l) => (
                <div
                  key={l.id}
                  className={`px-3 py-2 rounded-xl border flex items-center justify-between ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}
                >
                  <span className="font-mono-num font-bold">{l.action} • {l.party}</span>
                  <span className="font-mono-num text-[10px] opacity-70">{l.by} • {l.at}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
      {tab === 'CLIENT' && (
        <ClientPortalPanel corp={corp} payments={payments} isDark={isDark} />
      )}
      {tab === 'BACKUP' && (
        <div className={`rounded-2xl border p-4 space-y-3 ${isDark ? 'bg-[#14151A] border-zinc-800' : 'bg-white border-stone-300'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold">ERP Backup &amp; CA Export ({corp})</h3>
              <p className="text-[11px] opacity-70">
                Download local + synced notes, vendor settlements, and audit trail without touching live state.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const payload = {
                    corp,
                    exportedAt: new Date().toISOString(),
                    followUps: store.followUps?.[corp] || [],
                    vendorSettlements: store.vendorSettlements?.[corp] || [],
                    auditLogs: (store.auditLogs || []).filter((a) => !a.corp || a.corp === corp),
                  };
                  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `drilltrack_${corp}_backup.json`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-amber-500 text-zinc-950 hover:bg-amber-400 transition"
              >
                Download JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  const rows = [
                    ['Type', 'PartyOrVendor', 'ModeOrTerms', 'RefOrDate', 'Amount', 'By', 'At'],
                    ...(store.vendorSettlements?.[corp] || []).map((r) => [
                      'VENDOR_SETTLEMENT', r.vendor, r.mode, r.refNo, r.amount, r.by, r.at,
                    ]),
                    ...(store.followUps?.[corp] || []).map((f) => [
                      'SITE_NOTE', f.party, f.siteTerms, f.nextDate || '', f.advancePct, f.by, f.at,
                    ]),
                  ];
                  const csv = rows
                    .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
                    .join('\n');
                  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `drilltrack_${corp}_ledger.csv`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  isDark ? 'bg-[#0C0D11] border-zinc-700 hover:border-amber-400/60' : 'bg-[#F8F6F2] border-stone-300'
                }`}
              >
                Download CSV
              </button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs font-mono-num">
            <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
              <span className="opacity-65 block text-[10px]">SITE NOTES</span>
              <strong className="text-sm">{(store.followUps?.[corp] || []).length}</strong>
            </div>
            <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
              <span className="opacity-65 block text-[10px]">VENDOR ROWS</span>
              <strong className="text-sm">{(store.vendorSettlements?.[corp] || []).length}</strong>
            </div>
            <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#0C0D11] border-zinc-800/80' : 'bg-[#FAF8F5] border-stone-200'}`}>
              <span className="opacity-65 block text-[10px]">AUDIT LOGS</span>
              <strong className="text-sm">{(store.auditLogs || []).filter((a) => !a.corp || a.corp === corp).length}</strong>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
export function AiAssistantFab({ corp = 'NTC', isDark = true }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5 z-50 print:hidden flex flex-col items-end gap-2">
      {open && (
        <div
          className={`w-72 rounded-2xl border shadow-2xl p-3.5 text-xs space-y-2.5 ${
            isDark
              ? 'bg-[#14151A] border-zinc-700 text-zinc-100'
              : 'bg-white border-stone-300 text-zinc-900'
          }`}
        >
          <div className="flex items-center justify-between border-b border-zinc-700/30 pb-2">
            <div>
              <p className="font-extrabold text-sm">AI Assistant</p>
              <p className="text-[10px] opacity-70">{corp} • Field & Billing Helper</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-2 py-0.5 rounded-lg border border-zinc-700/50 text-[11px] hover:border-amber-400"
            >
              ×
            </button>
          </div>
          <div className="space-y-1.5 text-[11px] opacity-85">
            <p>• Quick check: Active company ({corp}) receipts & pending dues.</p>
            <p>• Client handover: Open <strong>Client View</strong> tab for PDF / WhatsApp.</p>
            <p>• Backup: Use <strong>Backup & Export</strong> tab for JSON / CSV.</p>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-amber-500 text-zinc-950 font-extrabold text-xs shadow-lg hover:bg-amber-400 transition"
        aria-label="Open AI Assistant"
      >
        <span className="inline-block w-2 h-2 rounded-full bg-zinc-950" />
        <span>AI Assistant</span>
      </button>
    </div>
  );
}
