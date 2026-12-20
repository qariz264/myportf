import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT_CONFIG, PROFILE_CONFIG } from '../data/portfolioConfig';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type Channel = 'email' | 'whatsapp';

export const EMAIL_ADDRESS = 'stephenkariuki955@gmail.com';
export const WHATSAPP_INTERNATIONAL = '254117334197';

export function buildMailtoUrl(fields: {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const name = fields.fullName.trim();
  const senderEmail = fields.email.trim();
  const subject = fields.subject.trim();
  const bodyText = [
    `Hello ${PROFILE_CONFIG.shortName},`,
    '',
    fields.message.trim(),
    '',
    '---',
    `From: ${name}`,
    `Email: ${senderEmail}`,
  ].join('\n');

  return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
}

export function buildWhatsAppUrl(fields: {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const text = [
    `Hello ${PROFILE_CONFIG.shortName},`,
    '',
    `Subject: ${fields.subject.trim()}`,
    '',
    fields.message.trim(),
    '',
    `From: ${fields.fullName.trim()}`,
    `Email: ${fields.email.trim()}`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent(text)}`;
}

export function ContactApp() {
  const [channel, setChannel] = useState<Channel>('email');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'ready-email' | 'ready-whatsapp';
    text: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<'none' | 'email' | 'whatsapp' | 'message'>('none');

  const fields = useMemo(
    () => ({ fullName, email, subject, message }),
    [fullName, email, subject, message]
  );

  const mailtoUrl = useMemo(() => buildMailtoUrl(fields), [fields]);
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(fields), [fields]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const triggerLaunchLink = (url: string, openNewTab: boolean) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    if (openNewTab) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSendEmail = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        type: 'error',
        text: 'Please complete all required fields before preparing your email message.',
      });
      return;
    }

    setChannel('email');
    triggerLaunchLink(mailtoUrl, false);
    setFeedback({
      type: 'ready-email',
      text: 'Your email application has been requested with your pre-filled message. Please review the draft and press Send inside your email app to deliver it.',
    });
  };

  const handleSendWhatsApp = () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback({
        type: 'error',
        text: 'Please complete all required fields before opening WhatsApp.',
      });
      return;
    }

    setChannel('whatsapp');
    triggerLaunchLink(whatsappUrl, true);
    setFeedback({
      type: 'ready-whatsapp',
      text: 'WhatsApp Click to Chat has been opened with your formatted message. Please review it and press Send inside WhatsApp to deliver your enquiry.',
    });
  };

  const copyValue = async (text: string, target: 'email' | 'whatsapp' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(target);
      window.setTimeout(() => setCopiedField('none'), 2200);
    } catch {
      setCopiedField('none');
    }
  };

  const handleCopyMessage = () => {
    const composed = [
      `To: ${EMAIL_ADDRESS} | WhatsApp: +${WHATSAPP_INTERNATIONAL}`,
      `From: ${fullName.trim() || '(Not provided)'} <${email.trim() || '(Not provided)'}>`,
      `Subject: ${subject.trim() || '(No subject)'}`,
      '',
      message.trim(),
    ].join('\n');
    copyValue(composed, 'message');
  };

  const clearError = (key: keyof FormErrors) => {
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (feedback?.type === 'error') {
      setFeedback(null);
    }
  };

  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#f4f7f5] text-slate-900">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 md:p-7">
        {/* Application Header */}
        <header className="pb-4 mb-5 border-b border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
              Contact Me
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Compose an enquiry and send it directly through Email or WhatsApp.
            </p>
          </div>

          {/* Channel Preference Switcher — preserves typed draft */}
          <div
            role="tablist"
            aria-label="Preferred contact channel"
            className="flex items-center gap-1 p-1 rounded-lg bg-white/80 border border-black/8 shadow-xs shrink-0 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={channel === 'email'}
              onClick={() => setChannel('email')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                channel === 'email'
                  ? 'bg-[#164e3a] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={channel === 'whatsapp'}
              onClick={() => setChannel('whatsapp')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                channel === 'whatsapp'
                  ? 'bg-[#164e3a] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[248px_1fr] gap-5 items-start">
          {/* Left Sidebar: Direct Contact Channels */}
          <aside className="rounded-xl bg-white/85 backdrop-blur-md border border-black/8 p-4 space-y-4 shadow-[0_1px_3px_rgba(15,28,22,0.05)]">
            <h2 className="text-xs font-semibold text-slate-800">Direct Channels</h2>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                    <Mail className="w-3.5 h-3.5 text-[#164e3a]" />
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={() => copyValue(EMAIL_ADDRESS, 'email')}
                    aria-label="Copy email address"
                    className="p-1 rounded hover:bg-black/6 text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3 h-3 text-[#164e3a]" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="block text-[#164e3a] hover:underline break-all"
                >
                  {EMAIL_ADDRESS}
                </a>
              </div>

              <div className="space-y-1 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                    <MessageCircle className="w-3.5 h-3.5 text-[#164e3a]" />
                    WhatsApp
                  </span>
                  <button
                    type="button"
                    onClick={() => copyValue('0117334197', 'whatsapp')}
                    aria-label="Copy WhatsApp number"
                    className="p-1 rounded hover:bg-black/6 text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    {copiedField === 'whatsapp' ? (
                      <Check className="w-3 h-3 text-[#164e3a]" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP_INTERNATIONAL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#164e3a] hover:underline font-mono tabular-nums"
                >
                  0117334197
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                  +254 117 334 197
                </div>
              </div>

              <div className="space-y-1 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-1.5 font-medium text-slate-800">
                  <Github className="w-3.5 h-3.5 text-slate-700" />
                  GitHub
                </div>
                <a
                  href={CONTACT_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#164e3a] hover:underline break-all"
                >
                  {CONTACT_CONFIG.githubHandle}
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>

              {CONTACT_CONFIG.linkedinConfigured && CONTACT_CONFIG.linkedinUrl && (
                <div className="space-y-1 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
                    <Linkedin className="w-3.5 h-3.5 text-slate-700" />
                    LinkedIn
                  </div>
                  <a
                    href={CONTACT_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#164e3a] hover:underline break-all"
                  >
                    {CONTACT_CONFIG.linkedinHandle}
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
              <ShieldCheck className="w-3.5 h-3.5 text-[#164e3a] shrink-0 mt-0.5" />
              <span>
                Your details are used solely to compose and respond to your enquiry. Nothing is stored on this site.
              </span>
            </div>
          </aside>

          {/* Right Panel: Interactive Message Composer */}
          <form
            onSubmit={handleSendEmail}
            noValidate
            className="rounded-xl bg-white/90 backdrop-blur-md border border-black/8 p-5 sm:p-6 space-y-4 shadow-[0_1px_3px_rgba(15,28,22,0.05)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 text-xs text-slate-500">
              <span>
                {channel === 'email' ? (
                  <>
                    To: <span className="font-medium text-slate-800">{EMAIL_ADDRESS}</span>
                  </>
                ) : (
                  <>
                    WhatsApp: <span className="font-medium text-slate-800 font-mono tabular-nums">+254 117 334 197</span>
                  </>
                )}
              </span>
              <span className="text-[11px]">All fields required</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearError('fullName');
                  }}
                  placeholder="Your full name"
                  className={`w-full h-10 px-3 rounded-lg bg-slate-50/70 focus:bg-white border text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#164e3a]/35 ${
                    errors.fullName ? 'border-red-400' : 'border-slate-200 focus:border-[#164e3a]/50'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError('email');
                  }}
                  placeholder="you@example.com"
                  className={`w-full h-10 px-3 rounded-lg bg-slate-50/70 focus:bg-white border text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#164e3a]/35 ${
                    errors.email ? 'border-red-400' : 'border-slate-200 focus:border-[#164e3a]/50'
                  }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-700 mb-1">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  clearError('subject');
                }}
                placeholder="Project enquiry, collaboration, or opportunity"
                className={`w-full h-10 px-3 rounded-lg bg-slate-50/70 focus:bg-white border text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#164e3a]/35 ${
                  errors.subject ? 'border-red-400' : 'border-slate-200 focus:border-[#164e3a]/50'
                }`}
              />
              {errors.subject && (
                <p className="text-[11px] text-red-600 mt-1">{errors.subject}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700">
                  Message
                </label>
                <span className="text-[11px] font-mono tabular-nums text-slate-400">
                  {message.length} characters
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={6}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearError('message');
                }}
                placeholder="Describe your project, role, question, or collaboration idea in detail..."
                className={`w-full p-3 rounded-lg bg-slate-50/70 focus:bg-white border text-sm text-slate-900 placeholder:text-slate-400 resize-y min-h-[140px] leading-relaxed transition-colors focus:outline-none focus:ring-2 focus:ring-[#164e3a]/35 ${
                  errors.message ? 'border-red-400' : 'border-slate-200 focus:border-[#164e3a]/50'
                }`}
              />
              {errors.message && (
                <p className="text-[11px] text-red-600 mt-1">{errors.message}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#164e3a] hover:bg-[#113d2d] text-white text-xs font-semibold transition-all duration-150 shadow-xs flex-1 sm:flex-none whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" />
                Send Message
              </button>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-emerald-50 border border-[#164e3a]/35 text-[#164e3a] text-xs font-semibold transition-all duration-150 flex-1 sm:flex-none whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Send via WhatsApp
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-medium transition-colors whitespace-nowrap"
              >
                {copiedField === 'message' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#164e3a]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Clear Honest Feedback */}
            {feedback?.type === 'error' && (
              <div
                role="alert"
                className="rounded-lg bg-red-50 border border-red-200 p-3 flex items-start gap-2.5 text-xs text-red-900"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{feedback.text}</span>
              </div>
            )}

            {(feedback?.type === 'ready-email' || feedback?.type === 'ready-whatsapp') && (
              <div
                role="status"
                className="rounded-lg bg-[#f2f7f4] border border-[#c8ddd2] p-3.5 space-y-2.5 text-xs text-slate-800"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#164e3a] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{feedback.text}</span>
                </div>
                <div className="pl-6 flex flex-wrap items-center gap-3">
                  {feedback.type === 'ready-email' ? (
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#164e3a] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Open Email App Again
                    </a>
                  ) : (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#164e3a] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Open WhatsApp Again
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
              Sending via Email or WhatsApp opens your chosen app with your message pre-filled; delivery happens only after you press Send there. Switching between Email and WhatsApp keeps your draft intact.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
