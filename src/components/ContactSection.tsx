import { type FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const buildComposedText = () => {
    const cleanName = senderName.trim() || 'Visitor';
    const cleanReply = senderEmail.trim() || 'Not provided';
    const cleanBody = message.trim() || 'Hello Tanishq, I would like to connect regarding an opportunity.';
    return `Name: ${cleanName}\nReply-To: ${cleanReply}\n\n${cleanBody}`;
  };

  const handleSendViaEmailClient = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`,
    );
    const mailBody = encodeURIComponent(buildComposedText());
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleCopyMessageDraft = async () => {
    try {
      const fullDraft = `To: ${PERSONAL_INFO.email}\nSubject: ${
        subject.trim() || 'Portfolio Inquiry'
      }\n\n${buildComposedText()}`;
      await navigator.clipboard.writeText(fullDraft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/[0.06] bg-[#111111]/45 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="05"
          heading="GET IN TOUCH"
          subtitle="Let's build something intelligent together."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Contact Details & Social Profiles */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="card-surface rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#E11D48]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-0.5 block text-sm font-medium text-white transition-colors hover:text-[#E11D48] sm:text-base break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#080808] px-2.5 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone & Location */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={PERSONAL_INFO.phoneHref}
                className="card-surface flex items-center gap-3.5 rounded-2xl p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#E11D48]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white sm:text-base">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </a>

              <div className="card-surface flex items-center gap-3.5 rounded-2xl p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080808] text-[#E11D48]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white sm:text-base">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="card-surface rounded-2xl p-6">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                Developer Profiles & Links
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#080808] px-3.5 py-2.5 text-xs font-medium text-white/90 transition-colors hover:border-[#E11D48]/50 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <GitHubIcon className="h-4 w-4 text-[#A1A1AA]" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#080808] px-3.5 py-2.5 text-xs font-medium text-white/90 transition-colors hover:border-[#E11D48]/50 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedInIcon className="h-4 w-4 text-[#A1A1AA]" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#080808] px-3.5 py-2.5 text-xs font-medium text-white/90 transition-colors hover:border-[#E11D48]/50 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <LeetCodeIcon className="h-4 w-4 text-[#A1A1AA]" />
                    LeetCode
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.existingPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#080808] px-3.5 py-2.5 text-xs font-medium text-white/90 transition-colors hover:border-[#E11D48]/50 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[#A1A1AA]" />
                    Archive Site
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" />
                </a>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#E11D48]/40 hover:bg-[#E11D48]/10 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-[#E11D48]" />
                <span>View Full Resume PDF</span>
              </button>
            </div>
          </div>

          {/* Right: Direct Email Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSendViaEmailClient}
              className="card-surface rounded-2xl p-6 sm:p-8 lg:p-9"
            >
              <div className="mb-6 border-b border-white/[0.08] pb-5">
                <h3 className="font-display text-xl font-semibold text-white">
                  Send a Direct Message
                </h3>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Compose your inquiry below to open your email client pre-addressed to{' '}
                  <span className="text-white">{PERSONAL_INFO.email}</span>, or copy the draft.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/45 transition-colors focus:border-[#E11D48] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/45 transition-colors focus:border-[#E11D48] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Forward Deployed Engineer / Full Stack Role"
                  className="w-full rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/45 transition-colors focus:border-[#E11D48] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or engineering problem you'd like to discuss..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/45 transition-colors focus:border-[#E11D48] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(225,29,72,0.3)] transition-all duration-200 hover:bg-[#BE123C] cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Open in Mail App</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessageDraft}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#080808] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#1a1a1a] cursor-pointer"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-400">Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#A1A1AA]" />
                      <span>Copy Draft</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
