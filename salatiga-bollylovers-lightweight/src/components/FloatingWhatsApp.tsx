import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { WhatsAppGlyph } from './RoyalOrnaments';
import { buildWhatsAppUrl, type SiteConfig } from '../data/siteDefaults';

interface FloatingWhatsAppProps {
  config: SiteConfig;
}

export function FloatingWhatsApp({ config }: FloatingWhatsAppProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const waClass = buildWhatsAppUrl(config.whatsappNumber, config.whatsappMessage);
  const waCommunity = buildWhatsAppUrl(
    config.whatsappCommunityNumber,
    config.whatsappCommunityMessage,
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="menu"
          aria-label="Pilih tujuan WhatsApp"
          className="w-64 rounded-sm border border-[#D4AF37]/45 bg-[#120709]/96 backdrop-blur-md shadow-2xl shadow-black/80 overflow-hidden"
        >
          <div className="px-4 py-2.5 border-b border-[#D4AF37]/20 flex items-center justify-between">
            <span className="font-display text-xs tracking-wider text-[#F3D98B]">
              Hubungi via WhatsApp
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup pilihan WhatsApp"
              className="text-[#C9BCAE] hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="divide-y divide-[#D4AF37]/15">
            <a
              role="menuitem"
              href={waClass.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-2 px-4 py-3 hover:bg-[#460B14]/70 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#F5EFE6]">Join Kelas Tari</p>
                <p className="text-[11px] text-[#F3D98B] tabular-nums">{waClass.displayNumber}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
            </a>
            <a
              role="menuitem"
              href={waCommunity.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-2 px-4 py-3 hover:bg-[#460B14]/70 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#F5EFE6]">Join Komunitas</p>
                <p className="text-[11px] text-[#F3D98B] tabular-nums">
                  {waCommunity.displayNumber}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Hubungi admin via WhatsApp"
        className="inline-flex items-center gap-2.5 rounded-full bg-[#1C6E3B] hover:bg-[#228547] text-white border border-[#D4AF37]/55 shadow-lg shadow-black/60 h-12 w-12 sm:w-auto sm:px-4 justify-center transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D98B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070606]"
      >
        <WhatsAppGlyph className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
          WhatsApp Admin
        </span>
      </button>
    </div>
  );
}
