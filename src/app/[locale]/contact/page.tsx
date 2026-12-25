'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Link } from '@/navigation';
import { SITE, LEGAL_PAGES } from '@/config/site';
import { trackLead } from '@/lib/tracking';
const LocationMap = dynamic(() => import('@/components/shared/LocationMap'), { ssr: false, loading: () => <div className="h-[450px] bg-background" /> });
const LetsWorkSection = dynamic(() => import('@/components/ui/lets-work-section'), { ssr: false, loading: () => <div className="h-64" /> });

export default function ContactPage() {
  const t = useTranslations('Contact');
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const set = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !consent) return;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', ...form }),
      });
      if (!res.ok) throw new Error('request failed');
      await trackLead({ phone: form.phone, email: form.email });
      setSent(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 relative overflow-hidden bg-transparent z-10">
      {/* Soluk Arka Plan Mührü (Özel İletişim Sayfası İçin Yüksek Opasite) */}
      <div className="fixed top-[15%] right-[-250px] w-[900px] h-[900px] opacity-[0.12] rotate-12 pointer-events-none z-0">
        <Image 
          src="/logos/Sevinc-Kurs-Logo.png" 
          alt="" 
          fill 
          className="object-contain"
        />
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5  rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5  rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14 md:mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-b from-slate-900 to-slate-900/40 dark:from-white dark:to-white/40 bg-clip-text text-transparent leading-tight"
          >
            {t('title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-foreground/40 max-w-2xl mx-auto font-light"
          >
            {t('subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="space-y-12">
              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-accent-muted flex items-center justify-center border border-black/5 dark:border-white/5 transition-colors group-hover:bg-primary/20">
                  <MapPin className="w-6 h-6 text-primary-light" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{t('info.address')}</h3>
                  <p className="text-foreground/60 font-light leading-relaxed">
                    {SITE.address.full}
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-accent-muted flex items-center justify-center border border-black/5 dark:border-white/5 transition-colors group-hover:bg-primary/20">
                  <Phone className="w-6 h-6 text-primary-light" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{t('info.phone')}</h3>
                  <div className="space-y-2">
                    <a href={SITE.phoneHref} className="block text-foreground/60 font-light hover:text-primary-light transition-colors">
                      {SITE.phone}
                    </a>
                    <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="block text-foreground/60 font-light hover:text-primary-light transition-colors">
                      WhatsApp: {SITE.whatsapp}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-accent-muted flex items-center justify-center border border-black/5 dark:border-white/5 transition-colors group-hover:bg-primary/20">
                  <Mail className="w-6 h-6 text-primary-light" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{t('info.email')}</h3>
                  <a href={`mailto:${SITE.email}`} className="text-foreground/60 font-light leading-relaxed hover:text-primary-light transition-colors block break-all">
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 sm:p-10 rounded-[32px] sm:rounded-[40px] bg-slate-100 dark:bg-accent-muted border border-black/10 dark:border-white/10  relative"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="c-name" className="text-sm font-medium text-foreground/60 ml-1">{t('form.name')}</label>
                  <input
                    id="c-name"
                    autoComplete="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-primary-light outline-none transition-colors font-light text-base sm:text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-email" className="text-sm font-medium text-foreground/60 ml-1">{t('form.email')}</label>
                  <input
                    id="c-email"
                    autoComplete="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-primary-light outline-none transition-colors font-light text-base sm:text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="c-phone" className="text-sm font-medium text-foreground/60 ml-1">{t('form.phone')}</label>
                <input
                  id="c-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder={t('form.phone_placeholder')}
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-primary-light outline-none transition-colors font-light text-base sm:text-sm"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="c-subject" className="text-sm font-medium text-foreground/60 ml-1">{t('form.subject')}</label>
                <input
                  id="c-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => set('subject', e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-primary-light outline-none transition-colors font-light text-base sm:text-sm"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="c-message" className="text-sm font-medium text-foreground/60 ml-1">{t('form.message')}</label>
                <textarea
                  id="c-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-primary-light outline-none transition-colors font-light text-base sm:text-sm resize-none"
                ></textarea>
              </div>
              <label className="flex items-start gap-3 text-xs text-foreground/60 leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#E35205]"
                />
                <span>
                  <Link href={LEGAL_PAGES.kvkk} target="_blank" className="underline text-[#E35205]">{t('consent_link')}</Link>
                  {t('consent').replace(t('consent_link'), '')}
                </span>
              </label>
              <button
                type="submit"
                disabled={loading || sent}
                className="w-full py-5 bg-[#E35205] hover:bg-[#A03500] disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium rounded-2xl transition-all shadow-[0_0_20px_rgba(227,82,5,0.3)] hover:shadow-[0_0_30px_rgba(227,82,5,0.5)] flex items-center justify-center gap-2 group"
              >
                {loading ? 'Gönderiliyor…' : sent ? 'Mesajınız iletildi ✓' : t('form.send')}
                {!loading && !sent && <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
              </button>
              {error && (
                <p className="text-sm text-center text-red-500">
                  {t('error')}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Harita ve CTA */}
      <LocationMap />
      <LetsWorkSection />
    </div>
  );
}
