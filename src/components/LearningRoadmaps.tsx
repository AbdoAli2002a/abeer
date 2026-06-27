import React, { useState } from 'react';
import { ROADMAPS_DATA } from '../data/roadmaps';
import { LearningRoadmap, RoadmapStep } from '../types';
import { IconHelper } from './IconHelper';
import { CheckCircle2, Clock, BookOpen, ChevronDown, ChevronUp, Sparkles, Compass } from 'lucide-react';

interface LearningRoadmapsProps {
  onGoSimulator?: () => void;
}

export const LearningRoadmaps: React.FC<LearningRoadmapsProps> = ({ onGoSimulator }) => {
  const [activeRoadmap, setActiveRoadmap] = useState<string>(ROADMAPS_DATA[0].id);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [expandedStep, setExpandedStep] = useState<string | null>('img_step1');

  const currentRoadmap = ROADMAPS_DATA.find((r) => r.id === activeRoadmap) || ROADMAPS_DATA[0];

  const toggleStepComplete = (stepId: string) => {
    setCompletedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const getProgressPercentage = () => {
    const total = currentRoadmap.steps.length;
    const finished = currentRoadmap.steps.filter((s) => completedSteps[s.id]).length;
    return Math.round((finished / total) * 100);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">الخرائط والمسارات التعليمية المتدرجة</h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed">
            خطوات عملية واضحة لنقلك من مستوى الهواة إلى احتراف إنتاج المحتوى التوليدي، مع مهام تطبيقية في نهاية كل درس.
          </p>
        </div>
      </div>

      {/* Roadmaps Tabs Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ROADMAPS_DATA.map((roadmap) => {
          const isSelected = roadmap.id === activeRoadmap;
          return (
            <button
              key={roadmap.id}
              onClick={() => { setActiveRoadmap(roadmap.id); setExpandedStep(roadmap.steps[0]?.id || null); }}
              className={`p-6 rounded-2xl border text-right transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-lg'
                  : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-indigo-600'}`}>
                  <IconHelper name={roadmap.icon} className="w-5 h-5" />
                </div>
                <span className={`px-2.5 py-1 rounded text-xs font-bold ${isSelected ? 'bg-slate-800 text-indigo-300' : 'bg-slate-100 text-slate-600'}`}>
                  {roadmap.level}
                </span>
              </div>

              <div>
                <h3 className="font-black text-base mb-1">{roadmap.title}</h3>
                <p className={`text-xs leading-relaxed line-clamp-2 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                  {roadmap.subtitle}
                </p>
              </div>

              <div className={`flex items-center gap-1.5 text-xs font-semibold pt-2 border-t ${isSelected ? 'border-slate-800 text-indigo-300' : 'border-slate-100 text-slate-500'}`}>
                <Clock className="w-3.5 h-3.5" />
                <span>المدة المتوقعة: {roadmap.totalHours}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Roadmap View */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-8">
        {/* Roadmap Progress Bar */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-right">
            <h4 className="font-black text-slate-900 text-lg">نسبة إنجاز المسار: {getProgressPercentage()}%</h4>
            <p className="text-xs text-slate-500 font-bold">قم بتأشير الدرس كـ (مكتمل) بعد قراءة المفاهيم وتطبيق المهمة العمليّة</p>
          </div>
          <div className="w-full sm:w-64 bg-slate-200 h-3 rounded-full overflow-hidden border border-slate-300">
            <div className="bg-indigo-600 h-full transition-all duration-500" style={{ width: `${getProgressPercentage()}%` }}></div>
          </div>
        </div>

        {/* Steps Stepper Hierarchy */}
        <div className="space-y-4">
          {currentRoadmap.steps.map((step, idx) => {
            const isFinished = !!completedSteps[step.id];
            const isExpanded = expandedStep === step.id;

            return (
              <div
                key={step.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isFinished
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : isExpanded
                    ? 'bg-white border-indigo-300 shadow-md ring-2 ring-indigo-50'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Step Header */}
                <div
                  onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                  className="p-6 flex items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); toggleStepComplete(step.id); }}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all ${
                        isFinished ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 text-transparent hover:border-slate-400'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>

                    <div>
                      <h4 className={`font-black text-base ${isFinished ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                        {step.title}
                      </h4>
                      <span className="text-xs text-slate-400 font-semibold flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" /> {step.duration}
                      </span>
                    </div>
                  </div>

                  <div className="text-slate-400">
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-indigo-600" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>

                {/* Step Expanded Content */}
                {isExpanded && (
                  <div className="p-6 pt-0 border-t border-slate-100 mt-2 space-y-6 animate-fade-in text-xs md:text-sm">
                    <p className="text-slate-600 leading-relaxed pt-4 font-medium">{step.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Key Concepts */}
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                        <span className="font-black text-slate-800 block flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-indigo-600" /> المفاهيم المطلوب التركيز عليها:
                        </span>
                        <ul className="space-y-1 text-xs text-slate-600 font-mono">
                          {step.keyConcepts.map((c, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tools Learned */}
                      <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 space-y-2">
                        <span className="font-black text-indigo-950 block flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-indigo-600" /> أدوات ومراجع التطبيق:
                        </span>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {step.toolsLearned.map((t, i) => (
                            <span key={i} className="px-2.5 py-1 bg-white text-indigo-700 border border-indigo-200 rounded-lg text-xs font-bold shadow-2xs">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Practical Action Item Box */}
                    <div className="p-4 bg-amber-50 border border-amber-200/80 rounded-xl flex items-start gap-3 text-amber-900">
                      <Compass className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="font-black text-xs uppercase tracking-wider block text-amber-800">مهمة الدرس التطبيقية (Action Item)</span>
                        <p className="text-xs font-bold leading-relaxed">{step.actionItem}</p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => toggleStepComplete(step.id)}
                        className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all ${
                          isFinished
                            ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-200'
                        }`}
                      >
                        {isFinished ? 'إلغاء الإنجاز' : 'تم إنجاز الدرس والتطبيق ✓'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
