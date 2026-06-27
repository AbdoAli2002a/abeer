import React, { useState } from 'react';
import { PROMPTS_DATA } from '../data/prompts';
import { PromptTemplateItem } from '../types';
import { Copy, Check, Sparkles, Wand2, Filter, Layers, Lightbulb, Share2 } from 'lucide-react';

export const PromptLibrary: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [selectedModel, setSelectedModel] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'جميع القوالب' },
    { id: 'portraits', label: 'تصوير البورتريه والأشخاص' },
    { id: 'products', label: 'تصوير المنتجات الإعلانية' },
    { id: 'architecture', label: 'التصميم المعماري والديكور' },
    { id: 'copywriting', label: 'مقالات مدونات SEO' },
    { id: 'marketing', label: 'سيناريو ريلز وخطافات فيروسية' },
  ];

  const filtered = PROMPTS_DATA.filter((p) => {
    const matchesCat = selectedCat === 'all' || p.category === selectedCat;
    const matchesModel = selectedModel === 'all' || p.model === selectedModel;
    return matchesCat && matchesModel;
  });

  const handleCopy = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">
            <Layers className="w-4 h-4" /> مكتبة المطالبات الجاهزة (Prompt Vault)
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            قوالب مطالبات احترافية مجربة ومحسنة للنسخ الفوري
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed">
            مجموعة من الأوامر الإنجليزية والعربية فائقة الدقة لنماذج Midjourney و Flux و ChatGPT مع توضيح سر الإعدادات الخاصة بها.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> الأقسام:
          </span>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCat === c.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-slate-500">النموذج:</span>
          {['all', 'Midjourney v6', 'Flux.1', 'ChatGPT / Gemini'].map((m) => (
            <button
              key={m}
              onClick={() => setSelectedModel(m)}
              className={`px-2.5 py-1 rounded font-bold ${
                selectedModel === m ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {m === 'all' ? 'الكل' : m}
            </button>
          ))}
        </div>
      </div>

      {/* Prompts Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-6 pb-4 bg-slate-50/70 border-b border-slate-100 flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-mono text-xs font-bold rounded-md border border-indigo-100 inline-block mb-2">
                  {item.model}
                </span>
                <h3 className="font-black text-slate-900 text-base">{item.title}</h3>
              </div>
              <button
                onClick={() => handleCopy(item.promptEn, item.id)}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 flex-shrink-0 ${
                  copiedId === item.id
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-900 hover:bg-indigo-600 text-white shadow-sm'
                }`}
              >
                {copiedId === item.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === item.id ? 'تم النسخ' : 'نسخ المطالبة'}</span>
              </button>
            </div>

            {/* Prompt Content */}
            <div className="p-6 flex-1 space-y-4">
              <div className="p-4 bg-slate-950 rounded-xl text-indigo-200 font-mono text-xs leading-relaxed select-all border border-slate-800">
                {item.promptEn}
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-700">شرح اللقطة بالعربية:</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.promptAr}</p>
              </div>

              {/* Negative Prompt */}
              {item.negativePrompt && (
                <div className="p-3 bg-red-50/60 rounded-lg border border-red-100 text-[11px] text-red-800 font-mono">
                  <strong>Negative:</strong> {item.negativePrompt}
                </div>
              )}

              {/* Parameters Pills */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                {Object.entries(item.parameters).map(([k, v]) => (
                  <span key={k} className="px-2 py-0.5 bg-slate-100 rounded border border-slate-200">
                    {v}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Tip */}
            <div className="p-4 bg-amber-50/60 border-t border-amber-100 flex items-start gap-2.5 text-xs text-amber-900 font-medium">
              <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>{item.tips}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
