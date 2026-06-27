import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialization of Gemini client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    genAIClient = new GoogleGenAI({ apiKey: key });
  }
  return genAIClient;
}

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// AI Prompt Optimizer & Explainer
app.post("/api/optimize-prompt", async (req, res) => {
  try {
    const { idea, targetType } = req.body;
    if (!idea || !targetType) {
      return res.status(400).json({ error: "الرجاء إدخال الفكرة وتحديد نوع النموذج" });
    }

    const ai = getGenAI();
    let systemPrompt = "";

    if (targetType === "midjourney" || targetType === "sd" || targetType === "flux") {
      systemPrompt = `أنت خبير محترف في هندسة المطالبات (Prompt Engineering) لنماذج توليد الصور مثل Midjourney v6 و Stable Diffusion XL و Flux.1.
مهمتك هي تحويل فكرة المستخدم البسيطة إلى مطالبة احترافية فائقة الدقة باللغة الإنجليزية، مع تقديم شرح تفصيلي باللغة العربية لكل عنصر تم إضافته ليتعلم المستخدم.

أجب بصيغة JSON حصراً على النحو التالي:
{
  "optimizedPrompt": "المطالبة الإنجليزية الاحترافية المليئة بالتفاصيل والإضاءة والكاميرا",
  "arabicTranslation": "ترجمة المطالبة الاحترافية للعربية",
  "negativePrompt": "blurry, low quality, distorted, bad anatomy, artifacts, watermark",
  "recommendedParams": {
    "aspectRatio": "--ar 16:9 أو 1:1 حسب الموضوع",
    "style": "Cinematic / Photorealistic / Digital Art / Concept Art",
    "cfgScale": "7",
    "steps": "30"
  },
  "breakdown": [
    { "tag": "اسم الكلمة المفتاحية في المطالبة", "reason": "شرح بالعربية لماذا أضفناها (مثلاً: لإعطاء عمق في الإضاءة أو تحديد نوع العدسة)" }
  ],
  "expertTip": "نصيحة ذهبية قصيرة لتعلم توليد هذا النوع من الصور"
}`;
    } else {
      // Content / Copywriting
      systemPrompt = `أنت خبير محترف في هندسة المطالبات لصناعة المحتوى والكتابة بالذكاء الاصطناعي (ChatGPT, Claude, Gemini).
مهمتك هي تحويل فكرة المستخدم إلى هيكل مطالبة (Prompt Template) احترافي يطبق إطارات مثل CO-STAR أو RTF (Role, Task, Format) ليعطي أفضل مخرجات نصية.

أجب بصيغة JSON حصراً على النحو التالي:
{
  "optimizedPrompt": "المطالبة الاحترافية الجاهزة للنسخ (بالعربية أو الإنجليزية حسب فكرة المستخدم)",
  "arabicTranslation": "شرح الهدف من المطالبة",
  "negativePrompt": "تجنب الحشو، تجنب العبارات الروبوتية المكررة",
  "recommendedParams": {
    "aspectRatio": "N/A",
    "style": "إبداعي مقنع / أكاديمي / تسويقي جذّاب",
    "cfgScale": "Temperature: 0.7",
    "steps": "Top-P: 0.9"
  },
  "breakdown": [
    { "tag": "تحديد الدور (Role)", "reason": "لماذا حددنا للذكاء الاصطناعي شخصية خبير تسويق مثلاً" },
    { "tag": "السياق والهدف (Context)", "reason": "توضيح الجمهور المستهدف ونبرة الصوت" }
  ],
  "expertTip": "نصيحة عملية لكتابة محتوى متصدر وغير آلي"
}`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `فكرة المستخدم: "${idea}"\nالنموذج المستهدف: ${targetType}`,
      config: {
        responseMimeType: "application/json",
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const responseText = response.text || "{}";
    const parsed = JSON.parse(responseText);
    res.json(parsed);
  } catch (error: any) {
    console.error("Error optimizing prompt:", error);
    res.status(500).json({ error: error.message || "حدث خطأ أثناء معالجة المطالبة" });
  }
});

// Interactive AI Concept Explainer (Ask AI Teacher)
app.post("/api/explain-concept", async (req, res) => {
  try {
    const { question, level } = req.body;
    if (!question) {
      return res.status(400).json({ error: "الرجاء طرح سؤال" });
    }

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `السؤال حول الذكاء الاصطناعي التوليدي: "${question}"\nالمستوى التعليمي المطلوب: ${level || "مبتدئ"}`,
      config: {
        systemInstruction: `أنت الأستاذ "توليدو"، خبير عربي ودود ومبسط في الذكاء الاصطناعي التوليدي (Generative AI).
اشرح المفهوم بأسلوب شيق وواضح جداً مدعوم بمثال من الحياة اليومية، وقسّم الإجابة إلى نقاط رئيسية سريعة الفهم.`,
        temperature: 0.6,
      },
    });

    res.json({ answer: response.text });
  } catch (error: any) {
    console.error("Error explaining concept:", error);
    res.status(500).json({ error: "حدث خطأ أثناء الاتصال بالمساعد الذكي" });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
