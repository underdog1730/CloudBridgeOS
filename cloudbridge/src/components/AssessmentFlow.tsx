import React, { useState } from 'react';
import { AssessmentQuestion, AssessmentResult } from '../types';
import { sampleAssessmentQuestions } from '../data/sampleData';
import { 
  FileCheck2, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck, 
  DollarSign, 
  Lock, 
  Users, 
  HardDrive, 
  Smartphone,
  Sparkles
} from 'lucide-react';

interface AssessmentFlowProps {
  onComplete: (results: AssessmentResult) => void;
  onCancel: () => void;
}

export const AssessmentFlow: React.FC<AssessmentFlowProps> = ({ onComplete, onCancel }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [companyDetails, setCompanyDetails] = useState({
    name: 'Valley Fresh Market',
    industry: 'Food Retail & Independent Grocery',
    email: 'marcus@valleyfreshmarket.com'
  });

  const questions: AssessmentQuestion[] = sampleAssessmentQuestions;
  const currentQ = questions[currentStep];

  const handleSelectOption = (score: number) => {
    setAnswers(prev => ({ ...prev, [currentQ.id]: score }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Calculate results
      finishAssessment();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const finishAssessment = () => {
    // Calculate category breakdown
    const scores = Object.values(answers) as number[];
    const total = scores.reduce((a, b) => a + b, 0);
    const avgScore = Math.round(total / (questions.length || 1));

    const categoryScores: Record<string, number> = {
      security: answers['q1'] ?? 55,
      cost: answers['q2'] ?? 65,
      compliance: answers['q3'] ?? 40,
      collaboration: answers['q4'] ?? 75,
      backup: answers['q5'] ?? 60,
      mobility: answers['q6'] ?? 75
    };

    let maturityTier: AssessmentResult['maturityTier'] = 'Silver - Emerging Cloud';
    if (avgScore < 40) maturityTier = 'Bronze - Local Legacy';
    else if (avgScore >= 75 && avgScore < 90) maturityTier = 'Gold - Secure Cloud';
    else if (avgScore >= 90) maturityTier = 'Platinum - Cloud Native Leader';

    const result: AssessmentResult = {
      overallScore: avgScore,
      maturityTier,
      categoryScores,
      keyRisks: [
        'Payment Terminal Wi-Fi lacks isolated PCI-DSS compliance shield',
        'Back-office NAS files do not have immutable off-site cloud backups',
        'Staff using shared passwords without Multi-Factor Authentication',
        'Paying for redundant cloud storage software'
      ],
      recommendedSteps: [
        {
          id: 's1',
          title: 'Activate PCI-DSS Light Shield',
          category: 'Compliance',
          impact: 'High',
          effort: 'Quick Win',
          description: 'Isolate Clover / Toast card terminal Wi-Fi from customer networks.'
        },
        {
          id: 's2',
          title: 'Migrate Store NAS Files to Encrypted Cloud Vault',
          category: 'Security',
          impact: 'High',
          effort: '1-2 Days',
          description: 'Safeguard inventory spreadsheets and food safety logs in 1-click.'
        },
        {
          id: 's3',
          title: 'Enforce Mandatory MFA for Shift Managers',
          category: 'Security',
          impact: 'High',
          effort: 'Quick Win',
          description: 'Require SMS or authenticator codes on shift schedules and payroll.'
        }
      ],
      completedAt: new Date().toISOString().split('T')[0]
    };

    onComplete(result);
  };

  const categoryIcons: Record<string, any> = {
    security: ShieldCheck,
    cost: DollarSign,
    compliance: Lock,
    collaboration: Users,
    backup: HardDrive,
    mobility: Smartphone
  };

  const CategoryIcon = categoryIcons[currentQ.category] || ShieldCheck;
  const isSelected = answers[currentQ.id] !== undefined;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-900">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">Digital Readiness Scan</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Step {currentStep + 1} of {questions.length} • Business Language Assessment</p>
          </div>
        </div>

        <button 
          onClick={onCancel}
          className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-2xs transition-all"
        >
          Save & Exit
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold mb-2">
          <span className="uppercase tracking-wider text-teal-700 dark:text-teal-400 font-extrabold">Progress: {Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
          <span>Question {currentStep + 1} of {questions.length}</span>
        </div>
        <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-teal-500 transition-all duration-300"
            style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm relative">
        
        {/* Category Tag */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold mb-4 uppercase tracking-wider">
          <CategoryIcon className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          <span>Dimension: {currentQ.category}</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-2 leading-snug">
          {currentQ.questionText}
        </h2>
        
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 flex items-center space-x-1 font-medium">
          <HelpCircle className="w-4 h-4 text-slate-400 inline mr-1" />
          <span>{currentQ.description}</span>
        </p>

        {/* Options List */}
        <div className="space-y-3 mb-8">
          {currentQ.options.map((opt, idx) => {
            const selected = answers[currentQ.id] === opt.score;
            return (
              <div
                key={idx}
                onClick={() => handleSelectOption(opt.score)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start space-x-3 ${
                  selected
                    ? 'bg-teal-50/80 dark:bg-teal-950/40 border-teal-500 text-slate-900 dark:text-white ring-2 ring-teal-500/20 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-100/50 dark:hover:bg-slate-800'
                }`}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  selected ? 'border-teal-500 bg-teal-500 text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                }`}>
                  {selected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{opt.label}</span>
                    {opt.badgeText && (
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                        opt.score >= 80 ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' :
                        opt.score >= 50 ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800' :
                        'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                      }`}>
                        {opt.badgeText}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              currentStep === 0
                ? 'opacity-30 cursor-not-allowed text-slate-400'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Question</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!isSelected}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-xs font-extrabold transition-all uppercase tracking-wider ${
              isSelected
                ? 'bg-teal-500 hover:bg-teal-600 text-white shadow-xs active:scale-95'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
            }`}
          >
            <span>{currentStep === questions.length - 1 ? 'Calculate Score' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Info Tip */}
      <div className="mt-6 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-3 shadow-2xs font-medium">
        <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
        <span>Your responses are evaluated instantly using CloudBridge B2B Cloud Maturity benchmarking algorithms.</span>
      </div>

    </div>
  );
};
