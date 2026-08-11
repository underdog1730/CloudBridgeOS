import React, { useState } from 'react';
import { Course, ViewType } from '../types';
import { sampleCourses } from '../data/sampleData';
import { 
  GraduationCap, 
  CheckCircle2, 
  Play, 
  Award, 
  Sparkles, 
  FileCheck2, 
  HelpCircle,
  X,
  ChevronRight
} from 'lucide-react';

interface LearningHubProps {
  onNavigate: (view: ViewType) => void;
}

export const LearningHub: React.FC<LearningHubProps> = () => {
  const [courses, setCourses] = useState<Course[]>(sampleCourses);
  const [activeCourseId, setActiveCourseId] = useState<string>('course_food_retail');
  const [activeModuleId, setActiveModuleId] = useState<string>('mod_1');
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);

  const selectedCourse = courses.find(c => c.id === activeCourseId) || courses[0];
  const selectedModule = selectedCourse.modules.find(m => m.id === activeModuleId) || selectedCourse.modules[0];

  const handleSelectQuizOption = (idx: number) => {
    setSelectedOption(idx);
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    // Mark module completed
    setCourses(prev => prev.map(c => {
      if (c.id === selectedCourse.id) {
        const updatedModules = c.modules.map(m => m.id === selectedModule.id ? { ...m, completed: true } : m);
        const completedCount = updatedModules.filter(m => m.completed).length;
        const progress = Math.round((completedCount / updatedModules.length) * 100);
        return {
          ...c,
          modules: updatedModules,
          progressPercent: progress,
          completed: progress === 100
        };
      }
      return c;
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      
      {/* Header (Professional Polish Navy Header Card) */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md text-white">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 text-teal-300 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4 text-teal-400" />
            <span>Role-Based Change Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Learning & Change Hub</h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Bite-sized 5-minute training modules for store owners, shift managers, and cashier staff.
          </p>
        </div>

        <button
          onClick={() => setCertificateModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs flex items-center space-x-2 shadow-sm transition-all"
        >
          <Award className="w-4 h-4" />
          <span>Generate Official Certificate</span>
        </button>
      </div>

      {/* Main Course Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Course Selector */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Available Tracks</h3>

          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => {
                setActiveCourseId(course.id);
                setActiveModuleId(course.modules[0].id);
              }}
              className={`p-5 rounded-2xl border cursor-pointer transition-all space-y-3 ${
                course.id === activeCourseId
                  ? 'bg-white border-teal-500 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[10px] font-extrabold uppercase border border-teal-200">
                  {course.category}
                </span>
                <span className="text-xs text-slate-500 font-medium">{course.durationMinutes} mins total</span>
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900">{course.title}</h4>
                <p className="text-xs text-slate-600 line-clamp-2 mt-1 font-medium">{course.description}</p>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                  <span>Track Progress</span>
                  <span className="font-bold text-teal-700">{course.progressPercent}%</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-teal-500 h-full rounded-full" style={{ width: `${course.progressPercent}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Active Course Player & Modules */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">{selectedCourse.category}</span>
            <h2 className="text-xl font-black text-slate-900 mt-1">{selectedCourse.title}</h2>
          </div>

          {/* Video / Interactive Summary Card */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4 relative">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">{selectedModule.title}</span>
              <span className="text-[11px] text-slate-500">{selectedModule.durationMinutes} mins</span>
            </div>

            <div className="aspect-video bg-[#0F172A] rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden group">
              <div className="w-16 h-16 rounded-full bg-teal-500/20 border border-teal-400 text-teal-300 flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
                <Play className="w-8 h-8 ml-1 text-teal-400" />
              </div>
              <div className="absolute bottom-3 left-3 px-3 py-1 bg-slate-900/80 rounded-lg text-[10px] text-slate-300 font-mono">
                Video Lesson • Food Retail Cloud Essentials
              </div>
            </div>

            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              {selectedModule.summary}
            </p>

            {selectedModule.quiz && (
              <div className="pt-2">
                <button
                  onClick={() => {
                    setQuizModalOpen(true);
                    setSelectedOption(null);
                    setQuizSubmitted(false);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs flex items-center space-x-2 shadow-xs transition-all"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Take Lesson Quiz</span>
                </button>
              </div>
            )}
          </div>

          {/* Module List */}
          <div className="space-y-2">
            <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">Track Modules</h4>
            {selectedCourse.modules.map((mod, idx) => (
              <div
                key={mod.id}
                onClick={() => setActiveModuleId(mod.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  mod.id === activeModuleId
                    ? 'bg-teal-50/80 border-teal-500 text-slate-900 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-extrabold text-teal-600">0{idx + 1}</span>
                  <span className="text-xs font-bold text-slate-900">{mod.title}</span>
                </div>
                {mod.completed && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Quiz Modal */}
      {quizModalOpen && selectedModule.quiz && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-bold text-slate-900">Lesson Knowledge Check</h3>
              <button onClick={() => setQuizModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm font-bold text-slate-900">{selectedModule.quiz.question}</p>

            <div className="space-y-2">
              {selectedModule.quiz.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === selectedModule.quiz?.correctIndex;
                return (
                  <div
                    key={idx}
                    onClick={() => !quizSubmitted && handleSelectQuizOption(idx)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                      quizSubmitted && isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold' :
                      quizSubmitted && isSelected && !isCorrect ? 'bg-rose-50 border-rose-500 text-rose-800 font-bold' :
                      isSelected ? 'bg-teal-50 border-teal-500 text-slate-900 font-bold' :
                      'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt}
                  </div>
                );
              })}
            </div>

            {quizSubmitted ? (
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold text-center">
                Quiz Passed! Lesson marked completed.
              </div>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                disabled={selectedOption === null}
                className="w-full py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 disabled:opacity-50 text-white font-extrabold text-xs shadow-xs"
              >
                Submit Answer
              </button>
            )}
          </div>
        </div>
      )}

      {/* Official Certificate Generator Modal */}
      {certificateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-teal-500 rounded-3xl p-8 max-w-xl w-full text-center space-y-6 relative shadow-2xl">
            <button onClick={() => setCertificateModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-teal-50 border border-teal-200 text-teal-600 mx-auto flex items-center justify-center">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-600 block">Certificate of Completion</span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">Food Retail Cloud Adoption Essentials</h2>
              <p className="text-xs text-slate-500 font-medium mt-1">Issued by CloudBridge National SMB Academy</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <p className="text-slate-500 font-medium">This certifies that</p>
              <p className="text-lg font-black text-slate-900">Marcus Vance</p>
              <p className="text-slate-600">Owner at <strong className="text-slate-900">Valley Fresh Market</strong></p>
              <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                Has successfully mastered store cloud security, POS network isolation, and immutable cloud backups.
              </p>
            </div>

            <button
              onClick={() => window.print()}
              className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-sm"
            >
              Print Official Certificate PDF
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
