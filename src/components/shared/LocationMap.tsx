'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { SITE } from '@/config/site';

export default function LocationMap() {
  return (
    <section aria-label="Konum" className="w-full h-[380px] md:h-[450px] relative overflow-hidden group bg-background">
      <iframe
        src={SITE.mapsEmbed}
        width="100%"
        height="100%"
        style={{ border: 0, filter: 'grayscale(1) contrast(1.2) invert(0.9)' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="transition-all duration-1000 group-hover:grayscale-0 group-hover:invert-0 group-hover:contrast-100"
        title={`${SITE.name} konum haritası`}
      />

      {/* Sanatsal Geçiş Katmanları */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.9)]" />
      <div className="absolute inset-x-0 top-0 h-24 md:h-40 bg-gradient-to-b from-background via-background/80 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 md:h-40 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />

      {/* Konum Etiketi */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="absolute bottom-6 left-4 right-4 md:right-auto md:bottom-12 md:left-12 md:max-w-sm p-5 md:p-6 rounded-3xl bg-background/85 border border-black/10 dark:border-white/10 z-20"
      >
        <div className="flex items-center gap-2 text-primary-light font-bold text-xs uppercase tracking-widest mb-2">
          <MapPin className="w-3.5 h-3.5" /> Konum
        </div>
        <div className="text-slate-900 dark:text-white font-medium text-sm md:text-base">Bahçelievler Mah. Bağcılar Cad. No:11</div>
        <div className="text-slate-500 dark:text-white/50 text-sm font-light mb-3">Bahçelievler / İstanbul</div>
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#E35205] hover:underline"
        >
          <Navigation className="w-4 h-4" /> Yol tarifi al
        </a>
      </motion.div>
    </section>
  );
}
