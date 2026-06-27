import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, BookOpen, AlertCircle } from 'lucide-react';

interface TeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  sender: 'ai' | 'user';
  text: string;
}

export const TeacherModal: React.FC<TeacherModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: 'أهلاً بك يا صديقي في أكاديمية المبدع التوليدي! أنا الأستاذ "توليدو"، معلمك الخاص في الذكاء الاصطناعي التوليدي. اسألني عن أي مصطلح أو أداة غامضة (مثل LoRA أو ControlNet أو نبرة كتابة المحتوى) وسأشرحها لك بمثال بسيط جداً!',
    },
  ]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<'مبتدئ' | 'متوسط' | 'متقدم'>('مبتدئ');
  const [isTyping, setIsTyping] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuestion.trim() || isTyping) return;

    const userQ = inputQuestion.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userQ }]);
    setInputQuestion('');
    setIsTyping(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/explain-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userQ, level: selectedLevel }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'فشل الاتصال بالأستاذ توليدو');
      }

      setMessages((prev) => [...prev, { sender: 'ai', text: data.answer }]);
    } catch (err: any) {
      setErrorMsg(err.message || 'حدث خطأ في الاتصال بالمساعد');
    } finally {
      setIsTyping(false);
    }
  };

  const quickQuestions = [
    'ما هو الفرق بين Midjourney و Stable Diffusion؟',
    'ما معنى LoRA في تدريب النماذج؟',
    'كيف أجعل المقالة المكتوبة بالذكاء الاصطناعي تبدو بشرية؟',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-[680px] max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Bot className="w-6 h-6 text-white animate-bounce" />
            </div>
            <div>
              <h3 className="font-black text-base md:text-lg">اسأل الأستاذ "توليدو" التفاعلي (AI Teacher)</h3>
              <span className="text-xs text-indigo-300 font-semibold block">مساعدك الذكي لتبسيط مفاهيم GenAI</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 bg-slate-800 hover:bg-slate-700 rounded-xl flex items-center justify-center text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Level Selector Toolbar */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
          <span className="font-bold text-slate-600 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-indigo-600" /> مستوى التبسيط المطلوب:
          </span>
          <div className="flex gap-1.5">
            {(['مبتدئ', 'متوسط', 'متقدم'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  selectedLevel === lvl
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 max-w-[85%] ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-xs ${
                  msg.sender === 'user' ? 'bg-slate-900' : 'bg-indigo-600 shadow-md shadow-indigo-100'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div
                className={`p-4 rounded-2xl text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white rounded-tl-xs'
                    : 'bg-white text-slate-800 border border-slate-200 shadow-sm rounded-tr-xs'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-3 mr-auto">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                <Bot className="w-5 h-5 animate-spin" />
              </div>
              <div className="p-4 bg-white border border-slate-200 rounded-2xl text-xs text-slate-500 font-medium animate-pulse">
                الأستاذ توليدو يفكر ويبسط الإجابة لك الآن...
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Quick Question Pills */}
        <div className="px-6 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5 items-center">
          <span className="text-[11px] font-bold text-slate-400">أسئلة شائعة:</span>
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setInputQuestion(q)}
              className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-md text-[11px] font-bold transition-colors truncate max-w-[220px]"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Footer */}
        <form onSubmit={handleAsk} className="p-4 bg-white border-t border-slate-200 flex items-center gap-3">
          <input
            type="text"
            placeholder="اطرح سؤالك هنا (مثلاً: ما هو الفرق بين الصورة النقطية والفكتور التوليدي؟)..."
            value={inputQuestion}
            onChange={(e) => setInputQuestion(e.target.value)}
            disabled={isTyping}
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:border-indigo-500 transition-all"
          />

          <button
            type="submit"
            disabled={!inputQuestion.trim() || isTyping}
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-100 transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer text-sm"
          >
            <span>إرسال</span>
            <Send className="w-4 h-4 rotate-180" />
          </button>
        </form>
      </div>
    </div>
  );
};
