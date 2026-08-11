import React, { useState } from 'react';
import { MigrationJob, ViewType } from '../types';
import { sampleMigrationJobs } from '../data/sampleData';
import { 
  ArrowRightLeft, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  FileText, 
  Mail, 
  HardDrive, 
  Store, 
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Plus
} from 'lucide-react';

interface MigrationCenterProps {
  onNavigate: (view: ViewType) => void;
}

export const MigrationCenter: React.FC<MigrationCenterProps> = () => {
  const [jobs, setJobs] = useState<MigrationJob[]>(sampleMigrationJobs);
  const [activeJobId, setActiveJobId] = useState<string>('mig_01');
  const [rollbackModalOpen, setRollbackModalOpen] = useState(false);
  const [rollbackDone, setRollbackDone] = useState(false);
  const [newWizardOpen, setNewWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [newJobType, setNewJobType] = useState<'files' | 'email' | 'backup' | 'pos_inventory'>('files');

  const selectedJob = jobs.find(j => j.id === activeJobId) || jobs[0];

  const handleTogglePause = (jobId: string) => {
    setJobs(prev => prev.map(j => {
      if (j.id === jobId) {
        const newStatus = j.status === 'in_progress' ? 'paused' : 'in_progress';
        return {
          ...j,
          status: newStatus,
          logs: [
            { timestamp: new Date().toLocaleTimeString(), level: 'info', message: `Job ${newStatus === 'paused' ? 'paused by owner' : 'resumed'}` },
            ...j.logs
          ]
        };
      }
      return j;
    }));
  };

  const handleExecuteRollback = () => {
    setRollbackDone(true);
    setTimeout(() => {
      setRollbackModalOpen(false);
      setRollbackDone(false);
    }, 2000);
  };

  const handleCreateNewWizard = () => {
    const newJob: MigrationJob = {
      id: `mig_${Date.now()}`,
      title: newJobType === 'pos_inventory' ? 'Clover & Toast POS Inventory Cloud Sync' : 'New Cloud Migration Job',
      type: newJobType,
      source: 'Selected Local System',
      destination: 'CloudBridge Vault',
      status: 'in_progress',
      progressPercent: 12,
      transferredBytes: '2.4 GB',
      totalBytes: '20 GB',
      itemsCount: 1500,
      completedItems: 180,
      errorCount: 0,
      startTime: 'Just now',
      estimatedCompletion: '~25 mins remaining',
      logs: [{ timestamp: new Date().toLocaleTimeString(), level: 'info', message: 'Initiated guided migration wizard.' }]
    };
    setJobs(prev => [newJob, ...prev]);
    setActiveJobId(newJob.id);
    setNewWizardOpen(false);
    setWizardStep(1);
  };

  const getTypeIcon = (type: MigrationJob['type']) => {
    switch(type) {
      case 'files': return FileText;
      case 'email': return Mail;
      case 'backup': return HardDrive;
      case 'pos_inventory': return Store;
      default: return ArrowRightLeft;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md text-white">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <ArrowRightLeft className="w-4 h-4 text-teal-400" />
            <span>Zero Downtime Migration Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Guided Migration Center</h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Safely transfer office files, emails, POS inventory, and backups with automated validation and 1-click rollback guarantees.
          </p>
        </div>

        <button
          onClick={() => setNewWizardOpen(true)}
          className="px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs flex items-center space-x-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Migration Wizard</span>
        </button>
      </div>

      {/* Main Jobs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Job List */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
          <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">Active & Completed Jobs</h3>

          {jobs.map((job) => {
            const Icon = getTypeIcon(job.type);
            const isSelected = job.id === activeJobId;
            return (
              <div
                key={job.id}
                onClick={() => setActiveJobId(job.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all space-y-2 ${
                  isSelected
                    ? 'bg-teal-50/70 border-teal-500 text-slate-900 shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 rounded-lg bg-teal-100/60 text-teal-700">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-xs text-slate-900 truncate max-w-[180px]">{job.title}</span>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                    job.status === 'in_progress' ? 'bg-teal-100 text-teal-800 border border-teal-300' :
                    job.status === 'completed' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                    'bg-amber-100 text-amber-800 border border-amber-300'
                  }`}>
                    {job.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                    <span>Progress</span>
                    <span className="font-bold text-teal-700">{job.progressPercent}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-teal-500 h-full rounded-full" style={{ width: `${job.progressPercent}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected Job Details & Live Console */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
          
          <div className="flex items-start justify-between border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">{selectedJob.type} Migration</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs text-slate-500">{selectedJob.startTime}</span>
              </div>
              <h2 className="text-lg font-black text-slate-900 mt-1">{selectedJob.title}</h2>
            </div>

            <div className="flex items-center space-x-2">
              {selectedJob.status === 'in_progress' && (
                <button
                  onClick={() => handleTogglePause(selectedJob.id)}
                  className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold flex items-center space-x-1 hover:bg-amber-100 transition-all"
                >
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Job</span>
                </button>
              )}
              {selectedJob.status === 'paused' && (
                <button
                  onClick={() => handleTogglePause(selectedJob.id)}
                  className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold flex items-center space-x-1 hover:bg-teal-100 transition-all"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Resume Job</span>
                </button>
              )}
              <button
                onClick={() => setRollbackModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center space-x-1 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>1-Click Rollback</span>
              </button>
            </div>
          </div>

          {/* Transfer Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block text-[10px] font-bold uppercase">Source Path</span>
              <span className="font-bold text-slate-800 truncate block mt-0.5">{selectedJob.source}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block text-[10px] font-bold uppercase">Destination</span>
              <span className="font-bold text-teal-700 truncate block mt-0.5">{selectedJob.destination}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block text-[10px] font-bold uppercase">Volume Transferred</span>
              <span className="font-bold text-slate-900 block mt-0.5">{selectedJob.transferredBytes} / {selectedJob.totalBytes}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block text-[10px] font-bold uppercase">Items Synced</span>
              <span className="font-bold text-emerald-700 block mt-0.5">{selectedJob.completedItems} / {selectedJob.itemsCount}</span>
            </div>
          </div>

          {/* Validation & Live Console */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Agent Event Stream</span>
              <span className="text-emerald-600 text-[10px] font-bold flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 mr-1" /> AES-256 Encrypted Transfer
              </span>
            </h4>

            <div className="bg-[#0F172A] rounded-xl p-4 border border-slate-800 space-y-2 font-mono text-[11px] text-slate-200">
              {selectedJob.logs.map((log, idx) => (
                <div key={idx} className="flex items-start space-x-2">
                  <span className="text-slate-500">[{log.timestamp}]</span>
                  <span className="text-teal-400 font-bold">{log.level.toUpperCase()}:</span>
                  <span className="text-slate-300">{log.message}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Rollback Safety Modal */}
      {rollbackModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center space-x-3 text-rose-400">
              <RotateCcw className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">Execute 1-Click Rollback</h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              CloudBridge automatically preserves source file snapshots. Executing rollback safely restores your local drive files to their exact pre-migration state without modifying local configurations.
            </p>

            {rollbackDone ? (
              <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold text-center">
                Rollback executed successfully! Source files verified.
              </div>
            ) : (
              <div className="flex space-x-3 pt-2">
                <button
                  onClick={() => setRollbackModalOpen(false)}
                  className="w-1/2 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleExecuteRollback}
                  className="w-1/2 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
                >
                  Confirm Rollback
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* New Migration Wizard Modal */}
      {newWizardOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-lg w-full space-y-5">
            <h3 className="text-lg font-bold text-white">Guided Migration Wizard</h3>
            
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 block">Select Target Migration Type</label>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setNewJobType('files')}
                  className={`p-3 rounded-xl border text-left text-xs font-bold space-y-1 ${
                    newJobType === 'files' ? 'border-teal-500 bg-teal-500/20 text-white' : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <FileText className="w-5 h-5 text-teal-400 mb-1" />
                  <div>Back-Office Files & NAS</div>
                </button>

                <button
                  onClick={() => setNewJobType('pos_inventory')}
                  className={`p-3 rounded-xl border text-left text-xs font-bold space-y-1 ${
                    newJobType === 'pos_inventory' ? 'border-teal-500 bg-teal-500/20 text-white' : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <Store className="w-5 h-5 text-teal-400 mb-1" />
                  <div>Clover / Toast POS Data</div>
                </button>

                <button
                  onClick={() => setNewJobType('email')}
                  className={`p-3 rounded-xl border text-left text-xs font-bold space-y-1 ${
                    newJobType === 'email' ? 'border-teal-500 bg-teal-500/20 text-white' : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <Mail className="w-5 h-5 text-teal-400 mb-1" />
                  <div>Store Email (M365 / Google)</div>
                </button>

                <button
                  onClick={() => setNewJobType('backup')}
                  className={`p-3 rounded-xl border text-left text-xs font-bold space-y-1 ${
                    newJobType === 'backup' ? 'border-teal-500 bg-teal-500/20 text-white' : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <HardDrive className="w-5 h-5 text-teal-400 mb-1" />
                  <div>Immutable Nightly Backup</div>
                </button>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => setNewWizardOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateNewWizard}
                className="px-6 py-2 rounded-xl bg-teal-500 text-slate-950 font-extrabold text-xs"
              >
                Start Background Transfer
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
