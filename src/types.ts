export type CategoryType = 'all' | 'image' | 'content' | 'video' | 'audio' | 'courses' | 'prompts';

export type PricingType = 'free' | 'freemium' | 'paid' | 'open-source';

export type DifficultyLevel = 'مبتدئ' | 'متوسط' | 'متقدم' | 'خبير';

export interface ResourceItem {
  id: string;
  name: string;
  englishName: string;
  category: 'image' | 'content' | 'video' | 'audio' | 'courses' | 'tools';
  description: string;
  url: string;
  iconName: string; // Lucide icon identifier or image badge
  pricing: PricingType;
  difficulty: DifficultyLevel;
  tags: string[];
  features: string[];
  bestFor: string;
  rating: number;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  duration: string;
  keyConcepts: string[];
  toolsLearned: string[];
  actionItem: string;
}

export interface LearningRoadmap {
  id: string;
  title: string;
  subtitle: string;
  category: 'image' | 'content' | 'video' | 'prompting';
  icon: string;
  color: string; // Tailwind color accent
  level: DifficultyLevel;
  totalHours: string;
  steps: RoadmapStep[];
}

export interface PromptTemplateItem {
  id: string;
  title: string;
  category: 'portraits' | 'products' | 'architecture' | 'copywriting' | 'marketing' | 'logos';
  promptEn: string;
  promptAr: string;
  negativePrompt?: string;
  model: 'Midjourney v6' | 'Stable Diffusion XL' | 'Flux.1' | 'ChatGPT / Gemini' | 'DALL-E 3';
  parameters: {
    ar?: string;
    style?: string;
    cfg?: string;
  };
  tags: string[];
  previewUrl?: string;
  tips: string;
}

export interface OptimizedPromptResponse {
  optimizedPrompt: string;
  arabicTranslation: string;
  negativePrompt?: string;
  recommendedParams: {
    aspectRatio: string;
    style: string;
    cfgScale: string;
    steps: string;
  };
  breakdown: {
    tag: string;
    reason: string;
  }[];
  expertTip: string;
}

export type TabType = 'home' | 'simulator' | 'optimizer' | 'roadmaps' | 'directory' | 'prompts';
