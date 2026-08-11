import React, { useState } from 'react';
import { AssessmentResult, ViewType } from '../types';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { 
  CheckCircle2, 
  ShieldAlert, 
  ArrowRight, 
  Download, 
  Send, 
  Sparkles, 
  LayoutDashboard, 
  ArrowRightLeft,
  X,
  FileCheck2,
  Award
} from 'lucide-react';

interface AssessmentResultsProps {
  result: AssessmentResult;
  onNavigate: (view: ViewType) => void;
}

export const AssessmentResults: React.FC<AssessmentResultsProps> = ({ result, onNavigate }) => {
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('marcus@valleyfreshmarket.com');
  const [emailSentSuccess, setEmailSentSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Format data for Recharts Radar Chart
  const radarData = [
    { subject: 'Security', score: result.categoryScores.security || 55, fullMark: 100 },
    { subject: 'Cost', score: result.categoryScores.cost || 65, fullMark: 100 },
    { subject: 'Compliance', score: result.categoryScores.compliance || 40, fullMark: 100 },
    { subject: 'Collaboration', score: result.categoryScores.collaboration || 75, fullMark: 100 },
    { subject: 'Backup', score: result.categoryScores.backup || 60, fullMark: 100 },
    { subject: 'Mobility', score: result.categoryScores.mobility || 75, fullMark: 100 },
  ];

  const handleSendReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    try {
      await fetch('/api/report/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput,
          companyName: 'Valley Fresh Market',
          score: result.overallScore
        })
      });
      setEmailSentSuccess(true);
      setTimeout(() => {
        setEmailModalOpen(false);
        setEmailSentSuccess(false);
      }, 2500);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Top Banner & Header (Professional Polish Dark Navy Header Card) */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md text-white">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-teal-400" />
            <span>Digital Scan Complete • {result.completedAt}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Your Cloud Adoption Maturity Score</h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Personalized roadmap generated for <strong className="text-white">Valley Fresh Market</strong> based on 6 core dimensions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setEmailModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-teal-300 font-bold text-xs border border-slate-700 flex items-center space-x-2 transition-all shadow-xs"
          >
            <Download className="w-4 h-4 text-teal-400" />
            <span>Email Full Report</span>
          </button>

          <button
            onClick={() => onNavigate('migration')}
            className="px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-black text-xs flex items-center space-x-2 shadow-xs transition-all"
          >
            <ArrowRightLeft className="w-4 h-4" />
            <span>Launch Migration Engine</span>
          </button>
        </div>
      </div>

      {/* Main Score Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Score Ring & Tier Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden shadow-sm">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Overall Maturity Score</div>
          
          {/* Circular Score Badge */}
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="68"
                stroke="currentColor"
                strokeWidth="12"
                className="text-slate-100"
                fill="transparent"
              />
              <circle
                cx="80"
                cy="80"
                r="68"
                stroke="currentColor"
                strokeWidth="12"
                className="text-teal-500 transition-all duration-1000"
                strokeDasharray={427}
                strokeDashoffset={427 - (427 * result.overallScore) / 100}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-black text-slate-900">{result.overallScore}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">out of 100</span>
            </div>
          </div>

          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs font-extrabold">
              {result.maturityTier}
            </div>
            <p className="text-xs text-slate-500 font-medium mt-2 max-w-xs leading-relaxed">
              Your business has active digital tools but lacks unified cloud security, automated backups, and PCI payment isolation.
            </p>
          </div>
        </div>

        {/* Radar Chart Card */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-bold text-slate-900">6-Dimension Maturity Radar</h3>
            <span className="text-xs text-slate-500 font-medium">Target Benchmark: 85+</span>
          </div>

          <div className="w-full h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" stroke="#64748b" tick={{ fill: '#334155', fontSize: 11, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                <Radar
                  name="Maturity Score"
                  dataKey="score"
                  stroke="#0d9488"
                  fill="#14b8a6"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Key Risks & Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Identified Risks */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center space-x-2 text-rose-600">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900">Top Identified Gaps & Risks</h3>
          </div>

          <div className="space-y-3">
            {result.keyRisks.map((risk, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3 text-xs text-slate-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                <span>{risk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Action Plan */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Recommended Step-by-Step Roadmap</h3>
            <span className="text-xs text-teal-700 font-bold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">Priority Action Items</span>
          </div>

          <div className="space-y-3">
            {result.recommendedSteps.map((step, idx) => (
              <div key={step.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900">{idx + 1}. {step.title}</span>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-teal-100 text-teal-800 border border-teal-300">
                      {step.effort}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                      Impact: {step.impact}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-medium">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs flex items-center space-x-2 shadow-xs"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Go to Active Dashboard</span>
            </button>
          </div>
        </div>

      </div>

      {/* Email Report Lead Capture Modal */}
      {emailModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-md w-full relative shadow-xl space-y-4">
            <button
              onClick={() => setEmailModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-teal-50 text-teal-600 border border-teal-200">
                <Send className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Email Custom Report</h3>
                <p className="text-xs text-slate-500 font-medium">Receive full assessment analysis & PDF export</p>
              </div>
            </div>

            {emailSentSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold text-center flex items-center justify-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Report successfully emailed to {emailInput}!</span>
              </div>
            ) : (
              <form onSubmit={handleSendReport} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Company / Business Name</label>
                  <input
                    type="text"
                    defaultValue="Valley Fresh Market"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:border-teal-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Owner Email Address</label>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:border-teal-500 outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-xs"
                >
                  {isSending ? (
                    <span>Generating Report...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Report PDF Now</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
