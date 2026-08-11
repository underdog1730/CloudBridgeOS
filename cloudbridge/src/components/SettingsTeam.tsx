import React, { useState } from 'react';
import { UserProfile, TeamMember, ViewType } from '../types';
import { sampleTeamMembers } from '../data/sampleData';
import { useTheme } from '../context/ThemeContext';
import { 
  Settings, 
  Users, 
  Building2, 
  CheckCircle2, 
  Mail, 
  ShieldCheck, 
  UserPlus, 
  X, 
  KeyRound, 
  Bell,
  Sun,
  Moon
} from 'lucide-react';

interface SettingsTeamProps {
  user: UserProfile;
  onNavigate: (view: ViewType) => void;
}

export const SettingsTeam: React.FC<SettingsTeamProps> = ({ user }) => {
  const [team, setTeam] = useState<TeamMember[]>(sampleTeamMembers);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<'Owner' | 'Manager' | 'Staff' | 'MSP Partner'>('Manager');
  const [inviteSuccess, setInviteSuccess] = useState(false);
  const { theme, setTheme } = useTheme();

  const handleInviteUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail || !newName) return;

    const newMember: TeamMember = {
      id: `tm_${Date.now()}`,
      name: newName,
      email: newEmail,
      role: newRole,
      status: 'Pending Invite',
      lastActive: 'Invitation Sent',
      location: 'Valley Fresh Store #1'
    };

    setTeam(prev => [...prev, newMember]);
    setInviteSuccess(true);
    setTimeout(() => {
      setInviteModalOpen(false);
      setInviteSuccess(false);
      setNewEmail('');
      setNewName('');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Header (Professional Polish Dark Navy Header Card) */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md text-white">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <Settings className="w-4 h-4 text-teal-400" />
            <span>Store Permissions & Team Governance</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Settings & Team Management</h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Manage store employees, shift manager permissions, and MSP consultant access for <strong className="text-white">{user.companyName}</strong>.
          </p>
        </div>

        <button
          onClick={() => setInviteModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs flex items-center space-x-2 shadow-sm transition-all"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Store Team Member</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Store Profile & Security Settings */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
            <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400 mr-2" />
            Store Business Profile
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Company / Business Name</label>
              <input type="text" defaultValue={user.companyName} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium outline-none focus:border-teal-500" />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Industry Sector</label>
              <input type="text" defaultValue={user.industry} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium outline-none focus:border-teal-500" />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Store Locations & Size</label>
              <input type="text" defaultValue={user.employeeCount} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium outline-none focus:border-teal-500" />
            </div>

            {/* Theme & Display Preferences */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-white flex items-center">
                <Sun className="w-4 h-4 text-amber-500 mr-2" />
                Theme & Interface Appearance
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`flex items-center justify-center space-x-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    theme === 'light'
                      ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-800 dark:text-teal-200 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>Light Mode</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`flex items-center justify-center space-x-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    theme === 'dark'
                      ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-800 dark:text-teal-200 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <Moon className="w-4 h-4 text-indigo-400" />
                  <span>Dark Mode</span>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-white flex items-center">
                <Bell className="w-4 h-4 text-teal-600 dark:text-teal-400 mr-2" />
                Alert Preferences
              </h4>
              <div className="flex items-center justify-between">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Ransomware & Security Scan Alerts</span>
                <input type="checkbox" defaultChecked className="accent-teal-500 w-4 h-4" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-700 dark:text-slate-300 font-medium">Monthly FinOps Cost Savings Digest</span>
                <input type="checkbox" defaultChecked className="accent-teal-500 w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Team Members List */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center">
                <Users className="w-4 h-4 text-teal-600 dark:text-teal-400 mr-2" />
                Store Team Members ({team.length})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Role-based file access controls</p>
            </div>
          </div>

          <div className="space-y-3">
            {team.map((member) => (
              <div key={member.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{member.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                      member.role === 'Owner' ? 'bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 border border-teal-300 dark:border-teal-800' :
                      member.role === 'Manager' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800' :
                      'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}>
                      {member.role}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{member.email} • {member.location}</p>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  member.status === 'Active' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800' : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                }`}>
                  {member.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Invite Member Modal */}
      {inviteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4 relative shadow-xl">
            <button onClick={() => setInviteModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Invite Team Member</h3>

            {inviteSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-center flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>Invitation email sent to {newEmail}!</span>
              </div>
            ) : (
              <form onSubmit={handleInviteUser} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Sarah Connor"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs outline-none font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="sarah@valleyfreshmarket.com"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs outline-none font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Assigned Role</label>
                  <select
                    value={newRole}
                    onChange={(e: any) => setNewRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-medium"
                  >
                    <option value="Manager">Shift Manager (Inventory & Schedule Cloud Access)</option>
                    <option value="Staff">Cashier / Staff (Mobile Schedule & Food Safety Logs)</option>
                    <option value="MSP Partner">White-Label MSP Partner (Full IT Admin)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-xs"
                >
                  Send Invitation
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
