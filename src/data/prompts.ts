import { PromptTemplateItem } from '../types';

export const PROMPTS_DATA: PromptTemplateItem[] = [
  // --- PORTRAITS ---
  {
    id: 'prt_cinematic_arab',
    title: 'بورتريه سينمائي لشاب عربي في شوارع جدة التاريخية',
    category: 'portraits',
    model: 'Midjourney v6',
    promptEn: 'A cinematic medium close-up portrait of a charismatic 30-year-old Saudi man wearing a crisp white Thobe, standing in an alleyway of Al-Balad historical district in Jeddah during golden hour. Warm sunrays filtering through traditional wooden Rawashin balconies. Shot on 85mm lens, f/1.8, Kodak Portra 400 film grain, hyper-realistic skin texture, subtle catchlight in dark brown eyes, volumetric dust motes, National Geographic editorial style --ar 4:5 --style raw --v 6.1',
    promptAr: 'لقطة سينمائية متوسطة القرب لرجل سعودي كاريزمي يرتدي ثوباً أبيض ناصعاً في أزقة منطقة البلد التاريخية في جدة وقت الغروب الذهبي. أشعة الشمس تتسلل عبر شرفات الرواشين الخشبية القديمة. تم التصوير بعدسة 85 ملم بتفاصيل بشرة واقعية جداً وحبيبات فيلم كوداك.',
    negativePrompt: 'cartoon, 3d render, illustration, distorted face, overexposed, plastic skin, extra fingers',
    parameters: {
      ar: '--ar 4:5',
      style: '--style raw',
      cfg: '--iw 2.0'
    },
    tags: ['بورتريه واقعي', 'إضاءة ذهبية', 'تراث عربي', 'عدسة 85mm'],
    tips: 'للحصول على نتيجة مثالية لنفس الشخص، أضف معامل --cref ورابط صورة الشخص للحفاظ على ملامحه في كل الصور.'
  },
  {
    id: 'prt_cyberpunk_girl',
    title: 'فتاة في عالم سايبربانك مستقبلي مع إضاءة نيون انعكاسية',
    category: 'portraits',
    model: 'Flux.1',
    promptEn: 'Hyper-detailed cyberpunk portrait of a fierce cybernetically enhanced Arab female engineer looking directly into camera. Rain-slicked streets of futuristic Neo-Cairo at night. Vibrant magenta and teal neon signs reflecting in wet asphalt and on her high-tech tactical jacket. Intricate cyber-implants glowing faintly on her temple. Shot on Sony A7R V, 50mm f/1.4 lens, shallow depth of field, Raytraced reflections, Unreal Engine 5 aesthetic, 8k resolution.',
    promptAr: 'بورتريه فائق الدقة لفتاة مهندسة في عالم سايبربانك مستقبلي تنظر مباشرة للكاميرا. شوارع القاهرة الجديدة المستقبلية المبللة بالمطر ليلاً، مع انعكاس إضاءات النيون الأرجوانية والفيروزية على ملابسها التكتيكية المتقدمة.',
    negativePrompt: 'blurry, low quality, anime, sketch, mutated hands, bad anatomy, text watermark',
    parameters: {
      ar: '16:9',
      style: 'Cinematic Cyberpunk',
      cfg: 'CFG: 7.0'
    },
    tags: ['سايبربانك', 'إضاءة نيون', 'مستقبلي', 'انعكاسات المطر'],
    tips: 'نموذج Flux.1 يتفوق جداً في هذه اللقطات الليلية المعقدة دون الحاجة لكلمات سحرية مبالغ فيها مثل "photorealistic 8k".'
  },

  // --- PRODUCT PHOTOGRAPHY ---
  {
    id: 'prod_perfume_luxury',
    title: 'تصوير إعلاني فاخر لزجاجة عطر عربي مع العود والذهبيات',
    category: 'products',
    model: 'Midjourney v6',
    promptEn: 'Commercial high-end product photography of an elegant minimalist crystal perfume bottle resting on a black volcanic stone podium. Surrounding floating oud wood chips and delicate wisps of golden aromatic smoke. Dark moody studio background with single directional spotlight creating sharp dramatic shadows. Shot on Hasselblad H6D-100c, macro 120mm lens, tack-sharp focus on luxury embossed Arabic calligraphy logo on glass, award-winning luxury advertisement --ar 16:9 --v 6.1',
    promptAr: 'تصوير منتجات تجاري فاخر لزجاجة عطر بلورية أنيقة تستقر على منصة حجر بركاني أسود، تحيط بها رقائق خشب العود وخيوط دخان ذهبي عطرية. خلفية استوديو داكنة مع إضاءة سبوت لايت موجهة تصنع ظلالاً حادة.',
    negativePrompt: 'fingerprints, scratches, low resolution, artificial look, cluttered background',
    parameters: {
      ar: '--ar 16:9',
      style: '--style raw',
      cfg: '--q 2'
    },
    tags: ['تصوير منتجات', 'عطور فاخرة', 'استوديو داكن', 'ماكرو'],
    tips: 'إذا أردت وضع اسم علامتك التجارية على الزجاجة، استبدل النص داخل المطالبة بعبارة "the word \'PARIS\' embossed on bottle" وسيكتبها النموذج بدقة.'
  },
  {
    id: 'prod_skincare_water',
    title: 'منتج للعناية بالبشرة وسط قطرات الماء المتناثرة والانتعاش',
    category: 'products',
    model: 'Stable Diffusion XL',
    promptEn: 'Professional cosmetic studio shot of a pastel green skincare moisturizer tube splashing dynamically into crystal clear pure water. Frozen motion high-speed photography capturing crystal water droplets mid-air. Bright clean studio lighting, soft pastel background, commercial beauty advertisement, 8k commercial render.',
    promptAr: 'لقطة استوديو تجميلية احترافية لأنبوب كريم عناية بالبشرة أخضر فاتح يسقط بديناميكية داخل ماء نقي شفاف، مع تثبيت الحركة اللحظية لقطرات الماء المتناثرة في الهواء.',
    negativePrompt: 'blurry droplets, distorted bottle, dark shadows, noise, dirty water',
    parameters: {
      ar: '1:1',
      style: 'Clean Studio',
      cfg: 'Steps: 35'
    },
    tags: ['عناية بالبشرة', 'تجميد الحركة', 'قطرات ماء', 'إضاءة ناعمة'],
    tips: 'في Stable Diffusion يمكنك إضافة ControlNet Depth لضمان بقاء المنتج عمودياً في منتصف الصورة تماماً.'
  },

  // --- ARCHITECTURE ---
  {
    id: 'arch_desert_villa',
    title: 'فيلا صحراوية معمارية تدمج الطين مع الزجاج الحديث',
    category: 'architecture',
    model: 'Midjourney v6',
    promptEn: 'Architectural photography of a breathtaking ultra-modern eco-villa in the AlUla desert mountains. Seamless fusion of traditional rammed earth walls and massive floor-to-ceiling glass facades. Infinity pool reflecting the dramatically eroded sandstone cliffs under a starry desert night sky. Warm inviting interior lighting glowing from within. Designed by Tadao Ando and Zaha Hadid style, Architectural Digest cover shot --ar 16:9 --v 6.1',
    promptAr: 'تصوير معماري لفيلا بيئية فائقة الحداثة في جبال العلا الصحراوية، تدمج بسلاسة بين جدران الطين المدكوك التقليدي والواجهات الزجاجية العملاقة، مع مسبح يعكس الصخور الرملية تحت سماء ليلية مرصعة بالنجوم.',
    negativePrompt: 'people, cars, power lines, construction debris, distorted perspective',
    parameters: {
      ar: '--ar 16:9',
      style: '--style raw',
      cfg: '--stylize 250'
    },
    tags: ['عمارة حديثة', 'صحراء العلا', 'إضاءة داخلية', 'مسبح لانهاية'],
    tips: 'استخدام أسماء معماريين عالميين في المطالبة (مثل Zaha Hadid أو Tadao Ando) يمنح النموذج خوارزميات هندسية متطورة جداً في انحناءات المبنى.'
  },

  // --- COPYWRITING & CONTENT ---
  {
    id: 'copy_seo_article',
    title: 'هيكل مقالة مدونة متصدرة لنتائج البحث (SEO Pillar Article)',
    category: 'copywriting',
    model: 'ChatGPT / Gemini',
    promptEn: `Act as an expert SEO Copywriter and Content Strategist. Write a comprehensive, highly engaging 1500-word blog post in Arabic about [أدخل موضوعك هنا].

Follow strict rules:
1. Use an attention-grabbing H1 title with a curiosity gap.
2. Structure the content with H2 and H3 subheadings.
3. Write in a conversational, authoritative, human tone. Avoid repetitive AI clichés like (في ختام هذا المقال، مما لا شك فيه، في عالمنا المتسارع).
4. Include a short "Key Takeaways" bulleted summary at the beginning.
5. Integrate these LSI keywords naturally: [أدخل الكلمات المفتاحية].
6. End with a compelling Call to Action (CTA) encouraging reader comments.`,
    promptAr: `مطالبة احترافية تتقمص دور خبير تحسين محركات البحث لكتابة مقالة عربية متكاملة من 1500 كلمة، مع فرض قيود صارمة تمنع الذكاء الاصطناعي من استخدام العبارات الروبوتية المستهلكة وتنظيم العناوين الفرعية بشكل مثالي.`,
    negativePrompt: 'لا تستخدم مقدمات إنشائية مكررة، لا تقم بحشو الكلمات المفتاحية بشكل غير منطقي',
    parameters: {
      ar: 'N/A',
      style: 'Authoritative Human Tone',
      cfg: 'Temp: 0.7'
    },
    tags: ['مقالة SEO', 'كتابة بشرية', 'مدونة', 'تصدّر البحث'],
    tips: 'دائماً اطلب من الذكاء الاصطناعي في نهاية المطالبة: "راجع المقالة قبل إرسالها وتأكد أن نسبة القراءة البشرية تتجاوز 95%".'
  },
  {
    id: 'copy_social_hook',
    title: 'توليد 10 خطافات جاذبة (Viral Hooks) لفيديوهات تيك توك وإنستغرام',
    category: 'marketing',
    model: 'ChatGPT / Gemini',
    promptEn: `You are a viral social media strategist who generated over 100M views on Short-form video. I am making an Instagram Reel about [أدخل فكرة الفيديو].

Generate 10 distinct, scroll-stopping 3-second opening Hooks in Arabic (Saudi / Levantine / Egyptian or Modern Standard dialect based on target).

Categorize the 10 hooks into:
- 3 Negative Curiosity Hooks (e.g., أكبر خطأ يقع فيه...)
- 3 Counter-intuitive Secrets (e.g., الحقيقة التي لا يريدك الأطباء معرفتها...)
- 2 Bold Statement/Challenge Hooks
- 2 Storytelling Scenario Hooks

Provide a brief visual direction for what should happen on camera during each hook.`,
    promptAr: `مطالبة مخصصة لاستخراج 10 الجمل الافتتاحية (Hooks) الفتاكة لأول 3 ثوانٍ في الفيديوهات القصيرة، مقسمة حسب علم النفس التسويقي (الخطاف السلبي، الحقيقة الصادمة، التحدي، والقصة) مع وصف للمشهد البصري المرافق.`,
    negativePrompt: 'تجنب العبارات التقليدية المملة مثل (اليوم بتكلم معكم عن موضوع مهم)',
    parameters: {
      ar: 'N/A',
      style: 'Viral Marketing Psychology',
      cfg: 'Temp: 0.85'
    },
    tags: ['ريلز وتيك توك', 'خطافات جاذبة', 'تسويق فيروسي', 'سيناريو'],
    tips: 'ارفع درجة الإبداع (Temperature) إلى 0.85 في هذا النوع من المطالبات ليعطيك أفكاراً جريئة وغير متوقعة.'
  }
];
