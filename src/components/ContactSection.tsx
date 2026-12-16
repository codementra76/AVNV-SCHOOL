import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { schoolConfig } from '../config/schoolConfig';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

export const ContactSection: React.FC = () => {
  const { pick, t } = useApp();
  const [copied, setCopied] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    contact: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(schoolConfig.location.fullAddress.en);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (formState.name.trim().length < 2) nextErrors.name = 'Please enter your name (min 2 chars).';
    if (formState.contact.trim().length < 5)
      nextErrors.contact = 'Please enter a valid email or phone number.';
    if (formState.subject.trim().length < 3) nextErrors.subject = 'Please enter a subject.';
    if (formState.message.trim().length < 10)
      nextErrors.message = 'Please enter a message (min 10 chars).';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="relative bg-white py-20 dark:bg-[#061224] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Info + Embedded Google Map */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/70 p-5 dark:border-white/10 dark:bg-[#0B1F3A]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#5EEAD4]">
                  <MapPin className="h-4 w-4" />
                  <span>{t.contact.addressLabel}</span>
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#0B1F3A] dark:text-slate-100">
                  {pick(schoolConfig.location.fullAddress)}
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  <strong>{t.contact.landmarkLabel}:</strong> {pick(schoolConfig.location.landmark)}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={schoolConfig.location.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#132E53] dark:bg-[#D4AF37] dark:text-[#061224]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t.contact.getDirections}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyAddress}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] transition hover:border-[#D4AF37] dark:border-white/15 dark:bg-white/5 dark:text-white"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#0D9488]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.contact.copied : t.contact.copyAddress}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/70 p-5 dark:border-white/10 dark:bg-[#0B1F3A]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                    <Clock className="h-4 w-4" />
                    <span>{t.contact.timingsLabel}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#0B1F3A] dark:text-slate-100">
                    {pick(schoolConfig.location.timings)}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-3 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <Phone className="h-3.5 w-3.5 text-[#0D9488]" />
                    <span>{t.contact.phoneLabel}:</span>
                    <span className="font-normal">
                      {schoolConfig.contact.phone ?? t.contact.toBeUpdated}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <Mail className="h-3.5 w-3.5 text-[#0D9488]" />
                    <span>{t.contact.emailLabel}:</span>
                    <span className="font-normal">
                      {schoolConfig.contact.email ?? t.contact.toBeUpdated}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Google Map Embed */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm dark:border-white/10">
              <iframe
                title="A.V.N (V) M.C.H. School, Gujarathipeta Google Map"
                src={schoolConfig.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 sm:h-80"
              />
              <div className="flex items-center gap-2 bg-[#F1F5F9] px-4 py-2.5 text-xs text-slate-600 dark:bg-[#0B1F3A] dark:text-slate-300">
                <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                <span>{t.contact.mapPinNote}</span>
              </div>
            </div>
          </div>

          {/* Right: Demonstration Enquiry Form */}
          <div className="rounded-3xl border border-slate-200/80 bg-[#F1F5F9]/70 p-6 shadow-sm dark:border-white/10 dark:bg-[#0B1F3A] sm:p-8 lg:col-span-5">
            <h3 className="font-display text-xl font-bold text-[#0B1F3A] dark:text-white">
              {t.contact.formTitle}
            </h3>

            <p className="mt-2 rounded-xl border border-amber-500/30 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900 dark:bg-amber-950/35 dark:text-amber-200">
              {t.contact.formDemoNotice}
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#0D9488]/40 bg-[#0D9488]/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#0D9488]" />
                <h4 className="mt-3 font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                  {t.contact.successTitle}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.contact.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: '', contact: '', subject: '', message: '' });
                  }}
                  className="mt-4 rounded-xl bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white dark:bg-[#D4AF37] dark:text-[#061224]"
                >
                  Reset Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B1F3A] dark:text-slate-200">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B1F3A] dark:text-slate-200">
                    {t.contact.emailInputLabel}
                  </label>
                  <input
                    type="text"
                    value={formState.contact}
                    onChange={(e) => setFormState({ ...formState, contact: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                  {errors.contact && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.contact}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B1F3A] dark:text-slate-200">
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    type="text"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B1F3A] dark:text-slate-200">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#132E53] px-5 py-3 text-sm font-bold text-white shadow transition hover:brightness-110 dark:from-[#D4AF37] dark:to-[#B59024] dark:text-[#061224]"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
