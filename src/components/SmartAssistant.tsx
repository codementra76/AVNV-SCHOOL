import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { schoolInfo } from '../data/school';
import { classStrengths, totalStudents } from '../data/students';
import { staffMembers, totalStaffCount } from '../data/faculty';
import { useApp } from '../context/AppContext';

interface AssistantLink {
  label: string;
  to: string;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  links?: AssistantLink[];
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
          'Who is the headmaster?',
          'How many students?',
          'Class X students',
          'IT vocational teacher',
          'DISE code',
          'Mathematics teachers',
          'Robotics & Canva',
          'School location',
        ]
      : [
          'ప్రధానోపాధ్యాయులు ఎవరు?',
          'మొత్తం విద్యార్థులు',
          'Class X విద్యార్థులు',
          'ఐటీ ఉపాధ్యాయులు',
          'DISE కోడ్',
          'గణిత ఉపాధ్యాయులు',
          'రోబోటిక్స్ & కాన్వా',
          'పాఠశాల చిరునామా',
        ];

  const getAnswer = (query: string): { text: string; links?: AssistantLink[] } => {
    const q = query.toLowerCase();

    if (q.includes('headmaster') || q.includes('principal') || q.includes('ప్రధానోపాధ్యాయ')) {
      return {
        text:
          language === 'en'
            ? `The Headmaster of ${schoolInfo.name} is ${schoolInfo.headmaster.name}.`
            : `${schoolInfo.name} ప్రధానోపాధ్యాయులు ${schoolInfo.headmaster.name}.`,
        links: [
          { label: t.nav.about, to: '/about' },
          { label: t.nav.faculty, to: '/faculty' },
        ],
      };
    }

    if (q.includes('dise') || q.includes('udise') || q.includes('కోడ్')) {
      return {
        text:
          language === 'en'
            ? `The DISE Code of ${schoolInfo.name} is ${schoolInfo.diseCode}.`
            : `${schoolInfo.name} DISE కోడ్: ${schoolInfo.diseCode}.`,
        links: [
          { label: t.nav.about, to: '/about' },
          { label: t.nav.contact, to: '/contact' },
        ],
      };
    }

    // Specific class strength queries (Class VI - X)
    const classMatch = q.match(/\bclass\s*(vi|vii|viii|ix|x|6|7|8|9|10)\b/i);
    if (classMatch) {
      const token = classMatch[1].toLowerCase();
      const map: Record<string, string> = {
        vi: 'Class VI',
        '6': 'Class VI',
        vii: 'Class VII',
        '7': 'Class VII',
        viii: 'Class VIII',
        '8': 'Class VIII',
        ix: 'Class IX',
        '9': 'Class IX',
        x: 'Class X',
        '10': 'Class X',
      };
      const found = classStrengths.find((c) => c.className === map[token]);
      if (found) {
        return {
          text:
            language === 'en'
              ? `${found.className} has ${found.students} students (out of ${totalStudents} total students across Classes VI to X).`
              : `${found.className} లో ${found.students} మంది విద్యార్థులు ఉన్నారు (మొత్తం ${totalStudents} మందిలో).`,
          links: [{ label: t.nav.academics, to: '/academics' }],
        };
      }
    }

    if (q.includes('student') || q.includes('strength') || q.includes('how many') || q.includes('విద్యార్థులు')) {
      const breakdown = classStrengths.map((c) => `${c.className}: ${c.students}`).join(', ');
      return {
        text:
          language === 'en'
            ? `There are ${totalStudents} students studying in Classes ${schoolInfo.classesOffered} (${breakdown}).`
            : `VI నుండి X తరగతులలో మొత్తం ${totalStudents} మంది విద్యార్థులు ఉన్నారు (${breakdown}).`,
        links: [{ label: t.nav.academics, to: '/academics' }],
      };
    }

    if (q.includes('class') || q.includes('grade') || q.includes('తరగత')) {
      return {
        text:
          language === 'en'
            ? `${schoolInfo.name} offers Classes ${schoolInfo.classesOffered} (5 grade levels) as a ${pick(schoolInfo.schoolType)}.`
            : `${schoolInfo.name} లో VI నుండి X తరగతుల వరకు (5 తరగతి స్థాయిలు) బోధించబడుతున్నాయి.`,
        links: [{ label: t.nav.academics, to: '/academics' }],
      };
    }

    if (q.includes('robot') || q.includes('రోబోటిక్స్')) {
      const robotics = staffMembers.find((s) => s.designation.toLowerCase().includes('robotics'));
      return {
        text:
          language === 'en'
            ? `The Robotics Instructor is ${robotics?.name ?? 'Sri Jeevan'} (listed under Special Instructors).`
            : `రోబోటిక్స్ శిక్షకులు ${robotics?.name ?? 'Sri Jeevan'}.`,
        links: [
          { label: t.nav.itVocational, to: '/it-vocational' },
          { label: t.nav.faculty, to: '/faculty' },
        ],
      };
    }

    if (q.includes('canva') || q.includes('graphic') || q.includes('కాన్వా')) {
      const canva = staffMembers.find((s) => s.designation.toLowerCase().includes('canva'));
      return {
        text:
          language === 'en'
            ? `The Canva Lab Instructor is ${canva?.name ?? 'Sri Swathi'} (subject to administrator spelling review).`
            : `కాన్వా ల్యాబ్ శిక్షకులు ${canva?.name ?? 'Sri Swathi'}.`,
        links: [
          { label: t.nav.itVocational, to: '/it-vocational' },
          { label: t.nav.faculty, to: '/faculty' },
        ],
      };
    }

    if (q.includes('it') || q.includes('vocational') || q.includes('computer') || q.includes('ఐటీ')) {
      const itTeacher = staffMembers.find((s) => s.id === 'staff-28');
      const compTeacher = staffMembers.find((s) => s.id === 'staff-25');
      return {
        text:
          language === 'en'
            ? `The IT/ITES Vocational Teacher is ${itTeacher?.name}, and the Computer Teacher is ${compTeacher?.name}. Other vocational instructors include Smt. M. Mallika (Healthcare) and Smt. B. Sharmila (Electronics).`
            : `IT/ITES వృత్తి విద్యా ఉపాధ్యాయులు ${itTeacher?.name}, మరియు కంప్యూటర్ ఉపాధ్యాయులు ${compTeacher?.name}.`,
        links: [
          { label: t.nav.itVocational, to: '/it-vocational' },
          { label: t.nav.faculty, to: '/faculty' },
        ],
      };
    }

    if (q.includes('math') || q.includes('గణిత')) {
      const mathTeachers = staffMembers
        .filter((s) => s.department === 'Mathematics')
        .map((s) => s.name)
        .join(', ');
      return {
        text:
          language === 'en'
            ? `Mathematics School Assistants listed on the faculty board: ${mathTeachers}.`
            : `గణిత ఉపాధ్యాయులు: ${mathTeachers}.`,
        links: [{ label: t.nav.faculty, to: '/faculty' }],
      };
    }

    if (q.includes('teacher') || q.includes('staff') || q.includes('faculty') || q.includes('ఉపాధ్యాయ')) {
      return {
        text:
          language === 'en'
            ? `There are ${totalStaffCount} listed staff members across School Leadership, Teaching Faculty, Deputation Teachers, and Physical Education, Vocational & Special Instructors.`
            : `పాఠశాలలో మొత్తం ${totalStaffCount} మంది సిబ్బంది జాబితాలో ఉన్నారు.`,
        links: [{ label: t.nav.faculty, to: '/faculty' }],
      };
    }

    if (q.includes('locat') || q.includes('address') || q.includes('where') || q.includes('చిరునామా')) {
      return {
        text:
          language === 'en'
            ? `${schoolInfo.name} is located at ${schoolInfo.location.fullAddress.en}. Landmark: ${schoolInfo.location.landmark.en}.`
            : `${schoolInfo.name} చిరునామా: ${schoolInfo.location.fullAddress.te}. గుర్తు: ${schoolInfo.location.landmark.te}.`,
        links: [{ label: t.nav.contact, to: '/contact' }],
      };
    }

    if (q.includes('project') || q.includes('digital campus') || q.includes('ప్రాజెక్ట్')) {
      return {
        text:
          language === 'en'
            ? 'Our IT Vocational Student Project is "AVN Digital Campus" — a digital school portal designed to improve access to school information, academic resources, faculty details, and student innovations.'
            : 'మా ఐటీ వృత్తి విద్యా విద్యార్థి ప్రాజెక్ట్ "AVN డిజిటల్ క్యాంపస్".',
        links: [{ label: t.nav.projects, to: '/student-projects' }],
      };
    }

    if (q.includes('phone') || q.includes('email') || q.includes('timing') || q.includes('result') || q.includes('award')) {
      return {
        text:
          language === 'en'
            ? 'Verified phone numbers, email addresses, official timings, examination results, and awards are not published yet and will only be added once officially confirmed by the school.'
            : 'ధృవీకరించబడిన ఫోన్, ఇమెయిల్, పరీక్షా ఫలితాలు మరియు అవార్డులు పాఠశాల నిర్ధారించిన తర్వాత మాత్రమే చేర్చబడతాయి.',
        links: [{ label: t.nav.contact, to: '/contact' }],
      };
    }

    return {
      text:
        language === 'en'
          ? 'I answer strictly from verified school data: Headmaster, 480 students (Classes VI–X), DISE 28111990656, 31 staff members, Mathematics/IT/Robotics/Canva instructors, AVN Digital Campus, or campus location.'
          : 'ప్రధానోపాధ్యాయులు, 480 మంది విద్యార్థులు (VI–X), DISE 28111990656, 31 మంది ఉపాధ్యాయులు, ఐటీ/రోబోటిక్స్/కాన్వా శిక్షకులు లేదా చిరునామా గురించి అడగండి.',
      links: [
        { label: t.nav.about, to: '/about' },
        { label: t.nav.academics, to: '/academics' },
        { label: t.nav.faculty, to: '/faculty' },
      ],
    };
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const reply = getAnswer(trimmed);
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: reply.text,
        links: reply.links,
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 320);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            className="mb-3 flex h-[480px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-white shadow-2xl dark:bg-[#0B1F3A]"
            role="dialog"
            aria-label={t.assistant.name}
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#0B1F3A] to-[#142D4E] px-4 py-3.5 text-white">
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
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-[#F1F5F9]/60 p-4 dark:bg-[#061224]/70"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'rounded-br-sm bg-[#0B1F3A] text-white dark:bg-[#D4AF37] dark:text-[#0B1F3A]'
                        : 'rounded-bl-sm bg-white text-slate-700 dark:bg-[#0B1F3A] dark:text-slate-100'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5 border-t border-slate-100 pt-2 dark:border-white/10">
                        {msg.links.map((lk) => (
                          <Link
                            key={lk.to}
                            to={lk.to}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#0D9488]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E] transition hover:bg-[#0D9488] hover:text-white dark:text-[#5EEAD4]"
                          >
                            <span>{lk.label}</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        ))}
                      </div>
                    )}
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
                  className="shrink-0 rounded-full border border-[#0D9488]/35 bg-[#0D9488]/10 px-2.5 py-1 text-[11px] font-medium text-[#0F766E] transition hover:bg-[#0D9488] hover:text-white dark:text-[#5EEAD4]"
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
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#E8CC6B] transition hover:bg-[#142D4E] dark:bg-[#D4AF37] dark:text-[#0B1F3A]"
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
        className="group flex items-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#0B1F3A] px-4 py-3 text-white shadow-2xl transition hover:scale-105 hover:bg-[#142D4E]"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#0D9488] text-[#0B1F3A]">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden text-xs font-bold tracking-wide sm:inline">{t.assistant.name}</span>
        <Sparkles className="hidden h-3.5 w-3.5 text-[#E8CC6B] sm:inline" />
      </button>
    </div>
  );
};
