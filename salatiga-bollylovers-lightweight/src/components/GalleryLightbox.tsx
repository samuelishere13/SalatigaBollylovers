import React, { useEffect, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MandalaOrnament } from './RoyalOrnaments';
import { SafeImage } from './SafeImage';
import { parseYouTubeEmbedUrl, type GalleryItem } from '../data/siteDefaults';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeItemId: string | null;
  onClose: () => void;
  onNavigate: (itemId: string) => void;
}

export function GalleryLightbox({
  items,
  activeItemId,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  const currentIndex = activeItemId
    ? items.findIndex((item) => item.id === activeItemId)
    : -1;
  const activeItem = currentIndex >= 0 ? items[currentIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeItemId]);

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        const next = items[(currentIndex + 1) % items.length];
        onNavigate(next.id);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        const prev = items[(currentIndex - 1 + items.length) % items.length];
        onNavigate(prev.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeItem, currentIndex, items, onClose, onNavigate]);

  if (!activeItem) return null;

  const isEmpty = !activeItem.mediaUrl;
  const ytEmbed =
    activeItem.mediaType === 'video' && activeItem.mediaUrl
      ? parseYouTubeEmbedUrl(activeItem.mediaUrl)
      : null;

  const handlePrev = () => {
    if (items.length <= 1) return;
    onNavigate(items[(currentIndex - 1 + items.length) % items.length].id);
  };

  const handleNext = () => {
    if (items.length <= 1) return;
    onNavigate(items[(currentIndex + 1) % items.length].id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau ${activeItem.title}`}
      className="fixed inset-0 z-50 bg-[#050404]/95 backdrop-blur-md flex flex-col"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-[#D4AF37]/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs text-[#D4AF37] tracking-wider truncate">
            {activeItem.category} · {activeItem.dateLabel} ·{' '}
            <span className="tabular-nums">
              {currentIndex + 1} / {items.length}
            </span>
          </p>
          <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5EFE6] truncate">
            {activeItem.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isEmpty && activeItem.mediaType === 'image' && (
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Perkecil foto' : 'Perbesar foto'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#D4AF37]/30 text-[#F3D98B] hover:bg-[#460B14]/60 transition-colors"
            >
              {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup lightbox"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#D4AF37]/40 text-[#F5EFE6] hover:bg-[#460B14] hover:text-[#F3D98B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Viewer */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 overflow-hidden">
        {items.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Item sebelumnya"
            className="absolute left-3 sm:left-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0A0708]/85 border border-[#D4AF37]/45 text-[#F3D98B] hover:bg-[#460B14] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div
          className="relative max-w-5xl w-full max-h-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {isEmpty ? (
            <div className="relative w-full max-w-xl rounded-sm border border-dashed border-[#D4AF37]/45 bg-gradient-to-br from-[#2B070D] via-[#140709] to-[#080606] p-8 sm:p-12 text-center overflow-hidden">
              <MandalaOrnament className="w-48 h-48 mx-auto text-[#D4AF37]/20 mb-4" />
              <div className="inline-flex items-center gap-2 text-xs text-[#D4AF37] tracking-widest mb-2">
                {activeItem.mediaType === 'video' ? (
                  <Film className="w-4 h-4" />
                ) : (
                  <Camera className="w-4 h-4" />
                )}
                <span>SLOT PLACEHOLDER RESMI</span>
              </div>
              <h4 className="font-display text-2xl font-semibold text-[#F5EFE6] mb-3">
                {activeItem.title}
              </h4>
              <p className="text-sm text-[#DED2C1] leading-relaxed">
                {activeItem.caption}
              </p>
            </div>
          ) : activeItem.mediaType === 'video' ? (
            ytEmbed ? (
              <div className="w-full aspect-video rounded-sm overflow-hidden border border-[#D4AF37]/35 bg-black">
                <iframe
                  src={ytEmbed}
                  title={activeItem.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <video
                src={activeItem.mediaUrl}
                poster={activeItem.posterUrl || undefined}
                controls
                autoPlay
                playsInline
                className="max-h-[72vh] w-auto max-w-full rounded-sm border border-[#D4AF37]/35 bg-black"
              />
            )
          ) : (
            <div className="overflow-auto max-h-[74vh] rounded-sm border border-[#D4AF37]/30 bg-[#0A0708]">
              <SafeImage
                src={activeItem.mediaUrl}
                alt={activeItem.title}
                className={`max-h-[73vh] w-auto max-w-full object-contain transition-transform duration-300 cursor-pointer ${
                  zoomed ? 'scale-150 origin-center' : 'scale-100'
                }`}
                fallbackLabel={activeItem.title}
              />
            </div>
          )}
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Item berikutnya"
            className="absolute right-3 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0A0708]/85 border border-[#D4AF37]/45 text-[#F3D98B] hover:bg-[#460B14] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Caption */}
      {!isEmpty && activeItem.caption && (
        <div
          className="px-4 sm:px-8 py-4 border-t border-[#D4AF37]/15 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-sm text-[#DED2C1] max-w-3xl mx-auto">
            {activeItem.caption}
          </p>
        </div>
      )}
    </div>
  );
}
