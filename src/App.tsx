import React, { useState } from 'react';
import { TabType } from './types';
import { Navbar } from './components/Navbar';
import { HomeDashboard } from './components/HomeDashboard';
import { ResourceDirectory } from './components/ResourceDirectory';
import { DiffusionSimulator } from './components/DiffusionSimulator';
import { PromptOptimizer } from './components/PromptOptimizer';
import { LearningRoadmaps } from './components/LearningRoadmaps';
import { PromptLibrary } from './components/PromptLibrary';
import { TeacherModal } from './components/TeacherModal';
import { Sparkles, Layers, Cpu, Wand2, BookOpen, FileText, ArrowUp, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isTeacherOpen, setIsTeacherOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Top Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenTeacher={() => setIsTeacherOpen(true)}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 pt-6">
        {activeTab === 'home' && (
          <HomeDashboard
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenTeacher={() => setIsTeacherOpen(true)}
          />
        )}

        {activeTab === 'directory' && (
          <ResourceDirectory
            onSelectResource={() => {
              setActiveTab('simulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'simulator' && <DiffusionSimulator />}

        {activeTab === 'optimizer' && <PromptOptimizer />}

        {activeTab === 'roadmaps' && (
          <LearningRoadmaps
            onGoSimulator={() => {
              setActiveTab('simulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'prompts' && <PromptLibrary />}
      </main>

      {/* Mobile Navigation Bar Bottom */}
      <div className="xl:hidden sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2 flex items-center justify-around z-30 shadow-lg">
        {[
          { id: 'home', label: 'الرئيسية', icon: Sparkles },
          { id: 'directory', label: 'المصادر', icon: Layers },
          { id: 'simulator', label: 'المحاكاة', icon: Cpu },
          { id: 'optimizer', label: 'المطوّر', icon: Wand2 },
          { id: 'roadmaps', label: 'المسارات', icon: BookOpen },
          { id: 'prompts', label: 'القوالب', icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as TabType);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center gap-1 p-1.5 px-2 rounded-xl transition-all ${
                isActive ? 'text-indigo-600 font-black scale-105' : 'text-slate-400 font-semibold hover:text-slate-700'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
              <span className="text-[10px]">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-white font-black text-xs">
              AI
            </div>
            <span>أكاديمية المبدع التوليدي - GenAI Creative Hub</span>
          </div>

          <p className="flex items-center justify-center gap-1">
            <span>تم التطوير بشغف لتمكين صناع المحتوى والمصممين في العالم العربي</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
          </p>

          <div className="flex items-center gap-4 text-slate-600 font-bold">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-indigo-600 flex items-center gap-1">
              <span>للأعلى</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Teacher Modal */}
      <TeacherModal isOpen={isTeacherOpen} onClose={() => setIsTeacherOpen(false)} />
    </div>
  );
}
