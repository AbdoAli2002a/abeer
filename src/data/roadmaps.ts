import { LearningRoadmap } from '../types';

export const ROADMAPS_DATA: LearningRoadmap[] = [
  {
    id: 'image_mastery',
    title: 'مسار احتراف إنتاج الصور بالذكاء الاصطناعي',
    subtitle: 'من كتابة أول مطالبة بسيطة حتى إتقان الإضاءة السينمائية والتحكم بعقد ComfyUI.',
    category: 'image',
    icon: 'Sparkles',
    color: 'emerald',
    level: 'متوسط',
    totalHours: '25 ساعة تدريبية',
    steps: [
      {
        id: 'img_step1',
        title: '1. فهم آلية عمل نماذج الانتشار (Diffusion Models)',
        description: 'تعلم كيف يحول الذكاء الاصطناعي الضجيج العشوائي (Noise) إلى صورة دقيقة بناءً على فهمه للنص (CLIP).',
        duration: '2 ساعة',
        keyConcepts: ['Random Noise Denoising', 'CLIP Text Encoder', 'Latent Space vs Pixel Space'],
        toolsLearned: ['Ideogram 2.0', 'Freepik Pikaso'],
        actionItem: 'استخدم محاكي الانتشار في موقعنا وجرب توليد صورة تجريدية ولاحظ مراحل الوضوح.'
      },
      {
        id: 'img_step2',
        title: '2. هيكلية المطالبة المثالية لـ Midjourney و Flux',
        description: 'إتقان المعادلة الذهبية للمطالبة: (الموضوع الأساسي + البيئة + الإضاءة + الكاميرا + أسلوب العرض + المعاملات البرمجية).',
        duration: '5 ساعات',
        keyConcepts: ['Subject & Action', 'Cinematic Lighting (Rembrandt, Volumetric)', 'Camera Lenses (35mm, 85mm, Telephoto)', 'Aspect Ratios --ar'],
        toolsLearned: ['Midjourney v6', 'FLUX.1'],
        actionItem: 'قم بتحميل صور واقعية تحبها واكتب لها مطالبة عكسية باستخدام أداة /describe في Midjourney.'
      },
      {
        id: 'img_step3',
        title: '3. التصحيح، التكبير، والحفاظ على ثبات الوجوه (Consistency)',
        description: 'كيفية توليد نفس الشخصية في أزمنة وأوضاع مختلفة دون تشوه الملامح، واستخدام أدوات التوسيع Generative Fill.',
        duration: '6 ساعات',
        keyConcepts: ['Character Reference (--cref)', 'Style Reference (--sref)', 'Inpainting & Outpainting', 'AI Upscaling (Magnific)'],
        toolsLearned: ['Midjourney v6', 'Adobe Firefly', 'Krea AI'],
        actionItem: 'صمّم قصة مصورة (Storyboard) من 4 لقطات لنفس البطل في أماكن مختلفة مع ثبات ملابسه.'
      },
      {
        id: 'img_step4',
        title: '4. المستوى المتقدم: ستابل ديفيوژن وكومفي يو آي (ComfyUI)',
        description: 'التحكم المطلق في الهيكل العظمي والوضعيات عبر ControlNet وتدريب النماذج الخاصة LoRA لتوليد منتجات شركتك بدقة.',
        duration: '12 ساعة',
        keyConcepts: ['ComfyUI Node Graph', 'ControlNet (Canny, Depth, OpenPose)', 'LoRA Training', 'IP-Adapter Face ID'],
        toolsLearned: ['Stable Diffusion XL', 'ComfyUI', 'Civitai'],
        actionItem: 'قم بتثبيت ComfyUI محلياً أو عبر سحابة RunPod وبناء أول مسار عمل (Workflow) يربط ControlNet بـ SDXL.'
      }
    ]
  },
  {
    id: 'content_mastery',
    title: 'مسار إتقان صناعة المحتوى والكتابة الذكية',
    subtitle: 'تجاوز الكتابة الروبوتية المكررة وصياغة مقالات ونصوص بيع مقنعة متصدرة لنتائج البحث.',
    category: 'content',
    icon: 'FileText',
    color: 'blue',
    level: 'مبتدئ',
    totalHours: '15 ساعة تدريبية',
    steps: [
      {
        id: 'cnt_step1',
        title: '1. التخلص من "نبرة الذكاء الاصطناعي" المعتادة',
        description: 'لماذا تبدو مقالات الذكاء الاصطناعي اصطناعية ومملة؟ وكيف تمنعه من استخدام كلمات مثل (في عالمنا المتسارع، ختاماً، لا شك أن).',
        duration: '3 ساعات',
        keyConcepts: ['AI Slop Elimination', 'Human Tone & Perplexity Burstiness', 'Negative Constraints'],
        toolsLearned: ['Claude 3.5 Sonnet', 'Gemini 1.5 Pro'],
        actionItem: 'أعطِ النموذج 3 مقالات كتبتها بيدك سابقاً واطلب منه استخلاص "دليل نبرة الصوت" (Brand Voice Guide) الخاص بك.'
      },
      {
        id: 'cnt_step2',
        title: '2. إطارات كتابة المطالبات: CO-STAR و RTF',
        description: 'تطبيق الإطارات العلمية المعتمدة لكتابة مطالبة لا تترك مجالاً للتخمين.',
        duration: '4 ساعات',
        keyConcepts: ['CO-STAR Framework (Context, Objective, Style, Tone, Audience, Response)', 'Few-Shot Prompting', 'Chain of Thought'],
        toolsLearned: ['ChatGPT 4o', 'PromptingGuide.ai'],
        actionItem: 'حوّل فكرة منشور ترويج لمنتج إلى مطالبة مبنية بإطار CO-STAR وقارن النتيجة بمطالبة عادية.'
      },
      {
        id: 'cnt_step3',
        title: '3. كتابة المحتوى الطويل وتحسين محركات البحث (AI SEO)',
        description: 'بناء مقالة مدونة من 2000 كلمة مقسمة هيكلياً (H1, H2, H3) مع إدراج الكلمات المفتاحية دون حشو.',
        duration: '5 ساعات',
        keyConcepts: ['Topical Authority Blueprint', 'Semantic SEO & LSI Keywords', 'Fact Checking via Grounding'],
        toolsLearned: ['Perplexity AI', 'Gemini 1.5 Pro', 'Copy.ai'],
        actionItem: 'اطلب من Perplexity إجراء بحث عن المنافسين في مجالك، ثم مرر النتائج لـ Claude لكتابة مقالة متكاملة.'
      },
      {
        id: 'cnt_step4',
        title: '4. هندسة وكتابة سيناريوهات الفيديوهات القصيرة (Reels/Shorts)',
        description: 'صياغة خطافات البداية (Hooks) الجاذبة في أول 3 ثوانٍ وتقسيم المشاهد بصرياً للذكاء الاصطناعي المرئي.',
        duration: '3 ساعات',
        keyConcepts: ['3-Second Hook Formula', 'AIDA Marketing Model', 'Visual Prompts Generation for Runway'],
        toolsLearned: ['ChatGPT Plus', 'ElevenLabs'],
        actionItem: 'اكتب سيناريو دقيقة واحدة لتيك توك، واطلب من الذكاء الاصطناعي توليد وصف كل مشهد لـ Midjourney بجانبه.'
      }
    ]
  },
  {
    id: 'video_mastery',
    title: 'مسار الإخراج الإبداعي للفيديو والمؤثرات الذكية',
    subtitle: 'تحويل السيناريوهات والصور الثابتة إلى عوالم متحركة متكاملة الأبعاد بصوت وموسيقا مؤثرة.',
    category: 'video',
    icon: 'Film',
    color: 'purple',
    level: 'متقدم',
    totalHours: '20 ساعة تدريبية',
    steps: [
      {
        id: 'vid_step1',
        title: '1. فلسفة الإخراج التوليدي: Text-to-Video مقابل Image-to-Video',
        description: 'لماذا يعد توليد الفيديو من نص مباشرة صعباً وغير منضبط، وكيف يعطي البدء بصورة عالية الدقة (Midjourney) نتائج ثابتة بنسبة 90%.',
        duration: '3 ساعات',
        keyConcepts: ['Image-to-Video Workflow', 'Keyframe Anchor', 'Camera Pan, Tilt, Zoom Prompts'],
        toolsLearned: ['Luma Dream Machine', 'Kling AI'],
        actionItem: 'ولّد صورة شخصية في Midjourney، ثم ارفعها إلى Luma واكتب مطالبة تحريك: "slow cinematic camera push-in, subtle smile".'
      },
      {
        id: 'vid_step2',
        title: '2. أدوات التحكم المتقدمة: فرشاة الحركة ومسار الكاميرا',
        description: 'استخدام فرشاة الحركة (Motion Brush) لتحديد تحريك الماء فقط أو الدخان مع إبقاء الخلفية ثابتة.',
        duration: '6 ساعات',
        keyConcepts: ['Motion Brush Masking', 'Camera Director Coordinates', 'FPS & Motion Strength'],
        toolsLearned: ['Runway Gen-3 Alpha', 'Krea AI'],
        actionItem: 'قم بتحميل صورة طبيعة فيها شلال وقم بتحريك الماء بسرعة 5 بينما تحرك الغيوم بسرعة 2 في Runway.'
      },
      {
        id: 'vid_step3',
        title: '3. هندسة الصوت، الدبلجة، والمؤثرات البصرية',
        description: 'دمج التعليق الصوتي البشري المولد بـ ElevenLabs مع شفاة المتحدث في الفيديو (Lip-Sync) وتوليد الموسيقا المرافقة.',
        duration: '6 ساعات',
        keyConcepts: ['AI Lip Syncing', 'SFX Generation from Text', 'BGM Mood Alignment'],
        toolsLearned: ['ElevenLabs', 'Suno AI', 'Sync Labs'],
        actionItem: 'أنتج إعلان مدته 15 ثانية لمنتج خيالي يحتوي على تعليق صوتي عربي وموسيقا حماسية مخصصة.'
      },
      {
        id: 'vid_step4',
        title: '4. المونتاج النهائي، رفع الدقة (4K) وتوحيد الألوان',
        description: 'تجميع المشاهد في Premiere أو CapCut، وإزالة الاهتزازات التوليدية ورفع الدقة عبر نماذج AI Enhancers.',
        duration: '5 ساعات',
        keyConcepts: ['Frame Interpolation', 'AI Upscaling to 60fps 4K', 'Color Grading Consistency'],
        toolsLearned: ['Topaz Video AI', 'CapCut AI'],
        actionItem: 'قم بتجميع مشهدين توليديين ورفع دقتهما إلى 4K مع إضافة انتقال ناعم وتأثير الإضاءة البصرية.'
      }
    ]
  }
];
