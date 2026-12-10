import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  CornerFlourish,
  MandalaOrnament,
  RoyalDivider,
  WhatsAppGlyph,
} from './RoyalOrnaments';
import { buildWhatsAppUrl, type SiteConfig } from '../data/siteDefaults';

interface RegistrationSectionProps {
  config: SiteConfig;
}

export function RegistrationSection({ config }: RegistrationSectionProps) {
  const waClass = buildWhatsAppUrl(config.whatsappNumber, config.whatsappMessage);
  const waCommunity = buildWhatsAppUrl(
    config.whatsappCommunityNumber,
    config.whatsappCommunityMessage,
  );

  const classDetails = [
    { label: 'Kegiatan', value: config.classTitle },
    { label: 'Biaya', value: config.classFee },
    { label: 'Pendaftaran', value: config.classRegistration },
    { label: 'Jadwal', value: config.classSchedule },
  ];

  return (
    <section
      id="pendaftaran"
      className="relative py-22 sm:py-32 bg-royal-maroon border-t border-[#D4AF37]/25 overflow-hidden"
    >
      {/* Decorative Lattice & Mandalas */}
      <div className="pointer-events-none absolute inset-0 royal-lattice opacity-80" aria-hidden="true" />
      <MandalaOrnament className="absolute -left-44 -top-44 w-[480px] h-[480px] text-[#D4AF37]/[0.12] animate-mandala-slow" />
      <MandalaOrnament className="absolute -right-44 -bottom-44 w-[520px] h-[520px] text-[#D4AF37]/[0.12] animate-mandala-reverse" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-sm border border-[#D4AF37]/40 bg-[#160408]/78 backdrop-blur-sm px-6 py-12 sm:px-12 sm:py-16 text-center"
        >
          <CornerFlourish position="tl" />
          <CornerFlourish position="tr" />
          <CornerFlourish position="bl" />
          <CornerFlourish position="br" />

          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#F3D98B] font-medium mb-3">
            Pendaftaran Kelas Tari · Join Us
          </p>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[0.08em] text-gold-gradient leading-tight [text-wrap:balance]">
            {config.classHeadline}
          </h2>

          <RoyalDivider className="my-6" />

          <p className="mx-auto max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#EFE6D8] mb-10">
            {config.classDescription}
          </p>

          {/* 4-Column Class Information Strip (clean hairlines, tabular nums) */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#D4AF37]/25 mb-10 text-left">
            {classDetails.map((detail) => (
              <div
                key={detail.label}
                className="py-5 px-4 sm:px-5 border-b sm:border-b-0 sm:odd:border-r lg:border-r lg:last:border-r-0 border-[#D4AF37]/18"
              >
                <dt className="text-xs tracking-[0.16em] text-[#D4AF37] font-medium mb-1.5">
                  {detail.label}
                </dt>
                <dd className="text-sm sm:text-[15px] font-semibold text-[#F5EFE6] leading-snug tabular-nums">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Primary WhatsApp Registration CTAs */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full">
              <a
                href={waClass.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-bold tracking-[0.06em] text-[#0B0706] bg-royal-gold rounded-sm shadow-xl shadow-black/50 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#160408]"
              >
                <WhatsAppGlyph className="w-5 h-5 shrink-0" />
                <span>DAFTAR KELAS TARI</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={waCommunity.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.06em] text-[#F3D98B] border border-[#D4AF37]/60 bg-[#2A070E]/70 hover:bg-[#460B14] hover:border-[#F3D98B] rounded-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#160408]"
              >
                <WhatsAppGlyph className="w-5 h-5 shrink-0" />
                <span>JOIN KOMUNITAS</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            <p className="text-xs text-[#D8CCB9]/85 max-w-lg leading-relaxed">
              Pesan otomatis akan terisi saat WhatsApp terbuka sesuai pilihan Anda (Kelas Tari atau Gabung Komunitas).
            </p>

            {waClass.isConfigured && (
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#D8CCB9] tabular-nums">
                <span>Kelas Tari: {waClass.displayNumber}</span>
                <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
                <span>Join Komunitas: {waCommunity.displayNumber}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
