'use client';

import { useState, type CSSProperties } from 'react';
import { logoUrl } from '@/lib/api';

function initialsFromName(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9 ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return (words[0] ?? '').slice(0, 2).toUpperCase();
  return `${(words[0] ?? '')[0] ?? ''}${(words[1] ?? '')[0] ?? ''}`.toUpperCase();
}

function nearestLogoSize(px: number): 32 | 64 | 128 | 256 {
  if (px <= 32) return 32;
  if (px <= 64) return 64;
  if (px <= 128) return 128;
  return 256;
}

interface BrandLogoProps {
  slug: string;
  name: string;
  color?: string;
  size?: number;
  className?: string;
}

/**
 * Renders a brand logo from the API, falling back to a local initials avatar if the
 * image fails (API offline, or no logo on record).
 */
export function BrandLogo({ slug, name, color, size = 64, className = '' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const style: CSSProperties = { width: size, height: size };

  if (failed) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-lg font-semibold text-white ${className}`}
        style={{ ...style, background: color ?? '#111827', fontSize: Math.round(size * 0.38) }}
        role="img"
        aria-label={name}
      >
        {initialsFromName(name)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logoUrl(slug, { size: nearestLogoSize(size) })}
      alt={`${name} logo`}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`shrink-0 object-contain ${className}`}
      style={style}
    />
  );
}
