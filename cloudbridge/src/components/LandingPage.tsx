import React, { useState } from 'react';
import { ViewType } from '../types';
import { useI18n } from '../context/I18nContext';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  Lock, 
  Store, 
  HardDrive, 
  FileCheck, 
  Zap, 
  DollarSign, 
  Award, 
  Users, 
  ChevronRight,
  ShieldAlert,
  Play
} from 'lucide-react';

interface LandingPageProps {
  onStartAssessment: () => void;
  onNavigate: (view: ViewType) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartAssessment, onNavigate }) => {
  const [employeeCount, setEmployeeCount] = useState<number>(20);
  const [locations, setLocations] = useState<number>(2);
  const [activeIndustry, setActiveIndustry] = useState<string>('food_retail');
  const { formatCurrency, currency, t } = useI18n();

  // Interactive ROI calculation (Base USD value converted dynamically)
  const calculatedSavingsUSD = Math.round(employeeCount * 45 + locations * 180);
  const calculatedRiskReduction = Math.min(98, Math.round(employeeCount * 1.8 + 60));


  const industries = [
    {
      id: 'food_retail',
      name: 'Food Retail & Grocery',
      icon: Store,
      description: 'Specialized for independent grocers, butchers, deli markets, and local food distributors.',
      starterPack: 'Includes Clover/Toast POS Wi-Fi shield, digital HACCP temperature logs, and supplier invoice vault.'
    },
    {
      id: 'restaurant',
      name: 'Restaurants & Cafes',
      icon: Zap,
      description: 'Built for multi-location dining, quick-service eateries, and franchise managers.',
      starterPack: 'Includes shift scheduling templates, staff tablet lockdown, and automated payroll backup.'
    },
    {
      id: 'construction',
      name: 'Trades & Construction',
      icon: HardDrive,
      description: 'Designed for plumbers, HVAC, electricians, and general contractors in the field.',
      starterPack: 'Includes job site photo sync, blue print cloud access, and off-site backup vault.'
    },
    {
      id: 'healthcare',
      name: 'Ambulatory Healthcare',
      icon: ShieldCheck,
      description: 'Tailored for independent dental practices, physical therapy, and local clinics.',
      starterPack: 'Includes HIPAA-compliant encrypted cloud vault, patient check-in safeguards, and automated backups.'
    }
  ];

  return (
    <div className="bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen">
      
      {/* Top Banner Announcement */}
      <div className="bg-[#0F172A] text-white px-4 py-2.5 text-xs font-bold text-center flex items-center justify-center space-x-2 border-b border-slate-800">
        <Sparkles className="w-4 h-4 text-teal-400" />
        <span>{t('announcement.text')}</span>
        <button 
          onClick={() => onNavigate('assessment')} 
          className="underline text-teal-300 hover:text-white ml-2 font-extrabold flex items-center"
        >
          {t('announcement.action')} <ChevronRight className="w-3.5 h-3.5 ml-0.5 inline" />
        </button>
      </div>

      {/* Hero Section (Professional Polish Dark Navy Canvas Card) */}
      <section className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F172A] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-teal-400 text-xs font-extrabold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>{t('hero.badge')}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                {t('hero.title_part1')} <span className="text-teal-400">{t('hero.title_highlight')}</span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
                {t('hero.subtitle')}
              </p>

              {/* Primary Call To Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={onStartAssessment}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-base transition-all shadow-md flex items-center justify-center space-x-2 active:scale-95"
                >
                  <FileCheck className="w-5 h-5" />
                  <span>{t('hero.cta_scan')}</span>
                  <ArrowRight className="w-5 h-5 ml-1" />
                </button>

                <button
                  onClick={() => onNavigate('copilot')}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-base border border-slate-700 flex items-center justify-center space-x-2 transition-all"
                >
                  <Sparkles className="w-5 h-5 text-teal-400" />
                  <span>{t('nav.copilot')}</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800 text-left">
                <div>
                  <div className="text-xl font-black text-white">{t('stat1.value')}</div>
                  <div className="text-xs text-slate-400 font-medium">{t('stat1.label')}</div>
                </div>
                <div>
                  <div className="text-xl font-black text-teal-400">{t('stat2.value')}</div>
                  <div className="text-xs text-slate-400 font-medium">{t('stat2.label')}</div>
                </div>
                <div>
                  <div className="text-xl font-black text-white">{t('stat3.value')}</div>
                  <div className="text-xs text-slate-400 font-medium">{t('stat3.label')}</div>
                </div>
              </div>
            </div>

            {/* Hero Right: Interactive ROI Calculator */}
            <div className="lg:col-span-5">
              <div className="bg-[#1E293B] border border-slate-700/80 rounded-2xl p-6 shadow-2xl relative overflow-hidden text-white space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-700">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{t('calc.title')}</h3>
                      <p className="text-xs text-slate-400">{t('calc.subtitle')}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 bg-teal-400 text-[#0F172A] text-[10px] font-black uppercase rounded">
                    Live
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Employee Slider */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-2">
                      <span className="text-slate-300">{t('calc.employees')}:</span>
                      <span className="text-teal-400 font-bold">{employeeCount}</span>
                    </div>
                    <input 
                      type="range" 
                      min="5" 
                      max="150" 
                      value={employeeCount} 
                      onChange={(e) => setEmployeeCount(Number(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Locations Slider */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-2">
                      <span className="text-slate-300">{t('calc.locations')}:</span>
                      <span className="text-teal-400 font-bold">{locations}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="10" 
                      value={locations} 
                      onChange={(e) => setLocations(Number(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Outputs */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 grid grid-cols-2 gap-4 text-center">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">{t('calc.monthly_savings')}</span>
                      <span className="text-2xl font-black text-emerald-400">{formatCurrency(calculatedSavingsUSD)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">{t('calc.risk_reduction')}</span>
                      <span className="text-2xl font-black text-teal-400">{calculatedRiskReduction}%</span>
                    </div>
                  </div>

                  <button
                    onClick={onStartAssessment}
                    className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2"
                  >
                    <span>{t('calc.cta')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Key Pillars Section */}
      <section id="features-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest">End-to-End Operating System</span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
            {t('pillars.title')}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm font-medium">
            {t('pillars.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Pillar 1 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:border-teal-400 dark:hover:border-teal-500 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-900 flex items-center justify-center">
              <HardDrive className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('pillar1.title')}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {t('pillar1.desc')}
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:border-teal-400 dark:hover:border-teal-500 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-900 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('pillar2.title')}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {t('pillar2.desc')}
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:border-teal-400 dark:hover:border-teal-500 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-900 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('pillar3.title')}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {t('pillar3.desc')}
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:border-teal-400 dark:hover:border-teal-500 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-900 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('pillar4.title')}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {t('pillar4.desc')}
            </p>
          </div>

        </div>
      </section>

      {/* Industry Starter Packs */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400">Tailored Workflows</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">{t('industry.title')}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">{t('industry.subtitle')}</p>
        </div>

        {/* Industry Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {industries.map((ind) => {
            const Icon = ind.icon;
            const isSelected = activeIndustry === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveIndustry(ind.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
                  isSelected
                    ? 'bg-teal-500 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Box */}
        {(() => {
          const selected = industries.find(i => i.id === activeIndustry) || industries[0];
          const Icon = selected.icon;
          return (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-900">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selected.name} Starter Pack</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{selected.description}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 font-medium bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-teal-700 dark:text-teal-300 font-bold">Included: </span>
                  {selected.starterPack}
                </p>
              </div>

              <button
                onClick={onStartAssessment}
                className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs uppercase tracking-wider transition-all whitespace-nowrap shadow-sm"
              >
                {t('announcement.action')}
              </button>
            </div>
          );
        })()}
      </section>

      {/* Customer Spotlight: Valley Fresh Market */}
      <section id="case-study-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>SMB Case Study</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {t('case.title')}
              </h3>

              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-medium">
                {t('case.quote')}
              </p>

              <div className="flex items-center space-x-4 pt-2">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
                  alt="Marcus Vance"
                  className="w-12 h-12 rounded-full border-2 border-teal-500 object-cover"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{t('case.author')}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t('case.subtitle')}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-50 dark:bg-slate-800/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <h4 className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Results</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-600 dark:text-slate-300">Data Transferred:</span>
                  <span className="font-bold text-teal-700 dark:text-teal-300">240 GB (Zero Data Loss)</span>
                </div>
                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-600 dark:text-slate-300">Annual Savings:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(2160)} / yr</span>
                </div>
              </div>
              <button
                onClick={() => onNavigate('dashboard')}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs"
              >
                {t('common.explore')}
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Why CloudBridge Wins for American SMBs</h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">Compare traditional local servers vs complex enterprise cloud vs CloudBridge.</p>
        </div>

        <div className="overflow-x-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
          <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 uppercase font-extrabold">
              <tr>
                <th className="p-4">Feature</th>
                <th className="p-4 text-slate-500 dark:text-slate-400">Traditional On-Site Server</th>
                <th className="p-4 text-slate-500 dark:text-slate-400">Generic AWS / Azure</th>
                <th className="p-4 text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 border-x border-teal-200 dark:border-teal-800">CloudBridge SMB OS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Setup Complexity</td>
                <td className="p-4 text-rose-600 dark:text-rose-400">High (Need local technician)</td>
                <td className="p-4 text-amber-600 dark:text-amber-400">Requires certified cloud engineer</td>
                <td className="p-4 font-bold text-teal-700 dark:text-teal-300 bg-teal-50/50 dark:bg-teal-950/30 border-x border-teal-200 dark:border-teal-800">1-Click Guided Wizards</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Ransomware Protection</td>
                <td className="p-4 text-rose-600 dark:text-rose-400">Vulnerable to USB/local malware</td>
                <td className="p-4 text-slate-600 dark:text-slate-400">Requires custom IAM rules setup</td>
                <td className="p-4 font-bold text-teal-700 dark:text-teal-300 bg-teal-50/50 dark:bg-teal-950/30 border-x border-teal-200 dark:border-teal-800">Immutable WORM Cloud Vault</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Language & Interface</td>
                <td className="p-4 text-slate-500 dark:text-slate-400">Technical IT terms</td>
                <td className="p-4 text-rose-600 dark:text-rose-400">Complex developer consoles</td>
                <td className="p-4 font-bold text-teal-700 dark:text-teal-300 bg-teal-50/50 dark:bg-teal-950/30 border-x border-teal-200 dark:border-teal-800">100% Non-Technical Business Language</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Pricing Predictability</td>
                <td className="p-4 text-rose-600 dark:text-rose-400">High upfront hardware ($3k-$5k)</td>
                <td className="p-4 text-amber-600 dark:text-amber-400">Unpredictable per-gigabyte bills</td>
                <td className="p-4 font-bold text-teal-700 dark:text-teal-300 bg-teal-50/50 dark:bg-teal-950/30 border-x border-teal-200 dark:border-teal-800">Transparent Flat Monthly Subscription</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-slate-900 dark:text-white">Retail / POS Compliance</td>
                <td className="p-4 text-rose-600 dark:text-rose-400">Manual paper questionnaires</td>
                <td className="p-4 text-slate-500 dark:text-slate-400">DIY security policies</td>
                <td className="p-4 font-bold text-teal-700 dark:text-teal-300 bg-teal-50/50 dark:bg-teal-950/30 border-x border-teal-200 dark:border-teal-800">PCI-DSS Light Automated Shield</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-16 bg-[#0F172A] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 text-xs font-bold border border-slate-700">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>Ready in under 3 minutes</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Take Your First Step to a Secure Cloud Business Today
          </h2>
          <p className="text-slate-300 text-base max-w-2xl mx-auto font-medium">
            Run your free digital readiness assessment, view your instant score, and see how simple cloud adoption can be.
          </p>
          <div className="pt-2">
            <button
              onClick={onStartAssessment}
              className="px-10 py-5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-base transition-all shadow-lg inline-flex items-center space-x-3 active:scale-95"
            >
              <span>Start Free Assessment Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-teal-500 flex items-center justify-center text-white font-black text-xs">
              CB
            </div>
            <span className="font-bold text-slate-800 dark:text-slate-200">CloudBridge Inc.</span>
            <span>— Simple Cloud Adoption for American Small Businesses</span>
          </div>
          <div className="flex space-x-6">
            <button onClick={() => onNavigate('landing')} className="hover:text-slate-800 dark:hover:text-slate-200 font-medium">Overview</button>
            <button onClick={() => onNavigate('assessment')} className="hover:text-slate-800 dark:hover:text-slate-200 font-medium">Free Scan</button>
            <button onClick={() => onNavigate('billing')} className="hover:text-slate-800 dark:hover:text-slate-200 font-medium">Pricing</button>
            <button onClick={() => onNavigate('partner')} className="hover:text-slate-800 dark:hover:text-slate-200 font-medium">MSP Partners</button>
          </div>
        </div>
      </footer>

    </div>
  );
};
