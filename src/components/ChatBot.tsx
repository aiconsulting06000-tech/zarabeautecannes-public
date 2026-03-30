import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Loader2, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { useLocale } from "@/i18n";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const WELCOME: Record<string, string> = {
  fr: "Bonjour et bienvenue chez Zara Beauté Cannes ! Je suis Léa, votre assistante beauté. Posez-moi toutes vos questions, je me ferai un plaisir d'y répondre.",
  en: "Hello and welcome to Zara Beauté Cannes! I'm Léa, your beauty assistant. Feel free to ask me anything, I'll be happy to help.",
  it: "Buongiorno e benvenuti da Zara Beauté Cannes! Sono Léa, la vostra assistente di bellezza. Fatemi tutte le vostre domande, sarò felice di rispondervi.",
  ar: "مرحباً وأهلاً بكم في زارا بوتيه كان! أنا ليا، مساعدتكم في عالم الجمال. اسألوني أي سؤال، يسعدني الإجابة.",
  ru: "Добро пожаловать в Zara Beauté Cannes! Я Léa, ваш бьюти-ассистент. Задавайте любые вопросы — буду рада помочь.",
  zh: "您好，欢迎来到Zara Beauté Cannes！我是Léa，您的美容助理。请随时向我提问，我很乐意为您解答。",
};

const PLACEHOLDER: Record<string, string> = {
  fr: "Posez votre question à Léa...",
  en: "Ask Léa your question...",
  it: "Fai la tua domanda a Léa...",
  ar: "...اطرح سؤالك على ليا",
  ru: "Задайте вопрос Léa...",
  zh: "向Léa提问...",
};

const QUICK_QUESTIONS: Record<string, Array<{ label: string; question: string }>> = {
  fr: [
    { label: "Quels sont vos services ?", question: "Quels types de soins proposez-vous ?" },
    { label: "Quels équipements spa avez-vous ?", question: "Quels sont les équipements de votre espace spa et bien-être ?" },
    { label: "Faites-vous le massage duo ?", question: "Est-ce que vous proposez des massages en duo ? Comment ça se passe ?" },
    { label: "C'est quoi le lifting coréen ?", question: "Pouvez-vous m'expliquer le soin visage lifting coréen ?" },
    { label: "Peut-on privatiser le spa ?", question: "Est-il possible de privatiser l'espace bien-être pour un événement ?" },
    { label: "Vous faites le lissage brésilien ?", question: "Proposez-vous le lissage brésilien kératine ? Quels sont les tarifs ?" },
  ],
  en: [
    { label: "What services do you offer?", question: "What types of treatments do you offer?" },
    { label: "What spa facilities do you have?", question: "What spa and wellness facilities do you have?" },
    { label: "Do you offer couples massage?", question: "Do you offer couples massage? How does it work?" },
    { label: "What is the Korean lifting?", question: "Can you explain the Korean lifting facial treatment?" },
    { label: "Can we book the spa privately?", question: "Is it possible to book the wellness area privately for an event?" },
    { label: "Brazilian keratin straightening?", question: "Do you offer Brazilian keratin straightening? What are the prices?" },
  ],
  it: [
    { label: "Quali servizi offrite?", question: "Che tipi di trattamenti offrite?" },
    { label: "Quali attrezzature spa avete?", question: "Quali sono le attrezzature del vostro spazio spa e benessere?" },
    { label: "Fate il massaggio di coppia?", question: "Offrite massaggi di coppia? Come funziona?" },
    { label: "Cos'è il lifting coreano?", question: "Potete spiegarmi il trattamento viso lifting coreano?" },
    { label: "Si può privatizzare la spa?", question: "È possibile privatizzare l'area benessere per un evento?" },
    { label: "Fate la stiratura brasiliana?", question: "Offrite la stiratura brasiliana alla cheratina? Quali sono i prezzi?" },
  ],
  ar: [
    { label: "ما هي خدماتكم؟", question: "ما أنواع العلاجات التي تقدمونها؟" },
    { label: "ما معدات السبا لديكم؟", question: "ما هي معدات السبا والعافية لديكم؟" },
    { label: "هل تقدمون تدليك ثنائي؟", question: "هل تقدمون تدليك للأزواج؟ كيف يعمل؟" },
    { label: "ما هو الليفتينغ الكوري؟", question: "هل يمكنكم شرح علاج الوجه بالليفتينغ الكوري؟" },
    { label: "هل يمكن حجز السبا خاصة؟", question: "هل يمكن حجز منطقة العافية بشكل خاص لحدث؟" },
    { label: "هل تقدمون فرد الكيراتين؟", question: "هل تقدمون فرد الشعر البرازيلي بالكيراتين؟ ما الأسعار؟" },
  ],
  ru: [
    { label: "Какие у вас услуги?", question: "Какие виды процедур вы предлагаете?" },
    { label: "Какое оборудование спа?", question: "Какое оборудование в вашем спа и велнес-зоне?" },
    { label: "Есть парный массаж?", question: "Вы предлагаете парный массаж? Как это работает?" },
    { label: "Что такое корейский лифтинг?", question: "Расскажите о процедуре корейского лифтинга лица?" },
    { label: "Можно арендовать спа?", question: "Можно ли арендовать велнес-зону для мероприятия?" },
    { label: "Делаете кератиновое выпрямление?", question: "Вы делаете бразильское кератиновое выпрямление? Какие цены?" },
  ],
  zh: [
    { label: "你们提供什么服务？", question: "你们提供哪些类型的护理服务？" },
    { label: "有什么水疗设施？", question: "你们的水疗和健康设施有哪些？" },
    { label: "有双人按摩吗？", question: "你们提供双人按摩吗？怎么安排？" },
    { label: "什么是韩式提升？", question: "能介绍一下韩式面部提升护理吗？" },
    { label: "可以包场水疗吗？", question: "可以为活动包场健康区吗？" },
    { label: "有巴西角蛋白拉直吗？", question: "你们提供巴西角蛋白拉直吗？价格是多少？" },
  ],
};

// Language codes for Web Speech API
const SPEECH_LANG: Record<string, string> = {
  fr: "fr-FR",
  en: "en-US",
  it: "it-IT",
  ar: "ar-SA",
  ru: "ru-RU",
  zh: "zh-CN",
};

export default function ChatBot() {
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: WELCOME[locale] || WELCOME.fr },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  // Preload voices so the first utterance uses the best voice, not the robotic default
  const [voicesReady, setVoicesReady] = useState(false);
  useEffect(() => {
    if (!window.speechSynthesis) return;
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0) setVoicesReady(true);
    };
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
  }, []);

  // Text-to-speech
  const speak = useCallback(
    (text: string) => {
      if (!voiceEnabled || !window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      // Strip markdown and emojis before speaking
      const clean = text
        .replace(/\*\*/g, "")
        .replace(/\*/g, "")
        .replace(/#{1,4}\s?/g, "")
        .replace(/`/g, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}]/gu, "")
        .replace(/📱|😊|👋|🔊|⭐/g, "")
        .trim();
      const utterance = new SpeechSynthesisUtterance(clean);
      const langCode = SPEECH_LANG[locale] || "fr-FR";
      const langPrefix = langCode.split("-")[0];
      utterance.lang = langCode;
      utterance.rate = 1.0;
      utterance.pitch = 1.05;

      // Find the best voice: prioritize Neural/Online voices (much more natural)
      const voices = window.speechSynthesis.getVoices();
      const langVoices = voices.filter((v) => v.lang.startsWith(langPrefix));

      // Priority 1: Neural voices (Microsoft Edge / Windows 11)
      let bestVoice = langVoices.find((v) =>
        v.name.toLowerCase().includes("neural") && !v.name.toLowerCase().includes("male")
      );
      // Priority 2: Online voices (Chrome)
      if (!bestVoice) bestVoice = langVoices.find((v) =>
        v.name.includes("Google") && !v.localService
      );
      // Priority 3: "Denise" or "Hortense" (Microsoft French female)
      if (!bestVoice) bestVoice = langVoices.find((v) =>
        v.name.includes("Denise") || v.name.includes("Hortense") || v.name.includes("Caroline")
      );
      // Priority 4: Any female-sounding voice
      if (!bestVoice) bestVoice = langVoices.find((v) =>
        v.name.toLowerCase().includes("female") || v.name.toLowerCase().includes("femme") || v.name.toLowerCase().includes("woman")
      );
      // Priority 5: Any voice in the right language
      if (!bestVoice && langVoices.length > 0) bestVoice = langVoices[0];

      if (bestVoice) utterance.voice = bestVoice;
      window.speechSynthesis.speak(utterance);
    },
    [locale, voiceEnabled, voicesReady]
  );

  // Speech-to-text — continuous mode, user clicks to stop
  const toggleListening = useCallback(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = SPEECH_LANG[locale] || "fr-FR";
    recognition.continuous = true;
    recognition.interimResults = true;

    let finalTranscript = "";

    recognition.onresult = (event: any) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interim = transcript;
        }
      }
      setInput((finalTranscript + interim).trim());
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, [isListening, locale]);

  const sendMessage = async (text?: string) => {
    const messageText = (text || input).trim();
    if (!messageText || loading) return;

    const userMsg: Message = { role: "user", content: messageText };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = newMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, locale }),
      });

      if (!res.ok) throw new Error("API error");

      const data = await res.json();
      const reply = data.reply;
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      speak(reply);
    } catch {
      const fallback =
        locale === "fr"
          ? "Désolée, je ne suis pas disponible pour le moment. Appelez-nous au 09 79 16 86 93."
          : "Sorry, I'm not available right now. Please call us at 09 79 16 86 93.";
      setMessages((prev) => [...prev, { role: "assistant", content: fallback }]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = QUICK_QUESTIONS[locale] || QUICK_QUESTIONS.fr;
  const showQuickQuestions = messages.length <= 1;

  return (
    <>
      {/* Floating button with label */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-[9999] flex items-center gap-3 pl-5 pr-2 py-2 rounded-full shadow-2xl transition-transform hover:scale-105 active:scale-95"
          style={{ background: "linear-gradient(135deg, #C8A55A, #A0853A)" }}
          aria-label="Chat avec Léa"
        >
          <div className="text-right">
            <p className="text-black text-[10px] font-medium leading-tight">
              {locale === "fr" ? "Une question, un conseil ?" : locale === "en" ? "Need help?" : locale === "it" ? "Una domanda?" : locale === "ar" ? "سؤال أو نصيحة؟" : locale === "ru" ? "Нужна помощь?" : "需要帮助？"}
            </p>
            <p className="text-black text-xs font-bold leading-tight">
              {locale === "fr" ? "Parlez à Léa" : "Talk to Léa"}
            </p>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black/20">
            <MessageCircle className="w-5 h-5 text-black" />
          </div>
        </button>
      )}

      {/* Chat window — large format */}
      {isOpen && (
        <div className="fixed inset-4 lg:inset-auto lg:bottom-6 lg:right-6 lg:w-[480px] lg:h-[680px] z-[9999] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-[#2a2a2a]">
          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-4"
            style={{ background: "linear-gradient(135deg, #1a1a1a, #0d0d0d)" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-lg font-serif font-bold"
                style={{ background: "linear-gradient(135deg, #C8A55A, #A0853A)", color: "#0d0d0d" }}
              >
                L
              </div>
              <div>
                <p className="text-white text-base font-semibold">
                  Léa
                  <span className="text-[#C8A55A] text-xs ml-2 font-normal">
                    {locale === "fr" ? "Assistante beauté" : locale === "en" ? "Beauty assistant" : locale === "it" ? "Assistente di bellezza" : locale === "ar" ? "مساعدة الجمال" : locale === "ru" ? "Бьюти-ассистент" : "美容助理"}
                  </span>
                </p>
                <p className="text-emerald-400 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  {locale === "fr" ? "En ligne" : locale === "en" ? "Online" : locale === "it" ? "Online" : locale === "ar" ? "متصل" : locale === "ru" ? "Онлайн" : "在线"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setVoiceEnabled(!voiceEnabled);
                  if (voiceEnabled) window.speechSynthesis?.cancel();
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  voiceEnabled
                    ? "bg-[#C8A55A]/15 text-[#C8A55A] border border-[#C8A55A]/30 hover:bg-[#C8A55A]/25"
                    : "bg-white/5 text-white/40 border border-white/10 hover:bg-white/10"
                }`}
                aria-label={voiceEnabled ? "Mute" : "Unmute"}
                title={voiceEnabled ? (locale === "fr" ? "Désactiver la voix" : "Mute voice") : (locale === "fr" ? "Activer la voix" : "Enable voice")}
              >
                {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{voiceEnabled ? (locale === "fr" ? "Voix" : "Voice") : (locale === "fr" ? "Muet" : "Muted")}</span>
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  window.speechSynthesis?.cancel();
                }}
                className="text-white/40 hover:text-white transition-colors p-1"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto px-5 py-4 space-y-4"
            style={{ background: "#0d0d0d" }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}
              >
                {msg.role === "assistant" && (
                  <div
                    className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-serif font-bold mt-1"
                    style={{ background: "#C8A55A", color: "#0d0d0d" }}
                  >
                    L
                  </div>
                )}
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user" ? "rounded-br-sm" : "rounded-bl-sm"
                  }`}
                  style={
                    msg.role === "user"
                      ? { background: "#C8A55A", color: "#0d0d0d" }
                      : { background: "#1a1a1a", color: "#e6dcc8", border: "1px solid #2a2a2a" }
                  }
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start gap-2">
                <div
                  className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-serif font-bold mt-1"
                  style={{ background: "#C8A55A", color: "#0d0d0d" }}
                >
                  L
                </div>
                <div
                  className="px-4 py-3 rounded-2xl rounded-bl-sm"
                  style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
                >
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#C8A55A] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#C8A55A] animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-[#C8A55A] animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick questions */}
          {showQuickQuestions && (
            <div className="px-5 py-3 space-y-2" style={{ background: "#0d0d0d", borderTop: "1px solid #1a1a1a" }}>
              <p className="text-[10px] tracking-[0.15em] uppercase text-white/30 font-medium">
                {locale === "fr" ? "Questions fréquentes" : locale === "en" ? "Popular questions" : locale === "it" ? "Domande frequenti" : locale === "ar" ? "أسئلة شائعة" : locale === "ru" ? "Частые вопросы" : "常见问题"}
              </p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(q.question)}
                    className="text-xs px-3 py-1.5 rounded-full border border-[#2a2a2a] text-[#C8A55A] hover:bg-[#1a1a1a] transition-colors"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input bar */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ background: "#141414", borderTop: "1px solid #2a2a2a" }}
          >
            <button
              onClick={toggleListening}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
                isListening ? "animate-pulse" : ""
              }`}
              style={{
                background: isListening ? "#C8A55A" : "#1a1a1a",
                border: `1px solid ${isListening ? "#C8A55A" : "#2a2a2a"}`,
              }}
              aria-label={isListening ? "Stop" : "Microphone"}
              title={locale === "fr" ? "Parler à Léa" : "Talk to Léa"}
            >
              {isListening ? (
                <MicOff className="w-4 h-4 text-black" />
              ) : (
                <Mic className="w-4 h-4 text-[#C8A55A]" />
              )}
            </button>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder={PLACEHOLDER[locale] || PLACEHOLDER.fr}
              className="flex-1 bg-[#1a1a1a] text-white text-sm px-4 py-2.5 rounded-full border border-[#2a2a2a] outline-none focus:border-[#C8A55A] placeholder:text-white/30 transition-colors"
              disabled={loading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity disabled:opacity-30 flex-shrink-0"
              style={{ background: "#C8A55A" }}
              aria-label="Send"
            >
              <Send className="w-4 h-4 text-black" />
            </button>
          </div>

          {/* Footer */}
          <div className="px-4 py-2 text-center" style={{ background: "#0a0a0a" }}>
            <p className="text-[10px] text-white/20">
              {locale === "fr"
                ? "Réponses générées par IA. Vérifiez les informations."
                : "AI-generated responses. Please verify information."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
