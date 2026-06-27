import React, { useState, useMemo } from 'react';
import { RESOURCES_DATA } from '../data/resources';
import { ResourceItem, CategoryType, PricingType } from '../types';
import { IconHelper } from './IconHelper';
import { Search, ExternalLink, Star, Filter, CheckCircle2, ShieldAlert } from 'lucide-react';

interface ResourceDirectoryProps {
  onSelectResource?: (resource: ResourceItem) => void;
}

export const ResourceDirectory: React.FC<ResourceDirectoryProps> = ({ onSelectResource }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedPricing, setSelectedPricing] = useState<PricingType | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const categories: { id: CategoryType; label: string }[] = [
    { id: 'all', label: 'جميع المصادر' },
    { id: 'image', label: 'توليد وتحرير الصور' },
    { id: 'content', label: 'كتابة المحتوى والنصوص' },
    { id: 'video', label: 'صناعة الفيديو والتحريك' },
    { id: 'audio', label: 'الصوتيات والتعليق الذكي' },
    { id: 'courses', label: 'دورات ومراجع معتمدة' },
  ];

  const filteredResources = useMemo(() => {
    return RESOURCES_DATA.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.includes(searchQuery) ||
        item.tags.some((tag) => tag.includes(searchQuery));

      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesPricing = selectedPricing === 'all' || item.pricing === selectedPricing;
      const matchesDiff = selectedDifficulty === 'all' || item.difficulty === selectedDifficulty;

      return matchesSearch && matchesCat && matchesPricing && matchesDiff;
    });
  }, [searchQuery, selectedCategory, selectedPricing, selectedDifficulty]);

  const pricingBadge = (type: PricingType) => {
    switch (type) {
      case 'free':
        return <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-xs font-bold">مجاني 100%</span>;
      case 'freemium':
        return <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-xs font-bold">خطة مجانية سخية</span>;
      case 'open-source':
        return <span className="px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 rounded text-xs font-bold">مفتوح المصدر</span>;
      case 'paid':
        return <span className="px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded text-xs font-bold">مدفوع / احترافي</span>;
    }
  };

  const difficultyColor = (level: string) => {
    switch (level) {
      case 'مبتدئ':
        return 'text-emerald-600 bg-emerald-50';
      case 'متوسط':
        return 'text-indigo-600 bg-indigo-50';
      case 'متقدم':
        return 'text-purple-600 bg-purple-50';
      default:
        return 'text-slate-700 bg-slate-100';
    }
  };

  return (
    <div className="space-y-8">
      {/* Directory Header Banner */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">دليل أدوات ومصادر الذكاء الاصطناعي التوليدي</h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed">
            مجموعة منتقاة بعناية واختبار من أفضل المنصات العالمية والعربية لإنتاج الصور، كتابة النصوص، وتحريك الفيديوهات، مع شرح مزايا كل أداة.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-100 px-4 py-3 rounded-xl">
          <CheckCircle2 className="w-5 h-5 text-indigo-600 flex-shrink-0" />
          <span className="text-xs font-bold text-indigo-900">إجمالي المصادر المعتمدة: {RESOURCES_DATA.length} أداة ومسار</span>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="ابحث باسم الأداة (مثال: Midjourney أو فلوكس أو خطوط شعارات...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-12 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all font-medium"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" /> التصنيف:
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Secondary Filters (Pricing & Level) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-500">التكلفة:</span>
            {(['all', 'free', 'freemium', 'open-source', 'paid'] as const).map((price) => (
              <button
                key={price}
                onClick={() => setSelectedPricing(price)}
                className={`px-2.5 py-1 rounded font-bold ${selectedPricing === price ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                {price === 'all' ? 'الكل' : price === 'free' ? 'مجاني' : price === 'freemium' ? 'خطة مجانية' : price === 'open-source' ? 'مفتوح' : 'مدفوع'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-500">المستوى:</span>
            {(['all', 'مبتدئ', 'متوسط', 'خبير'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedDifficulty(lvl)}
                className={`px-2.5 py-1 rounded font-bold ${selectedDifficulty === lvl ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                {lvl === 'all' ? 'جميع المستويات' : lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      {filteredResources.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
          <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto" />
          <p className="text-lg font-bold text-slate-700">لم يتم العثور على أداة تطابق بحثك</p>
          <p className="text-sm text-slate-500">جرب تقليل كلمات البحث أو إلغاء تفعيل الفلاتر العلوية</p>
          <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedPricing('all'); setSelectedDifficulty('all'); }} className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold mt-2">
            إعادة تعيين البحث
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredResources.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group"
            >
              {/* Card Header */}
              <div className="p-6 pb-4 flex items-start justify-between gap-4 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform">
                    <IconHelper name={item.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-base leading-snug group-hover:text-indigo-600 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-xs font-mono text-slate-400 font-semibold block">{item.englishName}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-amber-50 text-amber-800 px-2 py-1 rounded-md text-xs font-bold border border-amber-200/60">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{item.rating}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col gap-4">
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                {/* Badges Info */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {pricingBadge(item.pricing)}
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${difficultyColor(item.difficulty)}`}>
                    {item.difficulty}
                  </span>
                </div>

                {/* Key Features List */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 text-xs">
                  <span className="font-bold text-slate-700 block mb-1">✨ المزايا التوليدية:</span>
                  {item.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-slate-600">
                      <span className="text-indigo-500 font-bold">•</span>
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Best For Recommendation */}
                <p className="text-[11px] text-slate-500 mt-auto pt-2 border-t border-slate-100">
                  <strong className="text-slate-700">مثالي لـ:</strong> {item.bestFor}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-semibold">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 px-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  <span>زيارة الموقع الرسمي</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {onSelectResource && (
                  <button
                    onClick={() => onSelectResource(item)}
                    className="px-3 py-2.5 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 transition-colors"
                  >
                    تطبيق محاكاة
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
