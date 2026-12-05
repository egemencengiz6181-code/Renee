'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Link } from '@/navigation';
import React from 'react';
import { type LucideIcon, BookOpen, GraduationCap, Trophy, FileText, Users, Star, Award } from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  BookOpen,
  GraduationCap,
  Trophy,
  FileText,
  Users,
  Star,
  Award,
};

// Lightweight magnetic wrapper — only used on desktop hover
const MagneticContent = ({ children }: { children: React.ReactNode }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.2);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ x: springX, y: springY }}>
      {children}
    </motion.div>
  );
};

interface ServiceCardProps {
  slug: string;
  icon: string;
  span?: string;
  title: string;
  description: string;
}

export function ServiceCard({ slug, icon, span = 'col-span-1', title, description }: ServiceCardProps) {
  const Icon = ICON_MAP[icon] ?? BookOpen;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`${span} group relative`}
    >
      <Link href={`/services/${slug}`} className="block h-full">
        <div className="relative h-full p-8 rounded-[32px] bg-black/[0.02] dark:bg-white/[0.02]  border border-black/5 dark:border-white/5 overflow-hidden transition-all duration-500 hover:border-primary/30">
          <div className="absolute -inset-20 bg-primary/20  rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10" />
          <div className="relative z-10 h-full flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-colors duration-500">
              <Icon className="w-7 h-7 text-primary-light" />
            </div>
            <MagneticContent>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary-light transition-colors tracking-tight">
                {title}
              </h3>
            </MagneticContent>
            <p className="text-foreground/40 font-light leading-relaxed group-hover:text-foreground/70 transition-colors">
              {description}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-12 relative">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '100px' }}
        viewport={{ once: true }}
        className="h-px bg-gradient-to-r from-primary to-transparent mb-6"
      />
      <h2 className="text-primary-light tracking-[0.4em] uppercase text-xs font-bold">{title}</h2>
    </div>
  );
}

interface ServicesGridProps {
  pageTitle: string;
  pageSubtitle: string;
  sections: Array<{ title: string; slugs: string[] }>;
  cards: Array<{ slug: string; icon: string; span?: string; title: string; description: string }>;
}

export default function ServicesPageClient({ pageTitle, pageSubtitle, sections, cards }: ServicesGridProps) {
  return (
    <div className="min-h-screen pt-32 md:pt-40 pb-24 md:pb-32 relative overflow-hidden bg-transparent z-10">
      <div className="absolute top-0 right-0 w-full h-[800px] bg-primary/5  rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 md:mb-32">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter"
          >
            {pageTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-foreground/40 font-light max-w-2xl"
          >
            {pageSubtitle}
          </motion.p>
        </div>

        {sections.map((section, i) => (
          <section key={section.title} className={i < sections.length - 1 ? 'mb-20 md:mb-32' : ''}>
            <SectionHeader title={section.title} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.slugs.map((slug) => {
                const card = cards.find((c) => c.slug === slug);
                return card ? <ServiceCard key={slug} {...card} /> : null;
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
