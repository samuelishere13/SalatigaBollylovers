import React from 'react';
import { MapPin } from 'lucide-react';
import {
  InstagramGlyph,
  MandalaOrnament,
  RoyalDivider,
  TikTokGlyph,
  WhatsAppGlyph,
} from './RoyalOrnaments';
import { SafeImage } from './SafeImage';
import {
  buildWhatsAppUrl,
  isInstagramConfigured,
  type SiteConfig,
} from '../data/siteDefaults';

interface FooterProps {
  config: SiteConfig;
}

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#tentang', label: 'Tentang Kami' },
  { href: '#kegiatan', label: 'Kegiatan' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#pendaftaran', label: 'Pendaftaran' },
  { href: '#kontak', label: 'Kontak' },
];

export function Footer({ config }: FooterProps) {
  const waClass = buildWhatsAppUrl(config.whatsappNumber, config.whatsappMessage);
  const waCommunity = buildWhatsAppUrl(
    config.whatsappCommunityNumber,
    config.whatsappCommunityMessage,
  );
  const igReady = isInstagramConfigured(config.instagramUrl);

  return (
    <footer className="relative bg-[#050404] border-t border-[#D4AF37]/30 overflow-hidden">
      <MandalaOrnament className="pointer-events-none absolute -bottom-48 left-1/2 -translate-x-1/2 w-[560px] h-[560px] text-[#D4AF37]/[0.05]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3.5 mb-4 group">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#D4AF37]/65 bg-[#070606] shrink-0">
                <SafeImage
                  src={config.logoUrl}
                  alt={`Logo ${config.communityName}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="block font-display text-base font-semibold tracking-wider text-[#F3D98B]">
                  {config.communityName}
                </span>
                <span className="block text-xs text-[#C9BCAE] mt-0.5">
                  {config.slogan}
                </span>
              </div>
            </a>

            <p className="text-sm text-[#C9BCAE] leading-relaxed max-w-md mt-3">
              {config.footerDescription}
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#D8CCB9]">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{config.location}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-[#D4AF37] mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#D8CCB9]/85 hover:text-[#F3D98B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-[#D4AF37] mb-4">
              Terhubung Dengan Kami
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={config.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#D8CCB9] hover:text-[#F3D98B] transition-colors"
                >
                  <TikTokGlyph className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>TikTok: {config.tiktokHandle}</span>
                </a>
              </li>
              {igReady && (
                <li>
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#D8CCB9] hover:text-[#F3D98B] transition-colors"
                  >
                    <InstagramGlyph className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Instagram: {config.instagramHandle}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={waClass.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#D8CCB9] hover:text-[#F3D98B] transition-colors tabular-nums"
                >
                  <WhatsAppGlyph className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>WA Kelas Tari: {waClass.displayNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={waCommunity.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#D8CCB9] hover:text-[#F3D98B] transition-colors tabular-nums"
                >
                  <WhatsAppGlyph className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>WA Komunitas: {waCommunity.displayNumber}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <RoyalDivider className="mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89A8B] text-center sm:text-left">
          <p>© 2026 Salatiga Bollylovers Community. All Rights Reserved.</p>
          <p>{config.location} · Seni Tari Bollywood &amp; Budaya India</p>
        </div>
      </div>
    </footer>
  );
}
