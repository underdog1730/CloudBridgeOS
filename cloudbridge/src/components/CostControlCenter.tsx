import React, { useState } from 'react';
import { FinOpsRecommendation, ViewType } from '../types';
import { sampleFinOpsRecommendations } from '../data/sampleData';
import { useI18n } from '../context/I18nContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  DollarSign, 
  TrendingDown, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Zap, 
  AlertCircle,
  Sliders
} from 'lucide-react';

interface CostControlCenterProps {
  onNavigate: (view: ViewType) => void;
}

export const CostControlCenter: React.FC<CostControlCenterProps> = () => {
  const [recommendations, setRecommendations] = useState<FinOpsRecommendation[]>(sampleFinOpsRecommendations);
  const { formatCurrency, currency } = useI18n();

  const costHistoryData = [
    { month: 'May', spend: 380 },
    { month: 'Jun', spend: 340 },
    { month: 'Jul', spend: 310 },
    { month: 'Aug (Current)', spend: 240 },
    { month: 'Sep (Est.)', spend: 180 },
    { month: 'Oct (Est.)', spend: 180 },
  ];

  const handleApplySavings = (id: string) => {
    setRecommendations(prev => prev.map(r => r.id === id ? { ...r, applied: true } : r));
  };

  const totalPotentialSavings = recommendations
    .filter(r => !r.applied)
    .reduce((sum, r) => sum + r.potentialSavingsMonthly, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Header Card */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md text-white">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span>FinOps & Multi-Currency Elasticity</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">FinOps & Cost Control Center</h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Real-time global spend overview with automated FinOps suggestions and 1-click subscription right-sizing in <span className="text-teal-300 font-bold">{currency}</span>.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 text-right shrink-0">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Available Monthly Savings</span>
          <span className="text-2xl font-extrabold text-emerald-400">{formatCurrency(totalPotentialSavings)} / mo</span>
        </div>
      </div>

      {/* Spending Trend Chart */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Monthly IT & Cloud Spend Trend</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Valley Fresh Market monthly bill reduction curve</p>
          </div>
          <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200/80 dark:border-emerald-800 flex items-center self-start sm:self-auto">
            <TrendingDown className="w-4 h-4 mr-1 text-emerald-600 dark:text-emerald-400" /> 36% Spend Cut Achieved
          </span>
        </div>

        <div className="w-full h-64 sm:h-72 pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={costHistoryData}>
              <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#f8fafc' }}
                formatter={(value: any) => [formatCurrency(Number(value)), 'Monthly Spend']}
              />
              <Area type="monotone" dataKey="spend" stroke="#059669" fill="#10b981" fillOpacity={0.15} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* FinOps Recommendations */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Smart FinOps Cost Optimization Rules</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Automated recommendations to eliminate waste and unused capacity.</p>
          </div>
          <span className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 font-bold">
            {recommendations.filter(r => !r.applied).length} Actionable
          </span>
        </div>

        <div className="space-y-3">
          {recommendations.map((rec) => (
            <div 
              key={rec.id}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                rec.applied 
                  ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 opacity-60' 
                  : 'bg-slate-50/60 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-sm text-slate-900 dark:text-white">{rec.title}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300/80 dark:border-emerald-800">
                    Save {formatCurrency(rec.potentialSavingsMonthly)}/mo
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">{rec.description}</p>
              </div>

              {rec.applied ? (
                <span className="px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center space-x-1 shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Savings Applied</span>
                </span>
              ) : (
                <button
                  onClick={() => handleApplySavings(rec.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shrink-0 transition-all shadow-xs active:scale-95"
                >
                  Apply 1-Click Savings
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

