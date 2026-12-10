import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Camera, Film, Maximize2, Play } from 'lucide-react';
import { CornerFlourish, MandalaOrnament } from './RoyalOrnaments';
import { SafeImage } from './SafeImage';
import {
  GALLERY_CATEGORIES,
  parseYouTubeEmbedUrl,
  type GalleryCategory,
  type GalleryItem,
} from '../data/siteDefaults';

interface GallerySectionProps {
  items: GalleryItem[];
  onSelectItem: (item: GalleryItem) => void;
}

function getSizeClasses(size: GalleryItem['size']): string {
  switch (size) {
    case 'featured':
      return 'md:col-span-2 md:row-span-2 min-h-[340px] md:min-h-[480px]';
    case 'wide':
      return 'md:col-span-2 min-h-[250px] md:min-h-[270px]';
    case 'tall':
      return 'md:row-span-2 min-h-[340px] md:min-h-[480px]';
    default:
      return 'min-h-[240px] md:min-h-[260px]';
  }
}

function getYouTubeThumbnail(url: string): string | null {
  const embed = parseYouTubeEmbedUrl(url);
  if (!embed) return null;
  const match = embed.match(/\/embed\/([^?]+)/);
  return match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : null;
}

export function GallerySection({
  items,
  onSelectItem,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'Semua' | GalleryCategory>('Semua');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Semua') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const hasOnlyPlaceholders = useMemo(
    () => items.every((item) => item.isPlaceholder && !item.mediaUrl),
    [items],
  );

  return (
    <section
      id="galeri"
      className="relative py-20 sm:py-28 bg-[#0A0708] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm tracking-[0.2em] text-[#D4AF37] font-medium mb-3">
              Galeri Foto &amp; Video · Our Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-wide text-[#F5EFE6] leading-tight [text-wrap:balance]">
              Dokumentasi Resmi Kegiatan Komunitas
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#C9BCAE] leading-relaxed">
              Klik foto atau video untuk memperbesar di lightbox.{' '}
              {hasOnlyPlaceholders
                ? 'Saat ini galeri menampilkan slot placeholder resmi Salatiga Bollylovers Community yang siap diisi dokumentasi asli komunitas.'
                : 'Dokumentasi momen latihan, pertunjukan, kostum, dan kebersamaan anggota.'}
            </p>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter kategori galeri"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 border-b border-[#D4AF37]/18"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'bg-[#460B14] text-[#F3D98B] border border-[#D4AF37]/55'
                    : 'text-[#C9BCAE] hover:text-[#F5EFE6] border border-transparent hover:bg-[#190A0D]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Dynamic Bento / Masonry-Style Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 px-6 text-center border border-[#D4AF37]/20 rounded-sm bg-[#10080A]">
            <p className="font-display text-lg text-[#F5EFE6] mb-2">
              Belum ada dokumentasi pada kategori ini
            </p>
            <p className="text-sm text-[#C9BCAE]">
              Dokumentasi foto dan video komunitas untuk kategori ini akan segera hadir.
            </p>
          </div>
        ) : (
          <div className={`grid grid-cols-1 auto-rows-auto ${activeCategory === 'Kebersamaan' ? 'mx-auto max-w-4xl gap-6 sm:grid-cols-2' : 'gap-5 md:grid-cols-3'}`}>
            {filteredItems.map((item, idx) => {
              const isTogethernessView = activeCategory === 'Kebersamaan';
              const isEmptySlot = !item.mediaUrl;
              const ytThumb =
                item.mediaType === 'video' && item.mediaUrl
                  ? getYouTubeThumbnail(item.mediaUrl)
                  : null;
              const isDirectVideo =
                item.mediaType === 'video' && item.mediaUrl && !ytThumb;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                  className={`group relative overflow-hidden rounded-sm border transition-colors duration-200 ${
                    isTogethernessView ? 'aspect-[3/4] min-h-0' : getSizeClasses(activeCategory === 'Semua' ? item.size : 'standard')
                  } ${
                    isEmptySlot
                      ? 'border-dashed border-[#D4AF37]/35 hover:border-[#D4AF37]/75 bg-gradient-to-br from-[#23070C] via-[#120709] to-[#080606]'
                      : 'border-[#D4AF37]/25 hover:border-[#D4AF37]/70 bg-[#0F0709]'
                  }`}
                >
                  {/* Clickable Card Area */}
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    aria-label={`Buka ${item.title}`}
                    className="w-full h-full text-left flex flex-col justify-between p-6 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F3D98B]"
                  >
                    {isEmptySlot ? (
                      <>
                        {/* Authentic Ornamental Placeholder Slot */}
                        <MandalaOrnament className="absolute -right-14 -top-14 w-56 h-56 text-[#D4AF37]/[0.11] transition-transform duration-700 group-hover:rotate-12" />
                        <CornerFlourish position="tl" />
                        <CornerFlourish position="br" />

                        <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                          <span className="text-xs text-[#D4AF37] tracking-wider">
                            {item.category} · Placeholder Resmi
                          </span>
                          {item.mediaType === 'video' ? (
                            <Film className="w-4 h-4 text-[#D4AF37]/70 shrink-0" />
                          ) : (
                            <Camera className="w-4 h-4 text-[#D4AF37]/70 shrink-0" />
                          )}
                        </div>

                        <div className="relative z-10 my-auto py-8 flex flex-col items-center justify-center text-center">
                          <div className="w-12 h-12 rounded-full border border-[#D4AF37]/40 bg-[#460B14]/45 flex items-center justify-center mb-3.5 text-[#F3D98B] group-hover:scale-110 transition-transform duration-200">
                            {item.mediaType === 'video' ? (
                              <Play className="w-5 h-5 ml-0.5" />
                            ) : (
                              <Camera className="w-5 h-5" />
                            )}
                          </div>
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5EFE6] tracking-wide mb-2 group-hover:text-[#F3D98B] transition-colors [text-wrap:balance]">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#C9BCAE] max-w-sm leading-relaxed">
                            {item.caption}
                          </p>
                        </div>

                        <div className="relative z-10 flex items-center justify-between gap-3 w-full pt-3 border-t border-[#D4AF37]/15 text-xs text-[#D8CCB9]/80">
                          <span>{item.dateLabel}</span>
                          <span className="text-[#F3D98B] group-hover:underline">
                            Lihat Pratinjau →
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Uploaded Real Photo or Video */}
                        {isDirectVideo ? (
                          <video
                            src={item.mediaUrl}
                            poster={item.posterUrl || undefined}
                            muted
                            playsInline
                            preload="metadata"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <SafeImage
                            src={ytThumb || item.posterUrl || item.mediaUrl}
                            alt={item.title}
                            className={`absolute inset-0 w-full h-full ${isTogethernessView ? 'object-contain bg-[#080606]' : 'object-cover'} transition-transform duration-500 group-hover:scale-[1.025]`}
                            fallbackLabel={item.title}
                          />
                        )}

                        <div
                          className="absolute inset-0"
                          style={{
                            background: isTogethernessView
                              ? 'linear-gradient(180deg, rgba(7,6,6,0.02) 0%, rgba(7,6,6,0.08) 55%, rgba(7,6,6,0.94) 100%)'
                              : 'linear-gradient(180deg, rgba(7,6,6,0.18) 0%, rgba(7,6,6,0.22) 45%, rgba(7,6,6,0.92) 100%)',
                          }}
                        />

                        <div className="relative z-10 flex items-center justify-end w-full">
                          <span className="w-9 h-9 rounded-full bg-[#070606]/70 border border-[#D4AF37]/45 text-[#F3D98B] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all">
                            {item.mediaType === 'video' ? (
                              <Play className="w-4 h-4 ml-0.5" />
                            ) : (
                              <Maximize2 className="w-4 h-4" />
                            )}
                          </span>
                        </div>

                        <div className="relative z-10 mt-auto">
                          <p className="text-xs text-[#F3D98B] tracking-wider mb-1">
                            {item.category} · {item.dateLabel}
                          </p>
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5EFE6] tracking-wide mb-1">
                            {item.title}
                          </h3>
                          {item.caption && (
                            <p className="text-xs sm:text-sm text-[#DED2C1] line-clamp-2">
                              {item.caption}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
