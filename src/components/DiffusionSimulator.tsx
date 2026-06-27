import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Sliders, Info, Sparkles, Image as ImageIcon, ShieldAlert, Cpu } from 'lucide-react';

interface SimulatorPreset {
  id: string;
  title: string;
  subject: string;
  cfg: number;
  steps: number;
  prompt: string;
}

export const DiffusionSimulator: React.FC = () => {
  const [cfgScale, setCfgScale] = useState<number>(7);
  const [steps, setSteps] = useState<number>(30);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [selectedPreset, setSelectedPreset] = useState<string>('cat_astronaut');

  const presets: SimulatorPreset[] = [
    {
      id: 'cat_astronaut',
      title: 'قطة رائد فضاء في مجرة ملونة',
      subject: '🐱🚀',
      cfg: 7,
      steps: 30,
      prompt: 'A cute orange cat wearing a high-tech astronaut suit floating in colorful cosmic nebula, digital art style --v 6.1',
    },
    {
      id: 'luxury_car',
      title: 'سيارة رياضية سوداء في شوارع طوكيو الممطرة',
      subject: '🏎️🌧️',
      cfg: 12,
      steps: 50,
      prompt: 'Cinematic photo of a sleek black hypercar driving through neon-lit rainy street of Tokyo at night, raytraced reflections, 85mm lens f/1.4',
    },
    {
      id: 'arabic_calligraphy',
      title: 'تكوين فني لمخطوطة عربية ذهبية ثلاثية الأبعاد',
      subject: '✨📜',
      cfg: 9,
      steps: 40,
      prompt: '3D luxury embossed gold Arabic calligraphy artwork floating over dark marble podium, volumetric spotlight, Octane render',
    },
  ];

  const activePreset = presets.find((p) => p.id === selectedPreset) || presets[0];

  useEffect(() => {
    let timer: any;
    if (isSimulating && currentStep < steps) {
      timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, Math.max(40, 1500 / steps));
    } else if (currentStep >= steps) {
      setIsSimulating(false);
    }
    return () => clearTimeout(timer);
  }, [isSimulating, currentStep, steps]);

  const startSimulation = () => {
    setCurrentStep(1);
    setIsSimulating(true);
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    setCurrentStep(0);
  };

  const getDenoisingPercentage = () => {
    if (currentStep === 0) return 0;
    return Math.min(100, Math.round((currentStep / steps) * 100));
  };

  // Helper to calculate visual clarity state based on step progress
  const getVisualClarityStyle = () => {
    const progress = getDenoisingPercentage() / 100;
    const blurAmount = Math.max(0, 24 * (1 - progress));
    const noiseOpacity = Math.max(0, 0.85 * (1 - progress));
    const saturation = progress * 100;

    return { blurAmount, noiseOpacity, saturation };
  };

  const { blurAmount, noiseOpacity, saturation } = getVisualClarityStyle();

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">
            <Cpu className="w-4 h-4" /> مختبر الهندسة العكسية
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            محاكاة حية لعملية الانتشار وتوضيح الضجيج (Diffusion Process)
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-3xl leading-relaxed">
            شاهد كيف يحول الذكاء الاصطناعي "البيكسلات المشوشة العشوائية" إلى صورة فنية دقيقة خطوة بخطوة، واكتشف سر التأثير الحقيقي لمعامل التوجيه (CFG Scale).
          </p>
        </div>
      </div>

      {/* Simulator Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls Column */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 flex flex-col">
          <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-600" /> لوحة التحكم بالمعاملات
          </h3>

          {/* Presets Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">اختر الفكرة المراد محاكاتها:</label>
            <div className="grid grid-cols-1 gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => {
                    setSelectedPreset(preset.id);
                    setCfgScale(preset.cfg);
                    setSteps(preset.steps);
                    resetSimulation();
                  }}
                  className={`p-3 rounded-xl border text-right transition-all flex items-center justify-between gap-3 ${
                    selectedPreset === preset.id
                      ? 'bg-indigo-50/70 border-indigo-500 text-indigo-950 font-black shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200 text-slate-700 font-bold text-xs'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="text-xl">{preset.subject}</span>
                    <span className="truncate text-xs">{preset.title}</span>
                  </div>
                  {selectedPreset === preset.id && <Sparkles className="w-4 h-4 text-indigo-600 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* CFG Scale Slider */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-800">
                معامل التوجيه بالنص (CFG Scale): <span className="text-indigo-600 font-mono text-sm">{cfgScale}</span>
              </label>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={cfgScale}
              onChange={(e) => { setCfgScale(Number(e.target.value)); resetSimulation(); }}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
              <span>(1-4) حريّة إبداعية للنموذج</span>
              <span>(7) التوازن المثالي</span>
              <span>(15+) الالتزام الحرفي بالنص</span>
            </div>
          </div>

          {/* Steps Selector */}
          <div className="space-y-2 pt-2">
            <label className="text-xs font-bold text-slate-800">
              عدد خطوات التحسين (Denoising Steps): <span className="text-indigo-600 font-mono text-sm">{steps}</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 50, 80].map((s) => (
                <button
                  key={s}
                  onClick={() => { setSteps(s); resetSimulation(); }}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    steps === s ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {s} خطوة
                </button>
              ))}
            </div>
          </div>

          {/* Trigger Actions */}
          <div className="pt-4 mt-auto space-y-3">
            {!isSimulating && currentStep === 0 ? (
              <button
                onClick={startSimulation}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 text-sm"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>بدء توليد المحاكاة</span>
              </button>
            ) : isSimulating ? (
              <button
                disabled
                className="w-full py-3.5 bg-indigo-500 text-white font-bold rounded-xl shadow opacity-80 cursor-not-allowed flex items-center justify-center gap-2 text-sm animate-pulse"
              >
                <RotateCcw className="w-4 h-4 animate-spin" />
                <span>جاري معالجة البيكسلات ({getDenoisingPercentage()}%)</span>
              </button>
            ) : (
              <button
                onClick={resetSimulation}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow transition-all flex items-center justify-center gap-2 text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>إعادة تجربة المعاملات</span>
              </button>
            )}
          </div>
        </div>

        {/* Visual Stage Column (Takes 2 Columns) */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col min-h-[500px]">
          {/* Stage Header */}
          <div className="p-4 px-6 bg-slate-800/80 border-b border-slate-700/80 flex flex-wrap justify-between items-center gap-4 text-white">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 bg-red-500 rounded-full inline-block"></span>
              <span className="w-3 h-3 bg-amber-500 rounded-full inline-block"></span>
              <span className="w-3 h-3 bg-emerald-500 rounded-full inline-block"></span>
              <span className="text-xs font-mono text-slate-300 ml-2">Diffusion Engine Preview</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-lg text-indigo-400">
                Step: {currentStep} / {steps}
              </span>
              <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg font-bold">
                {getDenoisingPercentage()}% Clarity
              </span>
            </div>
          </div>

          {/* Stage Canvas Area */}
          <div className="flex-1 p-8 relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
            {/* Visual Container */}
            <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border-2 border-slate-700/60 shadow-2xl bg-slate-800 flex items-center justify-center group">
              
              {/* Layer 1: Base Simulated Result Background */}
              <div
                className="absolute inset-0 transition-all duration-300 flex items-center justify-center"
                style={{
                  filter: `blur(${blurAmount}px) saturate(${saturation}%)`,
                  transform: isSimulating ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                <div className="w-full h-full bg-gradient-to-br from-indigo-500 via-purple-600 to-amber-500 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
                  <span className="text-8xl select-none mb-4 animate-bounce duration-1000">
                    {activePreset.subject}
                  </span>
                  <div className="bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 max-w-xs">
                    <p className="text-white font-black text-sm">{activePreset.title}</p>
                    <p className="text-indigo-200 text-[10px] font-mono mt-1 leading-normal line-clamp-2">
                      {activePreset.prompt}
                    </p>
                  </div>
                </div>
              </div>

              {/* Layer 2: Random Static Noise Overlay */}
              {noiseOpacity > 0 && (
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                  style={{ opacity: noiseOpacity }}
                >
                  {/* SVG Static Grain Simulation */}
                  <div className="w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px] bg-slate-900/90 backdrop-blur-3xl flex items-center justify-center p-6 text-center">
                    <div className="space-y-3">
                      <ImageIcon className="w-12 h-12 text-slate-500 mx-auto animate-pulse" />
                      <p className="text-slate-400 font-mono text-xs">
                        {currentStep === 0 ? 'اضغط على زر (بدء توليد المحاكاة) لتفريغ الضجيج' : 'Denoising Latent Space Matrix...'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Success Badge */}
              {!isSimulating && currentStep >= steps && (
                <div className="absolute top-4 right-4 bg-emerald-500 text-slate-950 px-3 py-1.5 rounded-xl text-xs font-black shadow-lg flex items-center gap-1.5 animate-fade-in">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>اكتمل التوليد 100%</span>
                </div>
              )}
            </div>

            {/* Live Progress Bar Under Canvas */}
            <div className="w-full max-w-md mt-6 space-y-2">
              <div className="flex justify-between text-xs font-mono text-slate-400">
                <span>[Noise Input]</span>
                <span>[CLIP Guidance Applied]</span>
                <span>[Final Output]</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full transition-all duration-300"
                  style={{ width: `${getDenoisingPercentage()}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Educational Explanation Box Footer */}
          <div className="p-6 bg-slate-800/60 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/80 space-y-1">
              <span className="text-indigo-400 font-bold flex items-center gap-1.5 mb-1">
                <Info className="w-4 h-4" /> ما الذي يحدث خلف الكواليس؟
              </span>
              <p className="leading-relaxed text-slate-400 text-[11px]">
                في الخطوة رقم (1) لا يرى الذكاء الاصطناعي سوى تشوش عشوائي، ومع كل خطوة يقوم بـ "تنبؤ" الشكل الصحيح بناءً على الكلمات المفتاحية في المطالبة وإزالة التشوش تدريجياً.
              </p>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/80 space-y-1">
              <span className="text-amber-400 font-bold flex items-center gap-1.5 mb-1">
                <ShieldAlert className="w-4 h-4" /> تأثير قيمة CFG ({cfgScale}):
              </span>
              <p className="leading-relaxed text-slate-400 text-[11px]">
                {cfgScale <= 4 && 'قيمة منخفضة جداً: النموذج يتجاهل بعض كلماتك ويبدع من خياله، وقد تظهر ألوان أو أشكال غريبة.'}
                {cfgScale >= 5 && cfgScale <= 10 && 'قيمة متوازنة ومثالية لـ Midjourney و SDXL: تلتزم بالفكرة مع ترك مساحة للإضاءة السينمائية.'}
                {cfgScale > 10 && 'قيمة مرتفعة: يجبر النموذج على الالتزام الحرفي بالكلمات، وإذا زادت عن 15 قد تحترق الألوان وتتشوه الحواف.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
