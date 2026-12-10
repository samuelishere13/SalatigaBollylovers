import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  InstagramGlyph,
  RoyalDivider,
  TikTokGlyph,
  WhatsAppGlyph,
} from './RoyalOrnaments';
import {
  buildWhatsAppUrl,
  isInstagramConfigured,
  type SiteConfig,
} from '../data/siteDefaults';

interface ContactSectionProps {
  config: SiteConfig;
}

export function ContactSection({ config }: ContactSectionProps) {
  const waClass = buildWhatsAppUrl(config.whatsappNumber, config.whatsappMessage);
  const waCommunity = buildWhatsAppUrl(
    config.whatsappCommunityNumber,
    config.whatsappCommunityMessage,
  );
  const igReady = isInstagramConfigured(config.instagramUrl);

  return (
    <section
      id="kontak"
      className="relative py-20 sm:py-28 bg-[#0A0708] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#D4AF37] font-medium mb-3">
            Media Sosial &amp; Kontak
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-wide text-[#F5EFE6] leading-tight [text-wrap:balance]">
            {config.contactHeadline}
          </h2>
          <RoyalDivider className="my-5" />
          <p className="text-sm sm:text-[15px] text-[#C9BCAE] leading-relaxed">
            Ikuti dokumentasi latihan, cuplikan koreografi, jadwal kelas terbaru, serta kegiatan pertunjukan kami di {config.location}.
          </p>
        </div>

        {/* 3-Column Social & Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* TikTok */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between p-7 sm:p-8 rounded-sm border border-[#D4AF37]/25 bg-[#11080A] hover:border-[#D4AF37]/60 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-xs tracking-[0.2em] text-[#D4AF37]">
                  01 · TikTok Resmi
                </span>
                <TikTokGlyph className="w-5 h-5 text-[#F3D98B]" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F5EFE6] mb-1.5">
                TikTok
              </h3>
              <p className="text-sm font-medium text-[#F3D98B] mb-3 break-words">
                {config.tiktokHandle}
              </p>
              <p className="text-sm text-[#C9BCAE] leading-relaxed mb-7">
                Tonton video koreografi Bollywood, behind-the-scenes latihan, dan momen seru anggota komunitas.
              </p>
            </div>
            <a
              href={config.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between px-5 py-3 text-xs sm:text-sm font-semibold tracking-wider text-[#F3D98B] border border-[#D4AF37]/50 hover:bg-[#460B14]/70 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>Kunjungi TikTok</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </motion.div>

          {/* Instagram */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col justify-between p-7 sm:p-8 rounded-sm border border-[#D4AF37]/25 bg-[#11080A] hover:border-[#D4AF37]/60 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-xs tracking-[0.2em] text-[#D4AF37]">
                  02 · Instagram Resmi
                </span>
                <InstagramGlyph className="w-5 h-5 text-[#F3D98B]" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F5EFE6] mb-1.5">
                Instagram
              </h3>
              <p className="text-sm font-medium text-[#F3D98B] mb-3 break-all">
                {igReady ? config.instagramHandle : config.instagramUrl}
              </p>
              <p className="text-sm text-[#C9BCAE] leading-relaxed mb-7">
                Galeri foto kostum India, pengumuman jadwal kelas tari, serta kolaborasi acara komunitas.
              </p>
            </div>
            {igReady ? (
              <a
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-5 py-3 text-xs sm:text-sm font-semibold tracking-wider text-[#F3D98B] border border-[#D4AF37]/50 hover:bg-[#460B14]/70 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>Kunjungi Instagram</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              <span className="inline-flex items-center justify-between px-5 py-3 text-xs sm:text-sm font-medium tracking-wider text-[#C9BCAE] border border-dashed border-[#D4AF37]/30 rounded-sm">
                <span>Instagram Komunitas</span>
              </span>
            )}
          </motion.div>

          {/* WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-col justify-between p-7 sm:p-8 rounded-sm border border-[#D4AF37]/35 bg-gradient-to-b from-[#26070C] to-[#11080A] hover:border-[#D4AF37]/75 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-xs tracking-[0.2em] text-[#F3D98B]">
                  03 · WhatsApp Admin
                </span>
                <WhatsAppGlyph className="w-5 h-5 text-[#F3D98B]" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F5EFE6] mb-2">
                WhatsApp
              </h3>
              <div className="space-y-1.5 text-sm mb-5 tabular-nums">
                <p className="text-[#DED2C1]">
                  Kelas Tari:{' '}
                  <span className="font-medium text-[#F3D98B]">{waClass.displayNumber}</span>
                </p>
                <p className="text-[#DED2C1]">
                  Join Komunitas:{' '}
                  <span className="font-medium text-[#F3D98B]">{waCommunity.displayNumber}</span>
                </p>
              </div>
              <p className="text-sm text-[#DED2C1] leading-relaxed mb-6">
                Hubungi admin untuk pendaftaran kelas tari ({config.classFee}) atau bergabung menjadi anggota komunitas.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href={waClass.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wider text-[#0B0706] bg-royal-gold rounded-sm transition-transform duration-150 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B]"
              >
                <span>WA Join Kelas Tari</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href={waCommunity.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wider text-[#F3D98B] border border-[#D4AF37]/50 hover:bg-[#460B14]/70 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>WA Join Komunitas</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Location Strip */}
        <div className="mt-10 pt-7 border-t border-[#D4AF37]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#C9BCAE]">
          <div className="flex items-center gap-2.5 text-[#F5EFE6]">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>Berbasis di {config.location}, Indonesia</span>
          </div>
          <span>Terbuka untuk kerja sama acara, festival budaya, dan kelas tari umum.</span>
        </div>
      </div>
    </section>
  );
}
