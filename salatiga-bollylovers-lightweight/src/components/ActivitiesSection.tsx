import React from 'react';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';
import type { ActivityItem } from '../data/siteDefaults';

interface ActivitiesSectionProps {
  activities: ActivityItem[];
}

export function ActivitiesSection({ activities }: ActivitiesSectionProps) {
  return (
    <section
      id="kegiatan"
      className="relative py-20 sm:py-28 bg-[#070606] border-t border-[#D4AF37]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm tracking-[0.2em] text-[#D4AF37] font-medium mb-3">
              Kegiatan Komunitas · Our Activities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-wide text-[#F5EFE6] leading-tight [text-wrap:balance]">
              Ruang Belajar, Berkarya, dan Berbagi Energi Tari
            </h2>
          </div>
        </div>

        {/* Asymmetric Bento Grid (5 primary activities) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {activities.map((item, idx) => {
            const isFirstWide = idx === 0 && item.span === 'wide';
            const colClass = isFirstWide
              ? 'md:col-span-2 lg:col-span-4 min-h-[340px] sm:min-h-[390px]'
              : idx === 1
                ? 'md:col-span-1 lg:col-span-2 min-h-[340px] sm:min-h-[390px]'
                : 'md:col-span-1 lg:col-span-2 min-h-[310px] sm:min-h-[340px]';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: Math.min(idx * 0.06, 0.28) }}
                className={`group relative overflow-hidden rounded-sm border border-[#D4AF37]/25 hover:border-[#D4AF37]/65 bg-[#120709] transition-colors duration-200 flex flex-col justify-end ${colClass}`}
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackLabel={item.title}
                />

                {/* Measured Dark Maroon-Black Scrim for WCAG AA text contrast */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(7,6,6,0.12) 0%, rgba(22,5,8,0.52) 48%, rgba(7,6,6,0.94) 100%)',
                  }}
                />

                <div className="relative z-10 p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs tracking-[0.16em] text-[#F3D98B] mb-2">
                    <span className="font-display tabular-nums">{item.number}.</span>
                    {item.isPlaceholderVisual && (
                      <>
                        <span aria-hidden="true" className="text-[#D4AF37]/50">·</span>
                        <span className="text-[#D8CCB9]/75 tracking-normal">
                          Visual ilustrasi
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5EFE6] tracking-wide mb-2.5 group-hover:text-[#F3D98B] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#DED2C1] max-w-xl">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
