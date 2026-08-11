import React, { useState } from 'react';
import { WorkspacePolicy, ViewType } from '../types';
import { sampleWorkspacePolicies } from '../data/sampleData';
import { 
  ShieldCheck, 
  Lock, 
  KeyRound, 
  Shield, 
  HardDrive, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles,
  Server,
  Users
} from 'lucide-react';

interface SecureWorkspaceProps {
  onNavigate: (view: ViewType) => void;
}

export const SecureWorkspace: React.FC<SecureWorkspaceProps> = () => {
  const [policies, setPolicies] = useState<WorkspacePolicy[]>(sampleWorkspacePolicies);
  const [provisioningStatus, setProvisioningStatus] = useState<'active' | 'provisioning'>('active');

  const handleTogglePolicy = (id: string) => {
    setPolicies(prev => prev.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Header (Professional Polish Dark Navy Header Card) */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md text-white">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>Pre-Secured Multi-Cloud Workspace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">CloudBridge Secure Workspace</h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            One-click provisioned cloud environment hardened with built-in ransomware protection and PCI-DSS payment shields.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Security Posture</span>
            <span className="text-xl font-black text-emerald-400">92 / 100</span>
          </div>
        </div>
      </div>

      {/* Cloud Provisioning Banner (White Card) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-teal-50 text-teal-600 border border-teal-200">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase block">Environment Status</span>
            <span className="text-base font-extrabold text-slate-900 flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2" />
              US-East Multi-Cloud Vault Active
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-teal-50 text-teal-600 border border-teal-200">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase block">Storage Encryption</span>
            <span className="text-base font-extrabold text-slate-900">AES-256 + Ransomware WORM</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-teal-50 text-teal-600 border border-teal-200">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase block">PCI Compliance Shield</span>
            <span className="text-base font-extrabold text-emerald-600">Retail Light Standard</span>
          </div>
        </div>
      </div>

      {/* Security Policies List */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Automated Security Policies</h3>
            <p className="text-xs text-slate-500 font-medium">Enforce enterprise-grade security controls without complex code.</p>
          </div>
          <span className="text-xs text-teal-700 font-bold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">5 Policies Enforced</span>
        </div>

        <div className="space-y-4">
          {policies.map((policy) => (
            <div 
              key={policy.id} 
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-sm text-slate-900">{policy.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                    policy.severity === 'Critical' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                    'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}>
                    {policy.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium">{policy.description}</p>
                <span className="text-[11px] text-slate-400 block">Last Enforced: {policy.lastEnforced}</span>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={() => handleTogglePolicy(policy.id)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${
                  policy.enabled ? 'bg-teal-500' : 'bg-slate-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform shadow-xs ${
                  policy.enabled ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
