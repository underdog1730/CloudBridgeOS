import React, { useState } from 'react';
import { ViewType, UserProfile } from '../types';
import { useI18n } from '../context/I18nContext';
import { useTheme } from '../context/ThemeContext';
import { 
  ShieldCheck, 
  LogIn, 
  LogOut, 
  Globe2, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  ChevronRight, 
  FileCheck2, 
  Sparkles,
  LayoutDashboard
} from 'lucide-react';

interface PublicHeaderProps {
  onNavigate: (view: ViewType) => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
  onLogout: () => void;
  user: UserProfile;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  onNavigate,
  isLoggedIn,
  onOpenLogin,
  onLogout,
  user
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, currency, setCurrency, t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('landing')} 
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-9 h-9 bg-gradient-to-br from-teal-400 to-teal-500 rounded-xl flex items-center justify-center font-black text-[#0F172A] shadow-md shadow-teal-500/20 group-hover:scale-105 transition-all">
            CB
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight">CloudBridge</span>
              <span className="px-1.5 py-0.5 text-[9px] font-black uppercase bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 rounded">
                OS
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block">Enterprise Cloud OS for SMBs</p>
          </div>
        </div>

        {/* Public Nav Links */}
        <nav className="hidden md:flex items-center space-x-6 text-xs font-bold text-slate-600 dark:text-slate-300">
          <button 
            onClick={() => scrollToSection('features-section')} 
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            {t('header.features')}
          </button>
          <button 
            onClick={() => scrollToSection('case-study-section')} 
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            {t('header.case')}
          </button>
          <button 
            onClick={() => onNavigate('billing')} 
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            {t('header.pricing')}
          </button>
          <button 
            onClick={() => onNavigate('partner')} 
            className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            {t('header.partner')}
          </button>
        </nav>

        {/* Right Controls & Auth Actions */}
        <div className="flex items-center space-x-3">
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            title="Alternar Tema Claro/Escuro"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Language Selector */}
          <div className="relative hidden sm:block">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer focus:outline-hidden"
            >
              <option value="pt">🇧🇷 Português</option>
              <option value="en">🇺🇸 English</option>
              <option value="es">🇲🇽 Español</option>
              <option value="de">🇩🇪 Deutsch</option>
            </select>
          </div>

          {/* Auth Button */}
          {isLoggedIn ? (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-black flex items-center space-x-1.5 shadow-sm transition-all active:scale-95"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>{t('header.dashboard')}</span>
              </button>
              <button
                onClick={onLogout}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-all"
                title={t('header.logout')}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={onOpenLogin}
                className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold flex items-center space-x-1.5 transition-all shadow-2xs"
              >
                <LogIn className="w-3.5 h-3.5 text-teal-400" />
                <span>{t('header.login')}</span>
              </button>

              <button
                onClick={() => onNavigate('assessment')}
                className="hidden lg:flex px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-black items-center space-x-1 transition-all shadow-sm active:scale-95"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>{t('header.free_scan')}</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <button 
            onClick={() => scrollToSection('features-section')} 
            className="block w-full text-left py-2 px-3 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t('header.features')}
          </button>
          <button 
            onClick={() => scrollToSection('case-study-section')} 
            className="block w-full text-left py-2 px-3 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t('header.case')}
          </button>
          <button 
            onClick={() => { setMobileMenuOpen(false); onNavigate('billing'); }} 
            className="block w-full text-left py-2 px-3 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t('header.pricing')}
          </button>
          <button 
            onClick={() => { setMobileMenuOpen(false); onNavigate('partner'); }} 
            className="block w-full text-left py-2 px-3 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t('header.partner')}
          </button>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700"
            >
              <option value="pt">🇧🇷 Português</option>
              <option value="en">🇺🇸 English</option>
              <option value="es">🇲🇽 Español</option>
              <option value="de">🇩🇪 Deutsch</option>
            </select>

            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('assessment'); }}
              className="px-3.5 py-1.5 rounded-xl bg-teal-500 text-white text-xs font-bold"
            >
              Scan Grátis
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
