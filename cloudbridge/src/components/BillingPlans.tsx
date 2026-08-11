import React, { useState } from 'react';
import { UserProfile, ViewType } from '../types';
import { useI18n } from '../context/I18nContext';
import { 
  CreditCard, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Download, 
  ShieldCheck, 
  Building2, 
  Zap, 
  Users
} from 'lucide-react';

interface BillingPlansProps {
  user: UserProfile;
  onNavigate: (view: ViewType) => void;
}

export const BillingPlans: React.FC<BillingPlansProps> = ({ user, onNavigate }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [activePlan, setActivePlan] = useState<'starter' | 'growth' | 'scale'>('growth');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const { formatCurrency, currency } = useI18n();

  const plans = [
    {
      id: 'starter',
      name: 'Starter Plan',
      priceMonthly: 49,
      priceAnnual: 39,
      description: 'Ideal for single-location small shops & local contractors.',
      features: [
        'Single store location support',
        'Up to 10 store employees',
        'Back-office file cloud vault (100 GB)',
        'Basic cloud readiness scan & report',
        'Standard email support'
      ]
    },
    {
      id: 'growth',
      name: 'Growth Plan',
      isPopular: true,
      priceMonthly: 149,
      priceAnnual: 119,
      description: 'Built for multi-location grocery stores, restaurants & trades.',
      features: [
        'Up to 3 store locations',
        'Up to 50 store employees',
        'Pre-secured cloud vault (500 GB)',
        'Clover / Toast POS Wi-Fi shield',
        'PCI-DSS light automated compliance',
        'Food Retail Cloud Essentials track',
        'AI Co-Pilot 24/7 support'
      ]
    },
    {
      id: 'scale',
      name: 'Scale Plan',
      priceMonthly: 399,
      priceAnnual: 319,
      description: 'For regional franchise networks & ambulatory health practices.',
      features: [
        'Unlimited store locations',
        'Unlimited employees & shift leads',
        '2 TB high-performance cloud vault',
        'HIPAA & PCI-DSS full compliance shields',
        'White-Label MSP partner access',
        'Dedicated 1-on-1 cloud engineer'
      ]
    }
  ];

  const invoices = [
    { id: 'inv_104', date: 'Aug 01, 2026', amountUSD: 149, plan: 'Growth Plan (Monthly)', status: 'Paid' },
    { id: 'inv_103', date: 'Jul 01, 2026', amountUSD: 149, plan: 'Growth Plan (Monthly)', status: 'Paid' },
    { id: 'inv_102', date: 'Jun 01, 2026', amountUSD: 149, plan: 'Growth Plan (Monthly)', status: 'Paid' }
  ];

  const handleSelectPlan = (planId: 'starter' | 'growth' | 'scale') => {
    setActivePlan(planId);
    setCheckoutSuccess(true);
    setTimeout(() => setCheckoutSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Header Card */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md text-white">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <CreditCard className="w-4 h-4 text-teal-400" />
            <span>International Stripe-Ready Billing ({currency})</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Subscription Plans & Billing</h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Simple flat-rate pricing with zero surprise bandwidth charges or hidden fees.
          </p>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs font-bold">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-lg transition-all ${
              billingCycle === 'monthly' ? 'bg-teal-500 text-slate-950 font-black shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-1 ${
              billingCycle === 'annual' ? 'bg-teal-500 text-slate-950 font-black shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Annual</span>
            <span className="px-1.5 py-0.2 bg-emerald-400 text-slate-950 rounded text-[9px] uppercase font-black">20% Off</span>
          </button>
        </div>
      </div>

      {checkoutSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold text-center flex items-center justify-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>Plan updated successfully! Your store cloud environment has been re-configured in Stripe.</span>
        </div>
      )}

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const priceUSD = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;
          const isCurrent = activePlan === plan.id;
          return (
            <div
              key={plan.id}
              className={`bg-white dark:bg-slate-900 border rounded-2xl p-6 flex flex-col justify-between relative transition-all shadow-sm ${
                plan.isPopular
                  ? 'border-teal-500 ring-2 ring-teal-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-teal-500 text-slate-950 rounded-full text-[10px] font-black uppercase tracking-wider shadow-xs">
                  Most Popular
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">{plan.description}</p>
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">{formatCurrency(priceUSD)}</span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">/ month</span>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-200/80 dark:border-slate-800">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => handleSelectPlan(plan.id as any)}
                  className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
                    isCurrent
                      ? 'bg-slate-100 dark:bg-slate-800 text-teal-800 dark:text-teal-300 border border-teal-300 dark:border-teal-700'
                      : 'bg-teal-500 hover:bg-teal-600 text-white shadow-xs active:scale-95'
                  }`}
                >
                  {isCurrent ? 'Active Plan' : `Switch to ${plan.name}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Invoice History Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Invoice & Payment History</h3>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Stripe Payment Gateway Sync</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 uppercase font-bold text-[10px] border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-3">Invoice ID</th>
                <th className="p-3">Date</th>
                <th className="p-3">Plan</th>
                <th className="p-3">Amount ({currency})</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">{inv.id}</td>
                  <td className="p-3 text-slate-500 dark:text-slate-400">{inv.date}</td>
                  <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{inv.plan}</td>
                  <td className="p-3 font-extrabold text-slate-900 dark:text-white">{formatCurrency(inv.amountUSD)}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300/80 dark:border-emerald-800">
                      {inv.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 inline-flex items-center space-x-1 transition-all">
                      <Download className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

