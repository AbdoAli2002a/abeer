import React, { useState } from 'react';
import { OptimizedPromptResponse } from '../types';
import { Sparkles, Wand2, Copy, Check, ArrowRight, Layers, AlertTriangle, Lightbulb, BookOpen } from 'lucide-react';

export const PromptOptimizer: React.FC = () => {
  const [userIdea, setUserIdea] = useState<string>('');
  const [targetModel, setTargetModel] = useState<string>('midjourney');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<OptimizedPromptResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const modelsList = [
    { id: 'midjourney', label: 'Midjourney v6.1 (صور واقعية وسينمائية)', type: 'image' },
    { id: 'flux', label: 'FLUX.1 (دقة كتابة النصوص داخل الصورة)', type: 'image' },
    { id: 'sd', label: 'Stable Diffusion XL (تحكم مخصص)', type: 'image' },
    { id: 'chatgpt', label: 'ChatGPT / Claude (كتابة محتوى ومقالات SEO)', type: 'content' },
    { id: 'copywriting', label: 'إعلانات تسويقية وسيناريو قصير', type: 'content' },
  ];

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userIdea.trim()) {
      setErrorMsg('الرجاء إدخال فكرتك أولاً في المربع أدناه');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    setResult(null);

    try {
      const res = await fetch('/api/optimize-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea: userIdea, targetType: targetModel }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'فشل الاتصال بمطور المطالبات');
      }

      setResult(data);
    } catch (err: any) {
      setErrorMsg(err.message || 'حدث خطأ أثناء الاتصال بالمساعد الذكي');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">
            <Wand2 className="w-4 h-4" /> مدرب هندسة المطالبات (Prompt Engineering)
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            مطور المطالبات التوليدي مع التحليل التعليمي (AI Explainer)
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-3xl leading-relaxed">
            اكتب فكرتك البسيطة بالعربية وسيقوم الذكاء الاصطناعي بتحويلها إلى "مطالبة احترافية فائقة الدقة" باللغة المعتمدة، مع تقديم شرح تفصيلي لسبب إضافة كل كلمة ليتطور مستواك.
          </p>
        </div>
      </div>

      {/* Input Form Card */}
      <form onSubmit={handleOptimize} className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        {errorMsg && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Target Model Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 block">1. اختر نوع النموذج المراد التوليد به:</label>
            <select
              value={targetModel}
              onChange={(e) => setTargetModel(e.target.value)}
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 focus:bg-white focus:outline-none focus:border-indigo-500 transition-all cursor-pointer"
            >
              {modelsList.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          {/* Quick Idea Templates Button */}
          <div className="space-y-2 flex flex-col justify-end">
            <span className="text-xs font-bold text-slate-500 block mb-1">أفكار سريعة للتجربة:</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setUserIdea('تصوير عطر فاخر مع قطرات ماء وخلفية داكنة')}
                className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-lg text-xs font-bold transition-colors"
              >
                عطر فاخر (صورة)
              </button>
              <button
                type="button"
                onClick={() => setUserIdea('مقالة عن فوائد القهوة المختصة بدون حشو آلي')}
                className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-lg text-xs font-bold transition-colors"
              >
                مقالة مدونة (نص)
              </button>
            </div>
          </div>
        </div>

        {/* Idea TextArea */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-800 block">
            2. اكتب فكرتك البسيطة بالعربية (أو الإنجليزية):
          </label>
          <textarea
            rows={3}
            placeholder="مثال: أريد صورة رجل فضاء يجلس في مقهى عربي قديم ويشرب الشاي وقت الغروب..."
            value={userIdea}
            onChange={(e) => setUserIdea(e.target.value)}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 transition-all leading-relaxed"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2.5 text-base disabled:opacity-70 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Sparkles className="w-5 h-5 animate-spin" />
              <span>جاري صياغة المطالبة وتحليل الكلمات المفتاحية...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              <span>تطوير المطالبة الآن (Generate Optimized Prompt)</span>
            </>
          )}
        </button>
      </form>

      {/* Result Display Workspace */}
      {result && (
        <div className="bg-white rounded-2xl border border-indigo-200 shadow-xl overflow-hidden space-y-6 animate-fade-in">
          {/* Header */}
          <div className="p-6 bg-indigo-950 text-white flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-indigo-400" />
              <div>
                <h3 className="font-black text-lg">المطالبة الاحترافية المطوّرة</h3>
                <span className="text-xs text-indigo-300 font-mono">Ready for {targetModel.toUpperCase()} Engine</span>
              </div>
            </div>

            <button
              onClick={() => copyToClipboard(result.optimizedPrompt)}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black transition-all flex items-center gap-2 shadow-md"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'تم النسخ بنجاح!' : 'نسخ المطالبة للمشغّل'}</span>
            </button>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            {/* Main Prompt Output Box */}
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest block">
                [The Optimized Prompt String]
              </label>
              <div className="p-5 bg-slate-900 rounded-xl border border-slate-800 text-indigo-200 font-mono text-sm leading-relaxed select-all">
                {result.optimizedPrompt}
              </div>
              <p className="text-xs text-slate-600 font-bold bg-slate-50 p-3 rounded-lg border border-slate-100">
                <strong>الترجمة والمعنى:</strong> {result.arabicTranslation}
              </p>
            </div>

            {/* Negative Prompt & Recommended Params */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              {result.negativePrompt && (
                <div className="bg-red-50/60 p-4 rounded-xl border border-red-100 space-y-1 text-xs">
                  <span className="font-black text-red-800 block">🚫 الكلمات المستبعدة (Negative Prompt):</span>
                  <p className="text-red-700 font-mono text-[11px] leading-relaxed select-all">{result.negativePrompt}</p>
                </div>
              )}

              <div className="bg-indigo-50/60 p-4 rounded-xl border border-indigo-100 space-y-2 text-xs">
                <span className="font-black text-indigo-950 block">⚙️ المعاملات المقترحة (Recommended Parameters):</span>
                <div className="grid grid-cols-2 gap-2 text-indigo-900 font-mono text-[11px]">
                  <div>الأبعاد: {result.recommendedParams.aspectRatio}</div>
                  <div>الأسلوب: {result.recommendedParams.style}</div>
                  <div>الجودة/CFG: {result.recommendedParams.cfgScale}</div>
                  <div>الخطوات: {result.recommendedParams.steps}</div>
                </div>
              </div>
            </div>

            {/* Educational Breakdown (Why did we add these words?) */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-slate-900 font-black text-base">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <span>التحليل التعليمي: لماذا أضفنا هذه التفاصيل للمطالبة؟</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.breakdown.map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex flex-col gap-1">
                    <span className="text-indigo-700 font-mono font-bold text-xs bg-indigo-100/60 px-2 py-0.5 rounded w-fit">
                      {item.tag}
                    </span>
                    <p className="text-slate-600 text-xs leading-relaxed mt-1 font-medium">{item.reason}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Expert Tip */}
            <div className="p-5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl text-white shadow-md flex items-start gap-4">
              <Lightbulb className="w-6 h-6 flex-shrink-0 mt-0.5 text-amber-100 animate-bounce" />
              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-wider block text-amber-200">نصيحة ذهبية من المدرب</span>
                <p className="text-sm font-bold leading-relaxed">{result.expertTip}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
