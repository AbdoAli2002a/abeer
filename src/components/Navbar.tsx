import React from 'react';
import { TabType } from '../types';
import { Sparkles, Layers, Cpu, BookOpen, Compass, FileText, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenTeacher: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenTeacher }) => {
  const navItems: { id: TabType; label: string; icon: any }[] = [
    { id: 'home', label: 'لوحة الاستكشاف', icon: Compass },
    { id: 'directory', label: 'دليل المصادر الشامل', icon: Layers },
    { id: 'simulator', label: 'المختبر التفاعلي (محاكاة)', icon: Cpu },
    { id: 'optimizer', label: 'مطور المطالبات الذكي', icon: Sparkles },
    { id: 'roadmaps', label: 'المسارات التعليمية', icon: BookOpen },
    { id: 'prompts', label: 'مكتبة القوالب', icon: FileText },
  ];

  return (
    <header className="sticky top-0 flex items-center justify-between px-6 lg:px-8 h-16 bg-white border-b border-slate-200 shadow-sm z-30">
      {/* Brand Logo & Title */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-md shadow-indigo-100">
          AI
        </div>
        <div>
          <h1 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight leading-none">
            أكاديمية المبدع التوليدي
          </h1>
          <span className="text-[11px] font-semibold text-indigo-600 block mt-1">
            GenAI Creative & Prompting Hub
          </span>
        </div>
      </div>

      {/* Navigation Links (Desktop) */}
      <nav className="hidden xl:flex items-center gap-1 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                isActive
                  ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenTeacher}
          className="flex items-center gap-2 px-3.5 py-2 bg-amber-50 hover:bg-amber-100/80 text-amber-800 border border-amber-200/80 rounded-lg text-xs md:text-sm font-bold transition-colors"
        >
          <HelpCircle className="w-4 h-4 text-amber-600 animate-bounce" />
          <span>اسأل الأستاذ توليدو (AI)</span>
        </button>

        <button
          onClick={() => setActiveTab('simulator')}
          className="hidden sm:flex px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs md:text-sm font-bold shadow-sm transition-colors"
        >
          ابدأ المحاكاة الآن
        </button>
      </div>
    </header>
  );
};
