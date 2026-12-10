import React, { useState, useEffect } from 'react';
import { MandalaOrnament } from './RoyalOrnaments';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B070D] via-[#130608] to-[#080606] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <MandalaOrnament className="w-40 h-40 text-[#D4AF37]/20" />
        {fallbackLabel && (
          <span className="mt-2 font-display text-xs tracking-wider text-[#D4AF37]/80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
