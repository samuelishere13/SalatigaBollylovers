import React from 'react';
import { motion } from 'motion/react';
import { CornerFlourish, RoyalDivider, MandalaOrnament } from './RoyalOrnaments';
import { SafeImage } from './SafeImage';
import { COMMUNITY_VALUES, type CommunityValue, type SiteConfig } from '../data/siteDefaults';

interface AboutSectionProps {
  config: SiteConfig;
  values?: CommunityValue[];
}

export function AboutSection({ config, values = COMMUNITY_VALUES }: AboutSectionProps) {
  const profileRows = [
    { label: 'Nama Komunitas', value: config.communityName },
    { label: 'Lokasi', value: config.location },
    { label: 'Fokus Kegiatan', value: config.focus },
    { label: 'Ragam Kegiatan', value: config.activitiesSummary },
  ];

  return (
    <section
      id="tentang"
      className="relative py-20 sm:py-28 bg-[#0A0708] border-t border-[#D4AF37]/15 overflow-hidden"
    >
      <MandalaOrnament className="hidden lg:block absolute -right-44 top-12 w-[520px] h-[520px] text-[#D4AF37]/[0.06]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#D4AF37] font-medium mb-3">
            Tentang Kami · Profil Komunitas
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-wide text-[#F5EFE6] leading-tight [text-wrap:balance]">
            Merayakan Keindahan Budaya India di Salatiga
          </h2>
        </div>

        {/* Balanced 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative min-h-[360px] lg:min-h-[460px] rounded-sm overflow-hidden border border-[#D4AF37]/30 bg-[#14080A]"
          >
            <SafeImage
              src={config.aboutImageUrl}
              alt="Siluet penari Bollywood dalam bingkai lengkung khas India"
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              fallbackLabel="Salatiga Bollylovers Community"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070606]/90 via-[#070606]/25 to-transparent" />
            <CornerFlourish position="tl" />
            <CornerFlourish position="tr" />
            <CornerFlourish position="bl" />
            <CornerFlourish position="br" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 border-t border-[#D4AF37]/30 pt-3.5 text-xs text-[#E5DACB]/90">
              <span className="font-display tracking-wider text-[#F3D98B]">
                Est. Komunitas Seni Tari
              </span>
              <span className="text-[#C9BCAE]">{config.location}</span>
            </div>
          </motion.div>

          {/* Right Narrative & Profile Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-base sm:text-[17px] leading-[1.8] text-[#E5DACB] mb-8 max-w-2xl">
                {config.aboutDescription}
              </p>

              {/* Structured Profile Rows (clean hairlines, no nested boxes) */}
              <dl className="divide-y divide-[#D4AF37]/18 border-y border-[#D4AF37]/25">
                {profileRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-4 sm:py-4.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 text-xs sm:text-sm font-medium tracking-wider text-[#D4AF37]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm sm:text-[15px] text-[#F5EFE6] leading-relaxed">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#C9BCAE]">
              <span>Terbuka untuk pemula &amp; umum</span>
              <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
              <span>Latihan dalam suasana kekeluargaan</span>
              <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
              <span>Berbasis di {config.location}</span>
            </div>
          </motion.div>
        </div>

        <RoyalDivider className="my-14 sm:my-16" />

        {/* Community Values Row */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#D4AF37] font-medium mb-2">
                Nilai-Nilai Komunitas
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                Fondasi Kebersamaan Kami
              </h3>
            </div>
            <p className="text-sm text-[#C9BCAE] max-w-md">
              Lima prinsip yang menjaga semangat berkarya dan persaudaraan di setiap langkah tarian.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-[#D4AF37]/20">
            {values.map((val, idx) => (
              <motion.div
                key={val.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 border-b lg:border-b-0 lg:border-r last:border-r-0 border-[#D4AF37]/15 flex flex-col gap-2.5"
              >
                <span className="font-display text-sm tracking-widest text-[#D4AF37] tabular-nums">
                  {val.number}.
                </span>
                <h4 className="font-display text-lg font-semibold text-[#F5EFE6] tracking-wide">
                  {val.title}
                </h4>
                <p className="text-sm leading-relaxed text-[#C9BCAE]">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
