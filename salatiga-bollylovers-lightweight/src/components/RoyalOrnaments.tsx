import React from 'react';

interface MandalaProps {
  className?: string;
}

export function MandalaOrnament({ className = '' }: MandalaProps) {
  const petals16 = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const petals8 = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="200" cy="200" r="192" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
      <circle cx="200" cy="200" r="184" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" strokeOpacity="0.5" />
      <circle cx="200" cy="200" r="146" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" />
      <circle cx="200" cy="200" r="108" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
      <circle cx="200" cy="200" r="68" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" />
      <circle cx="200" cy="200" r="34" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.5" />

      {petals16.map((angle) => (
        <g key={`outer-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 18 C210 34 214 48 200 56 C186 48 190 34 200 18 Z"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.55"
          />
          <circle cx="200" cy="36" r="2.2" fill="currentColor" fillOpacity="0.45" />
          <path
            d="M200 56 C209 72 208 84 200 92 C192 84 191 72 200 56 Z"
            stroke="currentColor"
            strokeWidth="0.65"
            strokeOpacity="0.4"
          />
          <line
            x1="200"
            y1="108"
            x2="200"
            y2="132"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeOpacity="0.35"
          />
        </g>
      ))}

      {petals8.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 92 C218 112 218 134 200 146 C182 134 182 112 200 92 Z"
            stroke="currentColor"
            strokeWidth="0.85"
            strokeOpacity="0.5"
          />
          <path
            d="M200 132 C212 148 210 160 200 166 C190 160 188 148 200 132 Z"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.55"
          />
          <circle cx="200" cy="118" r="3" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.5" />
        </g>
      ))}
    </svg>
  );
}

export function RoyalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#D4AF37]/50" />
      <svg viewBox="0 0 64 20" className="w-12 h-4 text-[#D4AF37]" fill="none">
        <path
          d="M32 2 C36 7 36 13 32 18 C28 13 28 7 32 2 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <path
          d="M20 10 C24 6 27 7 29 10 C27 13 24 14 20 10 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M44 10 C40 6 37 7 35 10 C37 13 40 14 44 10 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="11" cy="10" r="1.5" fill="currentColor" fillOpacity="0.7" />
        <circle cx="53" cy="10" r="1.5" fill="currentColor" fillOpacity="0.7" />
      </svg>
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#D4AF37]/50" />
    </div>
  );
}

export function CornerFlourish({
  position,
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}) {
  const rotation: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]',
  };
  const anchor: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: 'top-3 left-3',
    tr: 'top-3 right-3',
    bl: 'bottom-3 left-3',
    br: 'bottom-3 right-3',
  };

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute w-7 h-7 text-[#D4AF37]/45 ${anchor[position]} ${rotation[position]} ${className}`}
    >
      <path d="M2 38 V10 C2 5.5 5.5 2 10 2 H38" stroke="currentColor" strokeWidth="1.1" />
      <path d="M7 28 V12 C7 9.2 9.2 7 12 7 H28" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.65" />
      <circle cx="11" cy="11" r="1.6" fill="currentColor" fillOpacity="0.8" />
    </svg>
  );
}

const SPARKLE_POINTS = [
  { left: '12%', top: '22%', size: 3, delay: '0s', duration: '4.6s' },
  { left: '24%', top: '72%', size: 2, delay: '1.1s', duration: '5.4s' },
  { left: '36%', top: '16%', size: 2.5, delay: '2.2s', duration: '4.2s' },
  { left: '68%', top: '20%', size: 3, delay: '0.7s', duration: '5.1s' },
  { left: '82%', top: '34%', size: 2, delay: '1.8s', duration: '4.8s' },
  { left: '76%', top: '76%', size: 2.5, delay: '2.6s', duration: '5.6s' },
  { left: '18%', top: '48%', size: 2, delay: '3.1s', duration: '4.9s' },
  { left: '88%', top: '62%', size: 3, delay: '0.4s', duration: '5.8s' },
  { left: '52%', top: '12%', size: 2, delay: '1.5s', duration: '4.4s' },
  { left: '44%', top: '84%', size: 2, delay: '2.9s', duration: '5.2s' },
];

export function GoldDust() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {SPARKLE_POINTS.map((dot, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#F3D98B] animate-gold-twinkle"
          style={{
            left: dot.left,
            top: dot.top,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDelay: dot.delay,
            animationDuration: dot.duration,
            boxShadow: '0 0 10px 2px rgba(212, 175, 55, 0.45)',
          }}
        />
      ))}
    </div>
  );
}

export function WhatsAppGlyph({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.03 2C6.51 2 2.02 6.49 2.02 12c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.51 22 12S17.55 2 12.03 2Zm5.82 14.13c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.66-.62-2.92-1.26-4.82-4.2-4.97-4.39-.14-.2-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.01-2.43.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.16.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.3.38-.44.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function TikTokGlyph({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

export function InstagramGlyph({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}
