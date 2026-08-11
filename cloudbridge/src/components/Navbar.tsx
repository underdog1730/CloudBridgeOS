import React, { useState } from 'react';
import { ViewType, UserProfile } from '../types';
import { useI18n, Language } from '../context/I18nContext';
import { useTheme } from '../context/ThemeContext';
import { CommandPalette } from './CommandPalette';
import { 
  Cloud, 
  FileCheck2, 
  LayoutDashboard, 
  ArrowRightLeft, 
  ShieldCheck, 
  DollarSign, 
  GraduationCap, 
  MessageSquareCode, 
  CreditCard, 
  Settings, 
  Users2, 
  Sparkles,
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  PanelLeft,
  Building2,
  CheckCircle2,
  Search,
  Bell,
  Globe2,
  Coins,
  Command,
  Activity,
  Sun,
  Moon,
  LogOut
} from 'lucide-react';

interface NavbarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  user: UserProfile;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentView, 
  onNavigate, 
  user,
  isCollapsed = false,
  onToggleCollapse,
  onLogout
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [internalCollapsed, setInternalCollapsed] = useState(false);

  const collapsed = isCollapsed !== undefined ? isCollapsed : internalCollapsed;
  const toggleSidebar = onToggleCollapse || (() => setInternalCollapsed(!internalCollapsed));

  const { language, setLanguage, currency, setCurrency, region, t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Immutable Nightly Vault Backup Success', time: '12m ago', unread: true, type: 'success' },
    { id: 2, title: 'FinOps Alert: Saved 1 Unused Storage Unit', time: '1h ago', unread: true, type: 'info' },
    { id: 3, title: 'PCI-DSS Terminal Shield Verified', time: '3h ago', unread: false, type: 'security' },
  ]);

  const navItems = [
    { id: 'landing' as ViewType, label: t('nav.overview'), icon: Cloud },
    { id: 'assessment' as ViewType, label: t('nav.assessment'), icon: FileCheck2 },
    { id: 'dashboard' as ViewType, label: t('nav.dashboard'), icon: LayoutDashboard },
    { id: 'migration' as ViewType, label: t('nav.migration'), icon: ArrowRightLeft },
    { id: 'workspace' as ViewType, label: t('nav.workspace'), icon: ShieldCheck },
    { id: 'cost' as ViewType, label: t('nav.cost'), icon: DollarSign },
    { id: 'learning' as ViewType, label: t('nav.learning'), icon: GraduationCap },
    { id: 'copilot' as ViewType, label: t('nav.copilot'), icon: MessageSquareCode, badge: 'AI' },
    { id: 'billing' as ViewType, label: t('nav.billing'), icon: CreditCard },
    { id: 'settings' as ViewType, label: t('nav.settings'), icon: Settings },
    { id: 'partner' as ViewType, label: t('nav.partner'), icon: Users2 }
  ];

  const viewTitles: Record<Language, Record<ViewType, { title: string; subtitle: string }>> = {
    en: {
      landing: { title: 'CloudBridge Enterprise OS', subtitle: 'Global Small Business Cloud Adoption Platform' },
      assessment: { title: 'Digital Readiness Scan', subtitle: 'Evaluate Security, Cost & Compliance in Business Terms' },
      results: { title: 'Cloud Assessment Results', subtitle: 'Custom Maturity Benchmarks & Prioritized Roadmap' },
      dashboard: { title: 'Adoption Control Center', subtitle: 'Realtime Overview of Cloud Infrastructure & Backups' },
      migration: { title: 'Guided Migration Engine', subtitle: 'Transfer On-Site Files, POS Records & Backups Safely' },
      workspace: { title: 'Pre-Secured Cloud Workspace', subtitle: 'Ransomware Vault, MFA Guards & PCI-DSS Shield' },
      cost: { title: 'FinOps & Cost Control', subtitle: 'Track Cloud Spend, Eliminate Waste & Optimize Subscriptions' },
      learning: { title: 'Learning & Change Hub', subtitle: 'Role-Based 5-Min Video Modules & Certifications' },
      copilot: { title: 'AI Cloud Co-Pilot', subtitle: 'Instant 24/7 Guidance & Expert MSP Escalation' },
      billing: { title: 'Subscription Plans', subtitle: 'Predictable Rates Tailored for Growing SMBs' },
      settings: { title: 'Team & Security Governance', subtitle: 'Manage Staff Roles, Permissions & Access Controls' },
      partner: { title: 'MSP Partner Portal', subtitle: 'White-Label Engine & Co-Managed Client Dashboards' }
    },
    pt: {
      landing: { title: 'CloudBridge Enterprise OS', subtitle: 'Plataforma de Adoção de Nuvem para PMEs' },
      assessment: { title: 'Diagnóstico de Prontidão Digital', subtitle: 'Avalie Segurança, Custos e Conformidade Sem Complicação' },
      results: { title: 'Resultados do Diagnóstico', subtitle: 'Métricas de Maturidade e Plano de Ação Priorizado' },
      dashboard: { title: 'Centro de Controle da Nuvem', subtitle: 'Visão Geral em Tempo Real da Infraestrutura' },
      migration: { title: 'Motor de Migração Guiada', subtitle: 'Transfira Arquivos, PDV e Backups com Segurança' },
      workspace: { title: 'Espaço de Trabalho Protegido', subtitle: 'Cofre Anti-Ransomware, MFA e Proteção para PDV' },
      cost: { title: 'Gestão FinOps e Custos', subtitle: 'Monitore Gastos na Nuvem e Elimine Desperdícios' },
      learning: { title: 'Centro de Aprendizado e Treinamento', subtitle: 'Módulos Rápidos de 5 Minutos e Certificações' },
      copilot: { title: 'Co-Piloto Inteligente IA', subtitle: 'Orientação Instantânea 24/7 e Atendimento MSP' },
      billing: { title: 'Planos e Assinaturas', subtitle: 'Valores Previsíveis em Dólar ($) para PMEs' },
      settings: { title: 'Equipe e Governança', subtitle: 'Gerencie Membros, Permissões e Segurança' },
      partner: { title: 'Portal para Parceiros MSP', subtitle: 'Motor White-Label e Gestão de Clientes' }
    },
    es: {
      landing: { title: 'CloudBridge Enterprise OS', subtitle: 'Plataforma de Adopción de la Nube para Pymes' },
      assessment: { title: 'Escaneo de Preparación Digital', subtitle: 'Evalúe Seguridad, Costes y Cumplimiento' },
      results: { title: 'Resultados de Evaluación', subtitle: 'Métricas y Plan de Acción Priorizado' },
      dashboard: { title: 'Centro de Control de Nube', subtitle: 'Visión General en Tiempo Real' },
      migration: { title: 'Motor de Migración Guiada', subtitle: 'Transfiera Archivos, TPV y Copias de Seguridad' },
      workspace: { title: 'Espacio de Trabajo Seguro', subtitle: 'Bóveda Anti-Ransomware y Protección TPV' },
      cost: { title: 'Control de Costes y FinOps', subtitle: 'Siga Gastos en la Nube y Optimice Suscripciones' },
      learning: { title: 'Centro de Formación', subtitle: 'Módulos Breves de 5 Minutos y Certificados' },
      copilot: { title: 'Co-Piloto Inteligente IA', subtitle: 'Guía Instantánea 24/7 y Asistencia MSP' },
      billing: { title: 'Planes y Suscripciones', subtitle: 'Precios Predecibles Diseñados para Pymes' },
      settings: { title: 'Equipo y Seguridad', subtitle: 'Gestione Roles, Permisos y Controles de Acceso' },
      partner: { title: 'Portal de Socios MSP', subtitle: 'Motor de Marca Blanca y Gestión de Clientes' }
    },
    de: {
      landing: { title: 'CloudBridge Enterprise OS', subtitle: 'Cloud-Adoptionsplattform für KMUs' },
      assessment: { title: 'Digitaler Bereitschaftsscan', subtitle: 'Sicherheit, Kosten und Konformität Bewerten' },
      results: { title: 'Ergebnisse der Bewertung', subtitle: 'Benchmarks und Priorisierter Fahrplan' },
      dashboard: { title: 'Cloud-Steuerungszentrum', subtitle: 'Echtzeit-Übersicht der Cloud-Infrastruktur' },
      migration: { title: 'Geführte Migrations-Engine', subtitle: 'Sicherer Transfer von Dateien, POS & Backups' },
      workspace: { title: 'Sicherer Cloud-Arbeitsbereich', subtitle: 'Ransomware-Tresor, MFA & POS-Schutz' },
      cost: { title: 'FinOps & Kostenkontrolle', subtitle: 'Cloud-Ausgaben Verfolgen und Optimieren' },
      learning: { title: 'Schulungs- & Lernzentrum', subtitle: '5-Minuten-Videomodule & Zertifizierungen' },
      copilot: { title: 'KI Cloud-Co-Pilot', subtitle: 'Sofortige 24/7-Unterstützung & MSP-Eskalation' },
      billing: { title: 'Abonnements & Tarife', subtitle: 'Vorhersehbare Preise für KMUs' },
      settings: { title: 'Team & Sicherheitsverwaltung', subtitle: 'Rollen, Rechte & Zugriffssteuerung' },
      partner: { title: 'MSP-Partnerportal', subtitle: 'White-Label Engine & Kundenverwaltung' }
    }
  };

  const currentMeta = (viewTitles[language] || viewTitles.en)[currentView] || (viewTitles[language] || viewTitles.en).dashboard;
  const unreadCount = notifications.filter(n => n.unread).length;

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  return (
    <>
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
        onNavigate={onNavigate} 
      />

      {/* Desktop Left Sidebar (Professional Dark Slate #0F172A) */}
      <aside 
        className={`hidden lg:flex ${collapsed ? 'w-20' : 'w-64'} bg-[#0F172A] border-r border-slate-800 text-white flex-col fixed inset-y-0 left-0 z-30 select-none transition-all duration-300`}
      >
        
        {/* Brand Header & Toggle Button */}
        <div className={`p-3.5 border-b border-slate-800/80 flex items-center ${collapsed ? 'justify-center flex-col space-y-2' : 'justify-between'}`}>
          <div 
            className="flex items-center space-x-3 cursor-pointer overflow-hidden" 
            onClick={() => onNavigate('landing')}
            title="CloudBridge OS"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-teal-400 to-teal-500 rounded-xl flex items-center justify-center font-black text-[#0F172A] shadow-md shadow-teal-400/20 shrink-0">
              CB
            </div>
            {!collapsed && (
              <div className="animate-fade-in">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-lg tracking-tight text-white whitespace-nowrap">CloudBridge</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-black uppercase bg-teal-400/20 text-teal-300 border border-teal-400/30 rounded">
                    OS
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">Enterprise Cloud OS</p>
              </div>
            )}
          </div>

          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-teal-300 border border-slate-700/60 transition-all active:scale-95 shrink-0"
            title={collapsed ? "Expand sidebar (Expandir painel)" : "Collapse sidebar (Recolher painel)"}
            aria-label="Toggle sidebar collapse"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Global Latency & Region Indicator */}
        <div className={`px-3 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center ${collapsed ? 'justify-center' : 'justify-between'} text-[10px] font-mono`}>
          <span className="flex items-center text-teal-400 font-semibold" title={`Region: ${region}`}>
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse shrink-0"></span>
            {!collapsed && <span className="ml-1.5 truncate">{region}</span>}
          </span>
          {!collapsed && <span className="text-slate-400">12ms • 99%</span>}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-2.5 py-3 space-y-1.5 overflow-y-auto overflow-x-hidden">
          {!collapsed && (
            <p className="px-2.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">Main Menu</p>
          )}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                title={item.label}
                className={`w-full flex items-center ${collapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-3 py-2.5'} rounded-xl text-xs font-bold transition-all text-left relative group ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-500/20 to-teal-500/5 text-white shadow-sm border border-teal-500/30 text-teal-300'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <div className={`flex items-center ${collapsed ? 'justify-center' : 'space-x-2.5'}`}>
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-400' : 'text-slate-400 group-hover:text-white'}`} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </div>
                
                {!collapsed && item.badge && (
                  <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-teal-400 text-[#0F172A] rounded uppercase shrink-0">
                    {item.badge}
                  </span>
                )}

                {collapsed && item.badge && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-teal-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Storage & Account Card */}
        <div className="p-2.5 border-t border-slate-800/80">
          {!collapsed ? (
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-white truncate max-w-[120px]">{user.companyName}</span>
                <span className="px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 font-extrabold text-[9px]">GROWTH</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>Vault Storage</span>
                  <span className="text-teal-400 font-bold">6.5 GB / 10 GB</span>
                </div>
                <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-teal-400 h-full w-[65%]" />
                </div>
              </div>
            </div>
          ) : (
            <div 
              className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-2 flex flex-col items-center justify-center space-y-1 text-center"
              title={`${user.companyName} - Storage: 6.5 GB / 10 GB`}
            >
              <span className="text-[10px] font-bold text-teal-400">65%</span>
              <div className="w-full bg-slate-700 h-1 rounded-full overflow-hidden">
                <div className="bg-teal-400 h-full w-[65%]" />
              </div>
            </div>
          )}
        </div>

      </aside>

      {/* Top Header Bar */}
      <header className={`sticky top-0 z-20 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 ${collapsed ? 'lg:pl-20' : 'lg:pl-64'} h-16 flex items-center justify-between px-4 sm:px-6 shadow-xs transition-all duration-300`}>
        
        {/* View Title & Desktop Toggle Button & Mobile Toggle */}
        <div className="flex items-center space-x-3">
          {/* Desktop Toggle Button in Header */}
          <button
            onClick={toggleSidebar}
            className="hidden lg:flex p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all active:scale-95"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </button>

          <div className="flex lg:hidden items-center space-x-2 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center font-black text-white text-xs">
              CB
            </div>
          </div>

          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {currentMeta.title}
            </h2>
            <p className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              {currentMeta.subtitle}
            </p>
          </div>
        </div>

        {/* Right Controls & Search */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Cmd+K Search Bar Trigger */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 text-xs font-medium transition-all group"
          >
            <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
            <span className="text-slate-400 dark:text-slate-400">{t('topbar.cmdK')}</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 rounded shadow-2xs">
              ⌘K
            </kbd>
          </button>

          {/* Quick AI Co-Pilot Button */}
          <button
            onClick={() => onNavigate('copilot')}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100/80 dark:hover:bg-teal-900/50 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-xs font-bold transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>AI Co-Pilot</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition-all active:scale-95 flex items-center justify-center"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Language Quick Selector */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center space-x-1"
            title="Mudar Idioma"
          >
            <Globe2 className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span className="hidden xl:inline uppercase font-mono text-[11px]">{language}</span>
          </button>

          {/* Notifications Center Bell */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition-all"
            >
              <Bell className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-teal-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-3 z-50 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-extrabold text-slate-900 dark:text-white">Notifications</span>
                  {unreadCount > 0 && (
                    <button onClick={handleMarkAllRead} className="text-[10px] text-teal-600 dark:text-teal-400 font-bold hover:underline">
                      Mark all as read
                    </button>
                  )}
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto">
                  {notifications.map((item) => (
                    <div key={item.id} className={`py-2.5 px-1 ${item.unread ? 'bg-teal-50/30 dark:bg-teal-950/30 rounded-lg' : ''}`}>
                      <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                        <span>{item.title}</span>
                        <span className="text-[9px] text-slate-400 font-normal">{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Company Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center space-x-2 px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold"
            >
              <Building2 className="w-3.5 h-3.5 text-slate-500" />
              <span className="max-w-[90px] sm:max-w-[130px] truncate">{user.companyName}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 text-xs">
                <div className="px-3 py-2 border-b border-slate-100 bg-slate-50/50">
                  <p className="font-extrabold text-slate-900">{user.name}</p>
                  <p className="text-slate-500 text-[11px]">{user.email}</p>
                  <p className="text-teal-600 font-bold text-[11px] mt-1 flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1 inline" /> {user.subscriptionPlan.toUpperCase()} Plan
                  </p>
                </div>
                
                <div className="py-1">
                  <button
                    onClick={() => { onNavigate('billing'); setRoleDropdownOpen(false); }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2 font-semibold"
                  >
                    <CreditCard className="w-4 h-4 text-slate-400" />
                    <span>Billing & Subscriptions</span>
                  </button>
                  <button
                    onClick={() => { onNavigate('settings'); setRoleDropdownOpen(false); }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2 font-semibold"
                  >
                    <Settings className="w-4 h-4 text-slate-400" />
                    <span>Team Roles & Access</span>
                  </button>
                  <button
                    onClick={() => { onNavigate('partner'); setRoleDropdownOpen(false); }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 text-teal-700 flex items-center space-x-2 font-extrabold"
                  >
                    <Users2 className="w-4 h-4 text-teal-600" />
                    <span>MSP Partner Portal</span>
                  </button>

                  {onLogout && (
                    <button
                      onClick={() => { onLogout(); setRoleDropdownOpen(false); }}
                      className="w-full text-left px-3 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center space-x-2 font-bold border-t border-slate-100 dark:border-slate-800 mt-1 pt-2"
                    >
                      <LogOut className="w-4 h-4 text-rose-500" />
                      <span>Sair da Plataforma (Logout)</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Free Scan Button */}
          <button
            onClick={() => onNavigate('assessment')}
            className="px-3.5 py-1.5 text-xs font-black rounded-xl bg-teal-500 hover:bg-teal-600 text-white transition-all shadow-sm active:scale-95 whitespace-nowrap"
          >
            Free Scan
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-xs flex flex-col">
          <div className="bg-[#0F172A] w-72 h-full p-4 flex flex-col text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-teal-400 rounded-lg flex items-center justify-center font-black text-[#0F172A] text-xs">
                  CB
                </div>
                <span className="font-bold text-white">CloudBridge</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold text-left transition-all ${
                      isActive ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-teal-400' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
};


