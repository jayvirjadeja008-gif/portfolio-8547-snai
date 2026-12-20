import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X } from 'lucide-react';
import { content } from '../data/content';

interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
  link?: { label: string; href: string };
}

const QUICK_CHIPS = ['Hackathon wins', 'Projects', 'Skills', 'Education', 'How to contact'];

function getBotReply(query: string): Omit<ChatMessage, 'sender'> {
  const q = query.toLowerCase();

  if (q.includes('hackathon') || q.includes('win') || q.includes('award') || q.includes('icpc')) {
    return {
      text: 'Jayvir competed in the ICPC Amritapuri Preliminary Online Round (Team LEVIATHAN), served on the Go For Gold ICPC Winter Camp Organizing Committee, and reached the Tech4Bharat Hackathon Grand Finale (Dec 2026).',
      link: { label: 'View Achievements →', href: '#achievements' },
    };
  }
  if (q.includes('project') || q.includes('built') || q.includes('swipit') || q.includes('khata') || q.includes('anaconda')) {
    return {
      text: 'Jayvir has built 8 projects: AWS Campus to Cloud Storefront, Swipit (swipit.in), Voice Khata, Devforge-SYNCRON, Supply Chain Sentinel, Cloud Cost Janitor, ANACONDA: TITAN COIL, and EcoScrap Network.',
      link: { label: 'Explore Projects →', href: '#projects' },
    };
  }
  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('quant') || q.includes('worldquant')) {
    return {
      text: 'Core stack: Python, DSA, Linux CLI, Git & GitHub, HTML5/CSS3, AI/ML Lab Work, and Quantitative Alpha Modeling on WorldQuant BRAIN (TOP500/1000/3000 universes).',
      link: { label: 'See Skills →', href: '#skills' },
    };
  }
  if (q.includes('study') || q.includes('college') || q.includes('education') || q.includes('jee')) {
    return {
      text: 'B.Tech CSE (AI & ML) at Newton School of Technology, Bengaluru (2026 to 2030), Innovation Bootcamp Graduate (Oct 2026), JEE Mains 2026: 94.85 Percentile (AIR 80,708), and JEE Advanced 2026: 131 / 360.',
      link: { label: 'View Education →', href: '#about' },
    };
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('github') || q.includes('linkedin')) {
    return {
      text: `Reach Jayvir directly at ${content.profile.email}, on LinkedIn, or on GitHub.`,
      link: { label: 'Write an email →', href: `mailto:${content.profile.email}` },
    };
  }
  if (q.includes('who') || q.includes('about') || q === 'hi' || q === 'hello') {
    return {
      text: `${content.profile.name} is a ${content.profile.role} based in ${content.profile.city}.`,
      link: { label: 'About Jayvir →', href: '#about' },
    };
  }

  return {
    text: "I only know what's on this page. Try asking about projects, hackathon wins, skills, education, or how to get in touch.",
  };
}

export function Chatbot() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: `Hi! I'm JJ.AI, a small guide to ${content.profile.name}'s work. Ask me anything about this portfolio.`,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const reply = getBotReply(trimmed);
      setTyping(false);
      setMessages((prev) => [...prev, { sender: 'bot', ...reply }]);
    }, 650);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <>
      <AnimatePresence>
        {visible && !open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => setOpen(true)}
            className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-ink-2 px-4 py-2.5 font-mono text-xs text-cream shadow-2xl transition-colors hover:border-fire cursor-pointer"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-fire text-[10px] font-bold text-cream">
              AI
            </span>
            <span>Ask JJ.AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label="Portfolio Guide Chatbot"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className="fixed right-4 bottom-4 z-[65] flex h-[460px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-cream/15 bg-ink-2 shadow-2xl sm:right-6 sm:bottom-6"
          >
            <div className="flex items-center justify-between border-b border-cream/10 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-fire font-mono text-[10px] font-bold text-cream">
                  AI
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-cream">JJ.AI Guide</span>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="text-muted hover:text-cream cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-fire text-cream'
                        : 'border border-cream/10 bg-ink text-cream/90'
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.link && (
                      <a
                        href={m.link.href}
                        onClick={() => {
                          if (m.link?.href.startsWith('#')) setOpen(false);
                        }}
                        className="mt-2 inline-block font-mono text-xs text-fire underline"
                      >
                        {m.link.label}
                      </a>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="inline-flex items-center gap-1 rounded-2xl border border-cream/10 bg-ink px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-fire" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-fire [animation-delay:0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-fire [animation-delay:0.3s]" />
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="flex gap-1.5 overflow-x-auto border-t border-cream/10 px-3 py-2">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendQuery(chip)}
                  className="shrink-0 rounded-full border border-cream/15 px-3 py-1 font-mono text-[10px] text-muted hover:border-fire hover:text-cream cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-cream/10 p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, ICPC, skills..."
                className="flex-1 bg-transparent px-2 text-xs text-cream placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-fire text-cream hover:brightness-110 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
