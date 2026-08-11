import React, { useState } from 'react';
import { PartnerClient, ViewType } from '../types';
import { samplePartnerClients } from '../data/sampleData';
import { 
  Users2, 
  Building2, 
  DollarSign, 
  Palette, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Sliders
} from 'lucide-react';

interface PartnerPortalProps {
  onNavigate: (view: ViewType) => void;
}

export const PartnerPortal: React.FC<PartnerPortalProps> = ({ onNavigate }) => {
  const [clients, setClients] = useState<PartnerClient[]>(samplePartnerClients);
  const [mspBrandName, setMspBrandName] = useState('Apex Managed Cloud Services');
  const [accentColor, setAccentColor] = useState('#0d9488');
  const [saveBrandSuccess, setSaveBrandSuccess] = useState(false);

  const totalMonthlyRevenue = clients.reduce((sum, c) => sum + c.monthlyRevenue, 0);
  const totalCommission = Math.round(totalMonthlyRevenue * 0.25); // 25% MSP Revenue Share

  const handleSaveBrand = () => {
    setSaveBrandSuccess(true);
    setTimeout(() => setSaveBrandSuccess(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Header (Professional Polish Dark Navy Header Card) */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md text-white">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <Users2 className="w-4 h-4 text-teal-400" />
            <span>White-Label MSP & Consultant Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">{mspBrandName} Portal</h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Manage multi-tenant SMB cloud accounts, custom brand themes, and recurring commission payouts.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 text-right">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase block tracking-wider">Monthly MSP Revenue Share</span>
          <span className="text-2xl font-black text-emerald-400">${totalCommission} / mo</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: White-Label Branding Customizer */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <Palette className="w-4 h-4 text-teal-600 mr-2" />
            Custom Brand Setup
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-bold mb-1">MSP Brand Name</label>
              <input
                type="text"
                value={mspBrandName}
                onChange={(e) => setMspBrandName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-medium outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Primary Brand Accent Color</label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-10 h-10 rounded-lg border border-slate-300 bg-transparent cursor-pointer"
                />
                <span className="font-mono text-slate-800 font-bold">{accentColor}</span>
              </div>
            </div>

            {saveBrandSuccess ? (
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold text-center">
                Brand settings updated successfully!
              </div>
            ) : (
              <button
                onClick={handleSaveBrand}
                className="w-full py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs shadow-xs transition-all"
              >
                Save White-Label Branding
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Managed Client Accounts Table */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center">
                <Building2 className="w-4 h-4 text-teal-600 mr-2" />
                Managed Client Accounts ({clients.length})
              </h3>
            </div>
            <span className="text-xs text-emerald-700 font-extrabold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">25% Commission Active</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
                <tr>
                  <th className="p-3">Client Company</th>
                  <th className="p-3">Industry</th>
                  <th className="p-3">Maturity</th>
                  <th className="p-3">Migration Status</th>
                  <th className="p-3">Plan Fee</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {clients.map((client) => (
                  <tr key={client.id}>
                    <td className="p-3 font-bold text-slate-900">
                      <div>{client.companyName}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{client.contactName}</div>
                    </td>
                    <td className="p-3 text-slate-500">{client.industry}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-teal-100 text-teal-800 border border-teal-300">
                        {client.maturityScore} / 100
                      </span>
                    </td>
                    <td className="p-3 text-slate-700 font-medium">{client.migrationStatus}</td>
                    <td className="p-3 font-extrabold text-emerald-700">${client.monthlyRevenue}/mo</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => onNavigate('dashboard')}
                        className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-teal-800 font-bold text-[10px] transition-all"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
