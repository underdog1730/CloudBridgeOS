import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  LayoutDashboard, 
  ArrowRightLeft, 
  ShieldCheck, 
  DollarSign, 
  GraduationCap, 
  MessageSquareCode, 
  CreditCard, 
  Settings, 
  Users2, 
  Globe2, 
  Coins, 
  Sparkles,
  Command,
  Check,
  Sun,
  Moon
} from 'lucide-react';
import { ViewType } from '../types';
import { useI18n, Language, Currency, Region } from '../context/I18nContext';
import { useTheme } from '../context/ThemeContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ViewType) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const { language, setLanguage, currency, setCurrency, region, setRegion, t } = useI18n();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pages = [
    { id: 'dashboard' as ViewType, title: t('nav.dashboard'), icon: LayoutDashboard, category: 'Pages' },
    { id: 'migration' as ViewType, title: t('nav.migration'), icon: ArrowRightLeft, category: 'Pages' },
    { id: 'workspace' as ViewType, title: t('nav.workspace'), icon: ShieldCheck, category: 'Pages' },
    { id: 'cost' as ViewType, title: t('nav.cost'), icon: DollarSign, category: 'Pages' },
    { id: 'learning' as ViewType, title: t('nav.learning'), icon: GraduationCap, category: 'Pages' },
    { id: 'copilot' as ViewType, title: t('nav.copilot'), icon: MessageSquareCode, category: 'Pages' },
    { id: 'billing' as ViewType, title: t('nav.billing'), icon: CreditCard, category: 'Pages' },
    { id: 'settings' as ViewType, title: t('nav.settings'), icon: Settings, category: 'Pages' },
    { id: 'partner' as ViewType, title: t('nav.partner'), icon: Users2, category: 'Pages' },
  ];

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English (US)', flag: '🇺🇸' },
    { code: 'pt', name: 'Português (BR)', flag: '🇧🇷' },
    { code: 'es', name: 'Español (ES)', flag: '🇪🇸' },
    { code: 'de', name: 'Deutsch (DE)', flag: '🇩🇪' },
  ];

  const currencies: { code: Currency; name: string; symbol: string }[] = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
  ];

  const regions: { code: Region; name: string; loc: string }[] = [
    { code: 'us-east-1', name: 'US East (N. Virginia)', loc: 'Primary Vault' },
    { code: 'sa-east-1', name: 'South America (São Paulo)', loc: 'LatAm Gateway' },
    { code: 'eu-west-1', name: 'Europe (Frankfurt)', loc: 'EU GDPR Shield' },
    { code: 'ap-southeast-1', name: 'Asia Pacific (Singapore)', loc: 'APAC Node' },
  ];

  const filteredPages = pages.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div 
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('cmd.placeholder')}
            autoFocus
            className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-sm font-medium focus:outline-none"
          />
          <div className="flex items-center space-x-2 shrink-0">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md flex items-center">
              <Command className="w-3 h-3 mr-0.5 inline" /> K
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Results */}
        <div className="max-h-[380px] overflow-y-auto p-2 space-y-4">
          
          {/* Quick Actions / AI Co-Pilot */}
          <div>
            <p className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Instant AI Assistant
            </p>
            <button
              onClick={() => {
                onNavigate('copilot');
                onClose();
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-teal-50 dark:hover:bg-teal-950/40 text-slate-800 dark:text-slate-200 group transition-all text-left"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-lg group-hover:scale-105 transition-transform">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Ask CloudBridge AI Co-Pilot</p>
                  <p className="text-[11px] text-slate-500">Instant answers on migration, security & cost savings</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-teal-600 bg-teal-100 dark:bg-teal-900/60 dark:text-teal-300 px-2 py-0.5 rounded">
                AI Active
              </span>
            </button>
          </div>

          {/* Navigation Pages */}
          {filteredPages.length > 0 && (
            <div>
              <p className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                Navigation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {filteredPages.map((page) => {
                  const Icon = page.icon;
                  return (
                    <button
                      key={page.id}
                      onClick={() => {
                        onNavigate(page.id);
                        onClose();
                      }}
                      className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all text-left"
                    >
                      <Icon className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                      <span className="truncate">{page.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Appearance Theme Switcher */}
          <div>
            <p className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center">
              Appearance & Theme
            </p>
            <div className="grid grid-cols-2 gap-1.5 px-1">
              <button
                onClick={() => setTheme('light')}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  theme === 'light'
                    ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>Light Mode</span>
                </span>
                {theme === 'light' && <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  theme === 'dark'
                    ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Moon className="w-4 h-4 text-indigo-400" />
                  <span>Dark Mode</span>
                </span>
                {theme === 'dark' && <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
              </button>
            </div>
          </div>

          {/* Languages Switcher */}
          <div>
            <p className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center">
              <Globe2 className="w-3 h-3 mr-1 inline" /> International Language
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 px-1">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    language === l.code
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center space-x-1.5">
                    <span>{l.flag}</span>
                    <span className="truncate">{l.name.split(' ')[0]}</span>
                  </span>
                  {language === l.code && <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Currencies Switcher */}
          <div>
            <p className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center">
              <Coins className="w-3 h-3 mr-1 inline" /> Global Currency & FinOps Rate
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 px-1">
              {currencies.map((c) => (
                <button
                  key={c.code}
                  onClick={() => setCurrency(c.code)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    currency === c.code
                      ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center space-x-1 font-mono">
                    <span className="text-teal-600 dark:text-teal-400 font-bold">{c.symbol}</span>
                    <span>{c.code}</span>
                  </span>
                  {currency === c.code && <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Global Cloud Region Switcher */}
          <div>
            <p className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center">
              <Globe2 className="w-3 h-3 mr-1 inline" /> Multi-Cloud Data Center Region
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 px-1">
              {regions.map((r) => (
                <button
                  key={r.code}
                  onClick={() => setRegion(r.code)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition-all text-left ${
                    region === r.code
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <p className="font-bold text-xs">{r.name}</p>
                    <p className={`text-[10px] ${region === r.code ? 'text-teal-300' : 'text-slate-400'}`}>{r.loc}</p>
                  </div>
                  {region === r.code && <Check className="w-4 h-4 text-teal-400 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span>Press <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[10px] font-mono">Esc</kbd> to exit</span>
          <span className="font-semibold text-teal-600 dark:text-teal-400">CloudBridge OS v3.2 • Enterprise International</span>
        </div>
      </div>
    </div>
  );
};
