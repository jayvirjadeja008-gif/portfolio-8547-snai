import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { content } from '../data/content';
import { SectionLabel } from './SectionLabel';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentInfo, setSentInfo] = useState<{ gmailUrl: string } | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanMsg) {
      setError('Please enter both your name and message.');
      setSentInfo(null);
      return;
    }

    setError('');
    const subject = encodeURIComponent(`Portfolio enquiry from ${cleanName}`);
    const body = encodeURIComponent(cleanMsg);
    const mailtoUrl = `mailto:${content.profile.email}?subject=${subject}&body=${body}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      content.profile.email
    )}&su=${subject}&body=${body}`;

    try {
      await navigator.clipboard?.writeText(
        `To: ${content.profile.email}\nSubject: Portfolio enquiry from ${cleanName}\n\n${cleanMsg}`
      );
    } catch {
      // Clipboard may be unavailable in some contexts; continue to mailto
    }

    const a = document.createElement('a');
    a.href = mailtoUrl;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setSentInfo({ gmailUrl });
  };

  return (
    <section id="contact" className="mx-auto max-w-[1320px] px-6 py-24 md:px-12 md:py-32">
      <SectionLabel left="09 / CONTACT" right="LET'S MAKE IT HAPPEN" />

      <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-ink-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
        <span>HACKATHON TEAMS · AI/ML PROJECTS · QUANT COLLABORATIONS</span>
      </div>

      <h2 className="font-display text-6xl leading-[0.88] uppercase tracking-tight text-cream sm:text-8xl">
        LET&apos;S BUILD
        <span className="block font-serif italic font-normal lowercase text-fire">something.</span>
      </h2>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left details */}
        <div className="space-y-8 lg:col-span-5">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">EMAIL</div>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${content.profile.email}`}
                className="text-lg font-medium text-cream hover:text-fire transition-colors"
              >
                {content.profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cream hover:border-fire hover:text-fire cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-fire" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? 'COPIED ✓' : 'COPY'}</span>
              </button>
            </div>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">LOCATION</div>
            <p className="mt-2 text-lg text-cream">{content.profile.city}</p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">CONNECT</div>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={content.profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-fire hover:text-fire transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={content.profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-fire hover:text-fire transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${content.profile.email}`}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-fire hover:text-fire transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right mailto + Gmail Web form */}
        <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7" noValidate>
          <div>
            <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              YOUR NAME
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (sentInfo) setSentInfo(null);
              }}
              placeholder="Your name"
              className="mt-2 w-full border-b border-cream/20 bg-transparent py-3 text-base text-cream placeholder:text-muted/50 focus:border-fire focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-msg" className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              MESSAGE
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (sentInfo) setSentInfo(null);
              }}
              placeholder="Tell me about the project, hackathon, or opportunity..."
              className="mt-2 w-full resize-none border-b border-cream/20 bg-transparent py-3 text-base text-cream placeholder:text-muted/50 focus:border-fire focus:outline-none"
            />
          </div>

          {error && <p className="font-mono text-xs text-fire">{error}</p>}

          {sentInfo && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-xs text-cream">
              <span className="inline-flex items-center gap-2 font-mono">
                <Check className="h-4 w-4 text-emerald-400" />
                Mail app triggered &amp; message copied to clipboard.
              </span>
              <a
                href={sentInfo.gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-fire underline hover:brightness-110"
              >
                <span>Open in Gmail Web</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="font-mono text-[11px] text-muted">
              Opens your email app (or Gmail Web) with the message ready to send.
            </span>
            <button type="submit" className="btn-primary">
              <span>{sentInfo ? 'Send again' : 'Send message'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
