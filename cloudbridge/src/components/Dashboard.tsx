import React from 'react';
import { UserProfile, MigrationJob, ViewType } from '../types';
import { useI18n } from '../context/I18nContext';
import { 
  Award, 
  ArrowRightLeft, 
  DollarSign, 
  ShieldCheck, 
  TrendingUp, 
  Activity, 
  ArrowRight, 
  CheckCircle2, 
  HardDrive, 
  Sparkles, 
  Building2, 
  Users, 
  CreditCard,
  Wifi
} from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  migrationJobs: MigrationJob[];
  onNavigate: (view: ViewType) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, migrationJobs, onNavigate }) => {
  const activeJob = migrationJobs.find(j => j.status === 'in_progress') || migrationJobs[0];
  const { formatCurrency } = useI18n();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Welcome & Store Overview Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-xs font-bold uppercase tracking-wider">
              {user.companyName}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">• {user.employeeCount}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Cloud Adoption Control Center</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            Welcome back, <strong className="text-slate-800 dark:text-slate-200">{user.name}</strong>. Here is your real-time store cloud readiness status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('copilot')}
            className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs border border-slate-200 dark:border-slate-700 flex items-center space-x-2 transition-all"
          >
            <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>AI Co-Pilot</span>
          </button>

          <button
            onClick={() => onNavigate('migration')}
            className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs flex items-center space-x-2 shadow-sm transition-all active:scale-95"
          >
            <ArrowRightLeft className="w-4 h-4" />
            <span>View Migration Center</span>
          </button>
        </div>
      </div>

      {/* 4 Core Executive Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Maturity Score */}
        <div 
          onClick={() => onNavigate('results')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500 p-5 rounded-2xl cursor-pointer transition-all space-y-3 group shadow-sm hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Cloud Maturity</span>
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-900">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">62</span>
            <span className="text-xs font-bold text-slate-400">/ 100</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-teal-600 dark:text-teal-400 font-bold">Silver Tier</span>
            <span className="text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 flex items-center font-bold">
              View Scan <ArrowRight className="w-3 h-3 ml-1" />
            </span>
          </div>
        </div>

        {/* Metric 2: Migration Progress */}
        <div 
          onClick={() => onNavigate('migration')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500 p-5 rounded-2xl cursor-pointer transition-all space-y-3 group shadow-sm hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Files Transferred</span>
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-900">
              <ArrowRightLeft className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">{activeJob.progressPercent}%</span>
            <span className="text-xs font-bold text-slate-400">({activeJob.transferredBytes})</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-teal-500 h-full rounded-full" style={{ width: `${activeJob.progressPercent}%` }} />
          </div>
        </div>

        {/* Metric 3: Cost Savings */}
        <div 
          onClick={() => onNavigate('cost')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500 p-5 rounded-2xl cursor-pointer transition-all space-y-3 group shadow-sm hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Found Savings</span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{formatCurrency(230)}</span>
            <span className="text-xs font-bold text-slate-400">/ month</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-500 dark:text-slate-400 font-medium">2 Actions Available</span>
            <span className="text-emerald-600 dark:text-emerald-400 group-hover:underline flex items-center font-bold">
              Apply Now <ArrowRight className="w-3 h-3 ml-1" />
            </span>
          </div>
        </div>

        {/* Metric 4: Security & PCI Posture */}
        <div 
          onClick={() => onNavigate('workspace')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500 p-5 rounded-2xl cursor-pointer transition-all space-y-3 group shadow-sm hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Security Shield</span>
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-900">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black text-slate-900 dark:text-white">92</span>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Compliant</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-500 dark:text-slate-400 font-medium">PCI-DSS Active</span>
            <span className="text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 flex items-center font-bold">
              Configure <ArrowRight className="w-3 h-3 ml-1" />
            </span>
          </div>
        </div>

      </div>

      {/* Main Center Grid: Live Job Stream & Store Systems Health */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Col: Active Migration Job & Realtime Console */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
                <ArrowRightLeft className="w-4 h-4 text-teal-600 dark:text-teal-400 mr-2" />
                Active Migration Job Stream
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Valley Fresh Office NAS → CloudBridge Secured Vault</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-xs font-extrabold">
              Syncing Live
            </span>
          </div>

          {/* Job Bar */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex justify-between text-xs text-slate-700 dark:text-slate-200 font-semibold">
              <span>{activeJob.title}</span>
              <span className="text-teal-600 dark:text-teal-400 font-bold">{activeJob.transferredBytes} / {activeJob.totalBytes}</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
              <div className="bg-teal-500 h-full rounded-full" style={{ width: `${activeJob.progressPercent}%` }} />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              <span>{activeJob.completedItems} / {activeJob.itemsCount} items synced</span>
              <span>{activeJob.estimatedCompletion}</span>
            </div>
          </div>

          {/* Dark Console Log Preview */}
          <div className="bg-[#1E293B] rounded-xl p-4 border border-slate-700/80 space-y-2 font-mono text-[11px] text-slate-200">
            <div className="text-slate-400 font-sans font-bold text-[10px] uppercase tracking-wider pb-1.5 border-b border-slate-700 flex items-center justify-between">
              <span>Live Migration Agent Logs</span>
              <span className="text-teal-400">STATUS: RUNNING</span>
            </div>
            {activeJob.logs.map((log, idx) => (
              <div key={idx} className="flex items-start space-x-2">
                <span className="text-slate-500">[{log.timestamp}]</span>
                <span className="text-teal-400 font-bold">INFO:</span>
                <span className="text-slate-200">{log.message}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Store Location Systems Status */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
            <Wifi className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mr-2" />
            Store Infrastructure Health
          </h3>

          <div className="space-y-3 text-xs">
            {/* Store 1 */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">Main Store #1 - Clover POS</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">Isolated Wi-Fi Shield Active</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>

            {/* Store 2 */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">Westside #2 - Toast Register</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">Realtime Cloud Inventory Sync</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>

            {/* Cloud Vault */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">CloudBridge Encrypted Vault</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">240 GB US-East Storage</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>

            {/* Immutable Backups */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">Ransomware WORM Lock</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">Nightly Snapshot at 02:00 AM</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
            </div>
          </div>

          <button
            onClick={() => onNavigate('workspace')}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition-all shadow-xs"
          >
            Manage Security Policies
          </button>
        </div>

      </div>

    </div>
  );
};
