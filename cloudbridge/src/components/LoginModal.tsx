import React, { useState, useEffect } from 'react';
import { UserProfile, BusinessRole } from '../types';
import { useI18n } from '../context/I18nContext';
import { 
  Building2, 
  Lock, 
  UserCheck, 
  ArrowRight, 
  X, 
  ShieldCheck, 
  CheckCircle2,
  Store,
  Utensils,
  ShoppingBag,
  HardDrive,
  Briefcase,
  Activity,
  PlusCircle,
  User,
  Mail,
  Users,
  Search,
  Check
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (userProfile: UserProfile) => void;
}

interface SavedAccount {
  id: string;
  name: string;
  email: string;
  companyName: string;
  industry: string;
  role: BusinessRole;
  employeeCount: string;
  createdAt: string;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<'register' | 'login'>('register');

  // Form State for Registration
  const [ownerName, setOwnerName] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [industry, setIndustry] = useState<string>('Mercado & Hortifrúti');
  const [role, setRole] = useState<BusinessRole>('owner');
  const [employeeCount, setEmployeeCount] = useState<string>('6-20');

  // Login Search State
  const [searchEmail, setSearchEmail] = useState<string>('');
  const [savedAccounts, setSavedAccounts] = useState<SavedAccount[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);

  // Business Types Options
  const businessTypes = [
    {
      id: 'Mercado & Hortifrúti',
      label: 'Mercado & Hortifrúti',
      sublabel: 'Mercados independentes, mercearias e açougues',
      icon: Store,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
    },
    {
      id: 'Restaurante & Gastronomia',
      label: 'Restaurante & Gastronomia',
      sublabel: 'Bistrôs, bares, padarias e cafeterias',
      icon: Utensils,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800'
    },
    {
      id: 'Varejo & Loja Física',
      label: 'Varejo & Loja Física',
      sublabel: 'Roupas, calçados, eletrônicos e materiais',
      icon: ShoppingBag,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800'
    },
    {
      id: 'Construção & Engenharia',
      label: 'Construção & Reformas',
      sublabel: 'Empreiteiras, engenharia e instalação',
      icon: HardDrive,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800'
    },
    {
      id: 'Serviços Profissionais',
      label: 'Serviços Profissionais',
      sublabel: 'Escritórios de advocacia, contabilidade e consultoria',
      icon: Briefcase,
      color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800'
    },
    {
      id: 'Saúde & Bem-Estar',
      label: 'Saúde & Clínica',
      sublabel: 'Consultórios, farmácias e academias',
      icon: Activity,
      color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800'
    }
  ];

  // Demo Accounts Presets
  const demoAccounts: SavedAccount[] = [
    {
      id: 'demo-1',
      name: 'Marcus Vance',
      email: 'marcus@valleyfresh.com',
      companyName: 'Valley Fresh Market',
      industry: 'Mercado & Hortifrúti',
      role: 'owner',
      employeeCount: '24',
      createdAt: new Date().toISOString()
    },
    {
      id: 'demo-2',
      name: 'Elena Rostova',
      email: 'elena@lumierebistro.com',
      companyName: 'Lumière Bistro & Bar',
      industry: 'Restaurante & Gastronomia',
      role: 'manager',
      employeeCount: '12',
      createdAt: new Date().toISOString()
    },
    {
      id: 'demo-3',
      name: 'Carlos Mendes',
      email: 'carlos@buildcraft.com',
      companyName: 'BuildCraft Engineering',
      industry: 'Construção & Engenharia',
      role: 'owner',
      employeeCount: '45',
      createdAt: new Date().toISOString()
    }
  ];

  // Load saved accounts on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('cb_registered_users');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSavedAccounts(parsed);
        }
      }
    } catch (e) {
      console.error('Failed to load registered accounts', e);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Handle Account Registration
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!ownerName.trim() || !companyName.trim() || !email.trim()) {
      return;
    }

    const newAccount: SavedAccount = {
      id: 'usr-' + Date.now(),
      name: ownerName.trim(),
      companyName: companyName.trim(),
      email: email.trim().toLowerCase(),
      industry: industry,
      role: role,
      employeeCount: employeeCount,
      createdAt: new Date().toISOString()
    };

    // Save to LocalStorage
    const updated = [newAccount, ...savedAccounts.filter(a => a.email !== newAccount.email)];
    setSavedAccounts(updated);
    try {
      localStorage.setItem('cb_registered_users', JSON.stringify(updated));
    } catch (err) {
      console.error('Failed to save user', err);
    }

    // Trigger Login
    const fullUserProfile: UserProfile = {
      id: newAccount.id,
      name: newAccount.name,
      email: newAccount.email,
      companyName: newAccount.companyName,
      industry: newAccount.industry,
      role: newAccount.role,
      subscriptionPlan: 'growth',
      employeeCount: newAccount.employeeCount,
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`
    };

    onLogin(fullUserProfile);
  };

  // Handle Login with Existing Account
  const handleLoginSubmit = (account: SavedAccount) => {
    const fullUserProfile: UserProfile = {
      id: account.id,
      name: account.name,
      email: account.email,
      companyName: account.companyName,
      industry: account.industry,
      role: account.role,
      subscriptionPlan: 'growth',
      employeeCount: account.employeeCount,
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`
    };

    onLogin(fullUserProfile);
  };

  // Filter accounts by search email or company name
  const filteredAccounts = [...savedAccounts, ...demoAccounts].filter(acc => {
    if (!searchEmail.trim()) return true;
    const term = searchEmail.toLowerCase().trim();
    return acc.email.toLowerCase().includes(term) || 
           acc.companyName.toLowerCase().includes(term) || 
           acc.name.toLowerCase().includes(term);
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8 animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-all z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title Header */}
        <div className="flex items-center space-x-3.5 mb-6">
          <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {t('login.title')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {t('login.subtitle')}
            </p>
          </div>
        </div>

        {/* Navigation Tabs: Register vs Login */}
        <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1.5 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'register'
                ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t('login.tab_register')}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'login'
                ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>{t('login.tab_login')}</span>
            {savedAccounts.length > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-teal-500 text-white text-[10px]">
                {savedAccounts.length}
              </span>
            )}
          </button>
        </div>

        {/* TAB 1: REGISTRATION FORM */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            
            {/* 1. Tipo de Negócio (Business Type) */}
            <div className="space-y-2">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                1. {t('login.business_type')}
              </label>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {businessTypes.map((b) => {
                  const IconComp = b.icon;
                  const isSelected = industry === b.id;
                  return (
                    <div
                      key={b.id}
                      onClick={() => setIndustry(b.id)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between space-y-2 ${
                        isSelected
                          ? 'bg-teal-50/90 dark:bg-teal-950/50 border-teal-500 ring-2 ring-teal-500/20'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className={`p-2 rounded-lg border ${b.color}`}>
                          <IconComp className="w-4 h-4" />
                        </div>
                        {isSelected && (
                          <div className="w-4 h-4 rounded-full bg-teal-500 text-white flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        )}
                      </div>
                      <div>
                        <span className="block font-bold text-[11px] text-slate-900 dark:text-white leading-tight">
                          {b.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Owner Name & Company Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center space-x-1.5">
                  <User className="w-3.5 h-3.5 text-teal-500" />
                  <span>{t('login.owner_name')} *</span>
                </label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Ex: Marcus Oliveira"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden font-medium placeholder-slate-400"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center space-x-1.5">
                  <Building2 className="w-3.5 h-3.5 text-teal-500" />
                  <span>{t('login.company_name')} *</span>
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Ex: Mercado São José"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden font-medium placeholder-slate-400"
                  required
                />
              </div>
            </div>

            {/* 3. Email & Role */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5 text-teal-500" />
                  <span>{t('login.email')} *</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="marcus@empresa.com"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden font-medium placeholder-slate-400"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5 text-teal-500" />
                  <span>{t('login.business_role')}</span>
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as BusinessRole)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden font-medium"
                >
                  <option value="owner">Dono(a) / Proprietário(a)</option>
                  <option value="manager">Gerente Geral / Operações</option>
                  <option value="staff">Líder de TI / Equipe</option>
                  <option value="msp">Consultor / Parceiro MSP</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md shadow-teal-500/20 active:scale-95 transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{t('login.button_register')}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: EXISTING ACCOUNT LOGIN */}
        {activeTab === 'login' && (
          <div className="space-y-4">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
                placeholder="Buscar por e-mail ou nome da empresa..."
                className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 focus:outline-hidden font-medium"
              />
            </div>

            {/* List of Accounts */}
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t('login.registered_users')}
              </label>

              {filteredAccounts.length === 0 ? (
                <div className="text-center py-8 p-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                  <User className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {t('login.no_saved_users')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('register')}
                    className="mt-3 px-4 py-2 rounded-xl bg-teal-500 text-white font-bold text-xs"
                  >
                    {t('login.tab_register')}
                  </button>
                </div>
              ) : (
                filteredAccounts.map((acc) => {
                  const isSelected = selectedAccountId === acc.id;
                  const isDemo = acc.id.startsWith('demo-');
                  return (
                    <div
                      key={acc.id}
                      onClick={() => handleLoginSubmit(acc)}
                      className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:border-teal-500 dark:hover:border-teal-500 cursor-pointer transition-all flex items-center justify-between group"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center space-x-2">
                          <span className="font-black text-xs text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                            {acc.companyName}
                          </span>
                          {isDemo && (
                            <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                              Demo
                            </span>
                          )}
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                            {acc.industry}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                          {acc.name} • {acc.email}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2 text-teal-600 dark:text-teal-400 font-bold text-xs group-hover:translate-x-1 transition-transform">
                        <span>Entrar</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        )}

        {/* Security Footer Notice */}
        <div className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-800 text-center text-[10px] text-slate-400 flex items-center justify-center space-x-1.5 font-medium">
          <Lock className="w-3.5 h-3.5 text-teal-600" />
          <span>{t('login.security')}</span>
        </div>

      </div>
    </div>
  );
};
