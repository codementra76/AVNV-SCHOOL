import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { useApp } from '../context/AppContext';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

export const SmartAssistant: React.FC = () => {
  const { language, pick, t } = useApp();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', sender: 'bot', text: t.assistant.greeting },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ id: 'welcome-' + language, sender: 'bot', text: t.assistant.greeting }]);
  }, [language, t.assistant.greeting]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const quickReplies =
    language === 'en'
      ? [
          'School Location',
          'School Timings',
          'IT Vocational',
          'Student Projects',
          'Academic Programs',
          'Facilities',
          'Contact Info',
        ]
      : [
          'పాఠశాల చిరునామా',
          'పాఠశాల వేళలు',
          'ఐటీ వృత్తి విద్య',
          'విద్యార్థి ప్రాజెక్టులు',
          'విద్యా కార్యక్రమాలు',
          'సదుపాయాలు',
          'సంప్రదింపు వివరాలు',
        ];

  const getAnswer = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes('locat') || q.includes('address') || q.includes('where') || q.includes('చిరునామా') || q.includes('ఎక్కడ')) {
      return language === 'en'
        ? `${schoolConfig.identity.name} (${schoolConfig.identity.shortName}) is located at ${schoolConfig.location.fullAddress.en}. Landmark: ${schoolConfig.location.landmark.en}.`
        : `${schoolConfig.identity.name} (${schoolConfig.identity.shortName}) చిరునామా: ${schoolConfig.location.fullAddress.te}. గుర్తు: ${schoolConfig.location.landmark.te}.`;
    }

    if (q.includes('time') || q.includes('timing') || q.includes('hour') || q.includes('open') || q.includes('వేళలు')) {
      return language === 'en'
        ? `School timings are ${schoolConfig.location.timings.en}.`
        : `పాఠశాల వేళలు: ${schoolConfig.location.timings.te}.`;
    }

    if (q.includes('it') || q.includes('vocational') || q.includes('computer') || q.includes('ఐటీ') || q.includes('వృత్తి')) {
      return language === 'en'
        ? 'Information Technology Vocational Education is a special highlight of A.V.N (V) M.C.H. School. Proposed learning topics include Computer Fundamentals, Digital Literacy, HTML & CSS, JavaScript, Website Development, Office Tools, Computer Hardware, Cyber Safety, Programming Fundamentals, and AI Awareness (subject to actual curriculum).'
        : 'ఇన్ఫర్మేషన్ టెక్నాలజీ వృత్తి విద్య మా పాఠశాల ప్రత్యేక ఆకర్షణ. ఇందులో కంప్యూటర్ ప్రాథమికాంశాలు, డిజిటల్ అక్షరాస్యత, HTML & CSS, JavaScript, వెబ్‌సైట్ అభివృద్ధి, ఆఫీస్ టూల్స్, హార్డ్‌వేర్, సైబర్ భద్రత మరియు AI అవగాహన అంశాలు ఉన్నాయి.';
    }

    if (q.includes('project') || q.includes('exhibition') || q.includes('innovation') || q.includes('ప్రాజెక్ట్')) {
      return language === 'en'
        ? 'Our featured completed submission for the District-Level IT Vocational Student Project Exhibition is "Digital School Portal – Connecting Education with Technology." We also showcase 5 proposed demonstration concepts across AI Awareness, Digital Education, Science, Social Awareness, and Innovative Solutions.'
        : 'జిల్లా స్థాయి ఐటీ వృత్తి విద్యా ప్రదర్శన కోసం రూపొందించిన "డిజిటల్ స్కూల్ పోర్టల్" మా ప్రధాన ప్రాజెక్ట్. దీనితో పాటు 5 ప్రతిపాదిత విద్యార్థి ప్రాజెక్ట్ నమూనాలు ఉన్నాయి.';
    }

    if (q.includes('academ') || q.includes('subject') || q.includes('curriculum') || q.includes('విద్యా')) {
      return language === 'en'
        ? 'Academic areas covered on this portal include Mathematics, Science, Social Studies, Languages, Information Technology, Physical Education, and Vocational Education. Exact class offerings and medium of instruction are configurable and subject to school confirmation.'
        : 'విద్యా విభాగాలలో గణితం, విజ్ఞాన శాస్త్రం, సాంఘిక శాస్త్రం, భాషలు, ఐటీ, వ్యాయామ విద్య మరియు వృత్తి విద్య ఉన్నాయి (తరగతులు మరియు మాధ్యమం పాఠశాల నిర్ధారణకు లోబడి ఉంటాయి).';
    }

    if (q.includes('facilit') || q.includes('lab') || q.includes('library') || q.includes('సదుపాయ')) {
      return language === 'en'
        ? 'Facility sections showcase the IT Computer Learning Environment, Classrooms, Library, Science Learning Aids, Playground, Drinking Water Amenities, and Digital Learning Resources. Entries other than confirmed program highlights remain clearly marked as subject to school confirmation.'
        : 'పాఠశాల సదుపాయాల విభాగంలో ఐటీ ల్యాబ్, తరగతి గదులు, గ్రంథాలయం, విజ్ఞాన శాస్త్ర వసతులు, క్రీడా మైదానం మరియు తాగునీరు ఉన్నాయి (అధికారిక నిర్ధారణకు లోబడి).';
    }

    if (q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('సంప్రద')) {
      return language === 'en'
        ? `${pick(schoolConfig.contact.officeHoursNote)} You can visit the school near Jagannadha Temple, Gujarathipeta, Srikakulam – 532005, or test the demonstration enquiry form in the Contact section.`
        : `${pick(schoolConfig.contact.officeHoursNote)} చిరునామా: జగన్నాథ ఆలయం సమీపంలో, గుజరాతిపేట, శ్రీకాకుళం – 532005.`;
    }

    return language === 'en'
      ? 'I can help with verified information about School Location, Timings, Academic Programs, IT Vocational Education, Student Projects, Facilities, and Contact Info. Try clicking one of the quick-reply buttons below!'
      : 'నేను పాఠశాల చిరునామా, వేళలు, విద్యా కార్యక్రమాలు, ఐటీ వృత్తి విద్య, విద్యార్థి ప్రాజెక్టులు, సదుపాయాలు మరియు సంప్రదింపు వివరాలపై సమాచారం ఇవ్వగలను. క్రింది బటన్లను ప్రయత్నించండి!';
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: getAnswer(trimmed),
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 420);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-3 flex h-[480px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-white shadow-2xl dark:bg-[#0B1F3A]"
            role="dialog"
            aria-label={t.assistant.name}
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#0B1F3A] to-[#132E53] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/20 text-[#E8CC6B]">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold">{t.assistant.name}</h3>
                  <p className="text-[10px] text-[#5EEAD4]">{t.assistant.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AVN Smart Assistant"
                className="rounded-full p-1 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F1F5F9]/60 p-4 dark:bg-[#061224]/70">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'rounded-br-sm bg-[#0B1F3A] text-white dark:bg-[#D4AF37] dark:text-[#061224]'
                        : 'rounded-bl-sm bg-white text-slate-700 dark:bg-[#0B1F3A] dark:text-slate-100'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1 rounded-2xl bg-white px-4 py-2.5 dark:bg-[#0B1F3A]">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0D9488]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0D9488] [animation-delay:0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0D9488] [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Replies */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-[#0B1F3A]">
              {quickReplies.map((qr) => (
                <button
                  key={qr}
                  type="button"
                  onClick={() => sendMessage(qr)}
                  className="shrink-0 rounded-full border border-[#0D9488]/35 bg-[#0D9488]/10 px-2.5 py-1 text-[11px] font-medium text-[#0D9488] transition hover:bg-[#0D9488] hover:text-white dark:text-[#5EEAD4]"
                >
                  {qr}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-[#0B1F3A]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.assistant.placeholder}
                className="flex-1 rounded-xl border border-slate-200 bg-[#F1F5F9] px-3 py-2 text-xs text-[#0B1F3A] focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
              <button
                type="submit"
                aria-label={t.assistant.send}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#E8CC6B] transition hover:bg-[#132E53] dark:bg-[#D4AF37] dark:text-[#061224]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            <div className="bg-slate-50 px-3 py-1 text-center text-[10px] text-slate-500 dark:bg-[#061224] dark:text-slate-400">
              {t.assistant.disclaimer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t.assistant.name}
        className="group flex items-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#0B1F3A] px-4 py-3 text-white shadow-2xl transition hover:scale-105 hover:bg-[#132E53]"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#0D9488] text-[#061224]">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden text-xs font-bold tracking-wide sm:inline">{t.assistant.name}</span>
        <Sparkles className="hidden h-3.5 w-3.5 text-[#E8CC6B] sm:inline" />
      </button>
    </div>
  );
};
