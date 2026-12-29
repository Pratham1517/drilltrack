import React, { useState } from 'react';
import { SkoteRadioGroup, SkoteToggle } from './SkoteUI';

export default function SkoteProfileView({ activeCompany = 'NTC', onCompanyChange }) {
  const [roleTitle, setRoleTitle] = useState('Managing Partner & ERP Lead');
  const [city, setCity] = useState('Ghatlodiya / Nirnay Nagar, Ahmedabad, Gujarat');
  const [autoSmsAlert, setAutoSmsAlert] = useState(true);
  const [gstMode, setGstMode] = useState('GST-18');
  const [savedNotice, setSavedNotice] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotice('Profile & company preferences updated.');
    setTimeout(() => setSavedNotice(''), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-4 space-y-5">
        <div className="skote-card overflow-hidden">
          <div className="h-20 bg-[#556ee6]/15 px-5 pt-4">
            <div className="text-sm font-bold text-[#556ee6]">Executive Profile</div>
            <div className="text-[11px] text-[#556ee6]/80">Borewell &amp; Tubewell Operations</div>
          </div>
          <div className="px-5 pb-5 -mt-7">
            <div className="w-14 h-14 rounded-full bg-[#2a3042] text-white font-bold flex items-center justify-center text-base border-4 border-white shadow">
              PP
            </div>
            <h3 className="text-base font-bold text-slate-800 mt-2.5">Pratham Jitendrakumar Patel</h3>
            <p className="text-xs text-slate-500">{roleTitle}</p>
            <p className="text-xs text-slate-400 mt-1">{city}</p>

            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Primary Entity</span>
                <span className="font-semibold text-slate-700">Narnarayan Tubewell Co.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">GSTIN</span>
                <span className="font-semibold text-slate-700 num-tabular">24IDMPP4157E1ZA</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Settlement Bank</span>
                <span className="font-semibold text-slate-700 num-tabular">HDFC ••••6101</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-8">
        <form onSubmit={handleSave} className="skote-card p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Account &amp; Billing Preferences</h3>
              <p className="text-xs text-slate-500">Configure active contracting unit, tax profile &amp; alerts</p>
            </div>
            {savedNotice ? (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold badge-soft-success">{savedNotice}</span>
            ) : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Role / Designation</label>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-slate-50 focus:bg-white focus:outline-none focus:border-[#556ee6]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Operating Hub</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-slate-50 focus:bg-white focus:outline-none focus:border-[#556ee6]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Active Division</label>
            <SkoteRadioGroup
              name="profileDivision"
              value={activeCompany}
              onChange={(val) => onCompanyChange && onCompanyChange(val)}
              options={[
                { value: 'NTC', label: 'Narnarayan Tubewell Company' },
                { value: 'STC', label: 'Sahjanand Tubewell Company' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Default Tax Profile</label>
            <SkoteRadioGroup
              name="gstMode"
              value={gstMode}
              onChange={setGstMode}
              options={[
                { value: 'GST-18', label: 'GST 18% Works Contract' },
                { value: 'GST-12', label: 'GST 12% Pipe & Supply' },
                { value: 'NON-GST', label: 'Non-GST Estimate' },
              ]}
            />
          </div>

          <div className="pt-2 border-t border-slate-100">
            <SkoteToggle
              checked={autoSmsAlert}
              onChange={setAutoSmsAlert}
              label="Payment & Rig Dispatch Alerts"
              description="Notify on HDFC settlement credits, pending recovery, and rig movement"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[#556ee6] hover:bg-[#485ec4] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Save Profile Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
