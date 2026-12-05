"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { Mail, MapPin, Phone, ExternalLink, Instagram, MessageCircle } from "lucide-react";
import { SITE, LEGAL_PAGES } from "@/config/site";
import { useTranslations } from "next-intl";

// ── TextHoverEffect ───────────────────────────────────────────────────────────
function TextHoverEffect({ text }: { text: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPos, setMaskPos] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (!svgRef.current || !hovered) return;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const x = ((cursor.x - rect.left) / rect.width) * 100;
    const y = ((cursor.y - rect.top) / rect.height) * 100;
    setMaskPos({ cx: `${x}%`, cy: `${y}%` });
  }, [cursor, hovered]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      viewBox="0 0 800 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className="select-none cursor-default"
    >
      <defs>
        {/* Base gradient */}
        <linearGradient id="footer-text-grad-base" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A03500" />
          <stop offset="50%" stopColor="#E35205" />
          <stop offset="100%" stopColor="#A03500" />
        </linearGradient>

        {/* Hover gradient */}
        <linearGradient id="footer-text-grad-hover" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E35205" />
          <stop offset="40%" stopColor="#FF9E7F" />
          <stop offset="100%" stopColor="#A03500" />
        </linearGradient>

        {/* Radial mask for hover reveal */}
        <radialGradient
          id="footer-reveal-mask"
          cx={maskPos.cx}
          cy={maskPos.cy}
          r="30%"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>

        <mask id="footer-mask">
          <rect width="100%" height="100%" fill={`url(#footer-reveal-mask)`} />
        </mask>
      </defs>

      {/* Stroke-only base layer */}
      <text
        x="50%"
        y="75%"
        textAnchor="middle"
        fontSize="80"
        letterSpacing="-2"
        fontWeight="900"
        fill="none"
        stroke="url(#footer-text-grad-base)"
        strokeWidth="1"
        style={{ fontFamily: "inherit", opacity: hovered ? 0.4 : 0.25, transition: "opacity 0.4s ease" }}
      >
        {text}
      </text>

      {/* Hover-revealed filled layer */}
      <text
        x="50%"
        y="75%"
        textAnchor="middle"
        fontSize="80"
        letterSpacing="-2"
        fontWeight="900"
        fill="url(#footer-text-grad-hover)"
        stroke="url(#footer-text-grad-hover)"
        strokeWidth="0.5"
        mask="url(#footer-mask)"
        style={{ fontFamily: "inherit", opacity: hovered ? 1 : 0, transition: "opacity 0.3s ease" }}
      >
        {text}
      </text>
    </svg>
  );
}

// ── HoverFooter ───────────────────────────────────────────────────────────────
export default function HoverFooter() {
  const nt = useTranslations("Navbar");
  const ft = useTranslations("Footer");

  const navLinks = [
    { name: nt("about"), href: "/about" },
    { name: nt("services"), href: "/services" },
    { name: nt("guidance"), href: "/rehberlik" },
    { name: nt("references"), href: "/references" },
    { name: nt("blog"), href: "/blog" },
    { name: nt("contact"), href: "/contact" },
  ];

  const programLinks = [
    { name: "LGS Kursu (8. Sınıf)", href: "/services/8-sinif" },
    { name: "12. Sınıf YKS Kursu", href: "/services/12-sinif" },
    { name: "Mezun YKS Kursu", href: "/services/mezun" },
    { name: "VIP Programlar", href: "/services/12-sinif-vip" },
    { name: "Özel Ders", href: "/services/ozel-ders" },
    { name: "Deneme Kulübü", href: "/services/deneme-kulubu" },
  ];

  const legalLinks = [
    { name: ft("privacy"), href: LEGAL_PAGES.privacy },
    { name: ft("kvkk"), href: LEGAL_PAGES.kvkk },
    { name: ft("cookies"), href: LEGAL_PAGES.cookies },
  ];

  const linkCls =
    "text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors";

  return (
    <footer className="relative overflow-hidden border-t border-black/5 dark:border-white/5 bg-transparent">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] max-w-full h-[400px] bg-[#E35205]/10  rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-16 md:pt-20 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 md:pb-16 border-b border-black/5 dark:border-white/5">
          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="inline-block" aria-label={`${SITE.name} ana sayfa`}>
              <Image
                src={SITE.logo}
                alt={SITE.name}
                width={180}
                height={60}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-500 dark:text-white/40 leading-relaxed max-w-xs">
              {ft("brand_tagline")}
            </p>
            <div className="flex gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-white/40 hover:text-[#E35205] hover:border-[#E35205]/40 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-white/40 hover:text-[#25D366] hover:border-[#25D366]/40 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <nav aria-label={ft("pages")} className="space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/30">{ft("pages")}</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Programs */}
          <nav aria-label="Programlar" className="space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/30">Programlar</p>
            <ul className="space-y-2.5">
              {programLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/30">{ft("contact")}</p>
            <address className="not-italic">
              <ul className="space-y-3.5">
                <li>
                  <a href={SITE.phoneHref} className={`flex items-center gap-3 ${linkCls}`}>
                    <Phone className="w-4 h-4 text-[#E35205] shrink-0" />
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className={`flex items-center gap-3 break-all ${linkCls}`}>
                    <Mail className="w-4 h-4 text-[#E35205] shrink-0" />
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={`flex items-start gap-3 ${linkCls}`}>
                    <MapPin className="w-4 h-4 text-[#E35205] shrink-0 mt-0.5" />
                    <span>{SITE.address.full}</span>
                  </a>
                </li>
                <li>
                  <a href={SITE.abdPage} target="_blank" rel="noopener" className={`flex items-start gap-3 ${linkCls}`}>
                    <ExternalLink className="w-4 h-4 text-[#E35205] shrink-0 mt-0.5" />
                    <span>{ft("abd")}</span>
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Legal identity */}
        <div className="py-8 border-b border-black/5 dark:border-white/5 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <p className="text-xs leading-relaxed text-slate-500 dark:text-white/40">
            <span className="font-semibold text-slate-600 dark:text-white/60">{ft("legal_name")}:</span> {SITE.legalName}
            <span className="mx-2" aria-hidden="true">·</span>
            {SITE.address.full}
            <span className="mx-2" aria-hidden="true">·</span>
            <a href={SITE.abdPage} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[#E35205]">{SITE.parent.name}</a> kurumudur.
          </p>
          <nav aria-label={ft("legal")}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-xs text-slate-500 dark:text-white/40 hover:text-[#E35205] underline-offset-2 hover:underline">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* TextHoverEffect */}
        <div className="py-6 md:py-8 -mx-6 px-6 overflow-hidden" aria-hidden="true">
          <TextHoverEffect text="SEVİNÇ" />
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-slate-400 dark:text-white/30">
            © {new Date().getFullYear()} {SITE.legalName}. {ft("rights_suffix")}
          </p>
          <p className="text-xs text-slate-400 dark:text-white/30">{ft("tagline")}</p>
        </div>
      </div>
    </footer>
  );
}
