import React from 'react';
import { TabType } from '../types';
import { RESOURCES_DATA } from '../data/resources';
import { ROADMAPS_DATA } from '../data/roadmaps';
import { IconHelper } from './IconHelper';
import { Sparkles, Cpu, BookOpen, Layers, ArrowLeft, Wand2, Star, CheckCircle, ShieldCheck, Flame, Compass } from 'lucide-react';

interface HomeDashboardProps {
  onNavigateTab: (tab: TabType) => void;
  onOpenTeacher: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({ onNavigateTab, onOpenTeacher }) => {
  const topFeatures = [
    {
      id: 'simulator',
      title: 'مختبر محاكاة الانتشار (Diffusion Engine)',
      subtitle: 'جرب عملياً كيف يحول الذكاء الاصطناعي الضجيج المشوش إلى صورة فنية وافهم سر CFG Scale.',
      icon: Cpu,
      color: 'bg-indigo-600 text-white',
      accent: 'from-indigo-600 to-purple-600',
      tab: 'simulator' as TabType,
    },
    {
      id: 'optimizer',
      title: 'مطور ومحلل المطالبات الذكي',
      subtitle: 'اكتب فكرتك بالعربية وسنحولها لأمر احترافي لـ Midjourney و Flux مع شرح سبب إضافة كل كلمة.',
      icon: Wand2,
      color: 'bg-emerald-600 text-white',
      accent: 'from-emerald-600 to-teal-600',
      tab: 'optimizer' as TabType,
    },
    {
      id: 'roadmaps',
      title: 'خرائط ومسارات التعلم المتدرجة',
      subtitle: 'مسارات منظمة من الصفر للاحتراف في إنتاج الصور والمحتوى والفيديوهات السينمائية.',
      icon: BookOpen,
      color: 'bg-amber-600 text-white',
      accent: 'from-amber-500 to-orange-600',
      tab: 'roadmaps' as TabType,
    },
    {
      id: 'directory',
      title: 'دليل المصادر والأدوات الشامل',
      subtitle: 'تصفح وقارن بين أكثر من 15 أداة عالمية لإنتاج الصور والنصوص والصوت مع فلاتر الدقة والأسعار.',
      icon: Layers,
      color: 'bg-blue-600 text-white',
      accent: 'from-blue-600 to-indigo-600',
      tab: 'directory' as TabType,
    },
  ];

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Welcome Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 md:p-14 text-white overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/15 text-indigo-300 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>المنصة التفاعلية رقم #1 لتعلم هندسة الأوامر وإنتاج المحتوى</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]">
            تعلّم الذكاء الاصطناعي التوليدي <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-amber-300">بالممارسة والمحاكاة</span>
          </h1>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
            موقع احترافي يجمع لك المصادر العالمية المعتمدة لتعلم إنتاج الصور والمحتوى والفيديوهات، مدعوماً بمختبرات محاكاة تفاعلية لتوصيل الأفكار المعقدة بسهولة تامة للمستخدم العربي.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={() => onNavigateTab('simulator')}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-sm transition-all shadow-xl shadow-indigo-600/30 flex items-center gap-2.5 cursor-pointer hover:scale-102"
            >
              <Cpu className="w-5 h-5" />
              <span>ابدأ محاكاة الانتشار الآن</span>
            </button>

            <button
              onClick={onOpenTeacher}
              className="px-7 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white rounded-2xl font-bold text-sm transition-all border border-white/20 flex items-center gap-2 cursor-pointer"
            >
              <span>اسأل المعلم الذكي (توليدو)</span>
            </button>
          </div>

          {/* Trust Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-xl">
            <div>
              <p className="text-2xl md:text-3xl font-black text-white">+15</p>
              <p className="text-[11px] text-slate-400 font-semibold">أداة ومصدر معتمد</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-black text-indigo-400">100%</p>
              <p className="text-[11px] text-slate-400 font-semibold">محاكاة تفاعلية حية</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-black text-amber-400">4 مسارات</p>
              <p className="text-[11px] text-slate-400 font-semibold">تعليمية متدرجة</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Feature Pillars Cards */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">أقسام المنصة الأساسية</h2>
            <p className="text-slate-600 text-xs mt-1">اختر القسم الذي ترغب في البدء به لتطوير مهاراتك التوليدية</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                onClick={() => onNavigateTab(feat.tab)}
                className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between gap-8 cursor-pointer group relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                      {feat.subtitle}
                    </p>
                  </div>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md ${feat.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-black text-indigo-600">
                  <span>الدخول للقسم</span>
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended Featured Tools Preview */}
      <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <Flame className="w-6 h-6 text-amber-500 fill-amber-500" />
            <h2 className="text-xl font-black text-slate-900">أبرز الأدوات الموصى بتعلمها اليوم</h2>
          </div>
          <button
            onClick={() => onNavigateTab('directory')}
            className="text-xs font-black text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
          >
            <span>عرض كل الأدوات ({RESOURCES_DATA.length})</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESOURCES_DATA.slice(0, 3).map((item) => (
            <div key={item.id} className="p-6 bg-slate-50/70 rounded-2xl border border-slate-200 flex flex-col justify-between gap-4 hover:bg-white hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-indigo-600">
                  <IconHelper name={item.iconName} className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-sm leading-snug">{item.name}</h4>
                  <span className="text-[11px] font-mono text-slate-400 font-bold">{item.englishName}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {item.description}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 text-[11px]">
                <span className="font-bold text-indigo-700 bg-indigo-100/60 px-2 py-0.5 rounded">
                  {item.difficulty}
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-black text-slate-800 hover:text-indigo-600 flex items-center gap-1"
                >
                  <span>زيارة</span>
                  <ArrowLeft className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Concept Banner */}
      <section className="bg-indigo-50 border border-indigo-100 rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-900 font-black text-sm">
            <Compass className="w-5 h-5 text-indigo-600" />
            <span>لماذا نركز على المحاكاة وهندسة المطالبات؟</span>
          </div>
          <p className="text-xs md:text-sm text-indigo-950 leading-relaxed max-w-3xl">
            الذكاء الاصطناعي التوليدي ليس مجرد "سحر يضغط عليه المستخدم"، بل هو هندسة احتمالات ومعادلات رياضية في الفضاء الكامن (Latent Space). عندما تفهم كيف يفكر النموذج وتجرب تغيير CFG وعدد الخطوات، تتحول مخرجاتك من صور عادية مكررة إلى أعمال سينمائية متفردة.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('roadmaps')}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-md flex-shrink-0 cursor-pointer"
        >
          اختر مسارك التعليمي
        </button>
      </section>
    </div>
  );
};
