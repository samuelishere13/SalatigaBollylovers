import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SafeImage } from './SafeImage';
import type { SiteConfig } from '../data/siteDefaults';

interface NavbarProps {
  config: SiteConfig;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#tentang', label: 'Tentang Kami' },
  { href: '#kegiatan', label: 'Kegiatan' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#pendaftaran', label: 'Pendaftaran' },
  { href: '#kontak', label: 'Kontak' },
];

export function Navbar({ config }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#070606]/92 backdrop-blur-md border-b border-[#D4AF37]/20'
          : 'bg-gradient-to-b from-[#070606]/85 via-[#070606]/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#D4AF37]/60 bg-[#070606] shrink-0 transition-transform duration-200 group-hover:scale-105">
            <SafeImage
              src={config.logoUrl}
              alt={`Logo ${config.communityName}`}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <span className="font-display text-sm sm:text-base font-semibold tracking-wider text-[#F5EFE6] group-hover:text-[#F3D98B] transition-colors whitespace-nowrap shrink-0">
            {config.shortName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#E5DACB]/85 hover:text-[#F3D98B] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#F3D98B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action / Mobile hamburger */}
        <div className="flex items-center shrink-0">
          <a
            href="#pendaftaran"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0706] bg-royal-gold rounded-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070606]"
          >
            Gabung Sekarang
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#D4AF37]/30 text-[#F3D98B] hover:bg-[#460B14]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="lg:hidden border-t border-[#D4AF37]/20 bg-[#0A0708] px-5 py-5"
        >
          <div className="flex flex-col divide-y divide-[#D4AF37]/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base font-medium text-[#F5EFE6] hover:text-[#F3D98B] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-[#D4AF37]/20">
            <a
              href="#pendaftaran"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-3 px-5 text-sm font-semibold tracking-wider text-[#0B0706] bg-royal-gold rounded-sm"
            >
              Gabung Sekarang
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
