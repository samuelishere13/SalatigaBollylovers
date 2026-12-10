import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { MandalaOrnament, RoyalDivider, GoldDust } from './RoyalOrnaments';
import { SafeImage } from './SafeImage';
import type { SiteConfig } from '../data/siteDefaults';

interface HeroSectionProps {
  config: SiteConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#070606] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Atmospheric Stage Backdrop */}
      <div className="absolute inset-0">
        <SafeImage
          src={config.heroBackdropUrl}
          alt="Panggung bernuansa kerajaan India Bollywood"
          className="w-full h-full object-cover object-center opacity-35"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 58% at 50% 42%, rgba(99, 16, 28, 0.42) 0%, rgba(28, 6, 10, 0.72) 48%, rgba(7, 6, 6, 0.96) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070606]/70 via-transparent to-[#070606]" />
      </div>

      {/* Ornate Revolving Gold Mandalas */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <MandalaOrnament className="w-[740px] h-[740px] sm:w-[920px] sm:h-[920px] text-[#D4AF37]/14 animate-mandala-slow" />
        <MandalaOrnament className="absolute w-[480px] h-[480px] sm:w-[600px] sm:h-[600px] text-[#B91C2C]/18 animate-mandala-reverse" />
      </div>

      {/* Subtle Golden Dust */}
      <GoldDust />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Community Emblem Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-7 sm:mb-9 relative w-32 h-32 sm:w-40 sm:h-40"
        >
          <div
            className="absolute -inset-3 rounded-full opacity-55 blur-xl"
            style={{
              background:
                'radial-gradient(circle, rgba(212, 175, 55, 0.45) 0%, rgba(185, 28, 44, 0.25) 55%, transparent 75%)',
            }}
            aria-hidden="true"
          />
          <div className="relative w-full h-full rounded-full p-1 bg-gradient-to-br from-[#F3D98B] via-[#D4AF37] to-[#63101C] shadow-2xl shadow-black/80">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#070606]">
              <SafeImage
                src={config.logoUrl}
                alt={`Logo Resmi ${config.communityName}`}
                className="w-full h-full object-cover"
                loading="eager"
                fallbackLabel="SBC"
              />
            </div>
          </div>
        </motion.div>

        {/* Quiet Regional Metadata (unboxed text, zero pills) */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm tracking-[0.22em] text-[#D4AF37] font-medium mb-4"
        >
          {config.location} · Budaya India &amp; Tari Bollywood
        </motion.p>

        {/* Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold tracking-[0.06em] text-gold-gradient leading-[1.12] [text-wrap:balance] text-[clamp(2rem,4.6vw,4rem)]"
        >
          {config.communityName}
        </motion.h1>

        <RoyalDivider className="my-5 sm:my-6" />

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-lg sm:text-xl md:text-2xl tracking-[0.05em] text-[#F5EFE6] mb-5 [text-wrap:balance]"
        >
          “{config.slogan}”
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#D8CCB9] mb-9 sm:mb-10"
        >
          {config.heroDescription}
        </motion.p>

        {/* Dual Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#tentang"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-wider text-[#F3D98B] border border-[#D4AF37]/60 bg-[#24060A]/55 hover:bg-[#460B14]/80 hover:border-[#F3D98B] rounded-sm transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            Jelajahi Komunitas
          </a>
          <a
            href="#pendaftaran"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-wider text-[#0B0706] bg-royal-gold rounded-sm shadow-lg shadow-[#D4AF37]/15 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070606]"
          >
            <span>Gabung Sekarang</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <a
        href="#tentang"
        aria-label="Gulir ke bagian Tentang Kami"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#D4AF37]/70 hover:text-[#F3D98B] transition-colors p-2"
      >
        <ChevronDown className="w-5 h-5" />
      </a>
    </section>
  );
}
