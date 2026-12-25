import { useState } from 'react';
import { Landmark, Moon, GraduationCap, HandHeart } from 'lucide-react';

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-[#D99B1C]/60" />
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
        <path
          d="M6 0L7.7 4.3L12 6L7.7 7.7L6 12L4.3 7.7L0 6L4.3 4.3L6 0Z"
          fill="#D99B1C"
        />
      </svg>
      <span className="h-px w-10 bg-[#D99B1C]/60" />
    </div>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#093825] via-[#0F5A3C] to-[#1A4331] text-white/90 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 text-[#EAB335] mb-2" strokeWidth={1.5} />
        {fallbackTitle && <span className="text-sm font-medium">{fallbackTitle}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ServiceIcon({ type }: { type: 'crescent' | 'graduation' | 'heart' }) {
  if (type === 'crescent') {
    return <Moon className="w-6 h-6 text-current" strokeWidth={1.75} />;
  }
  if (type === 'graduation') {
    return <GraduationCap className="w-6 h-6 text-current" strokeWidth={1.75} />;
  }
  return <HandHeart className="w-6 h-6 text-current" strokeWidth={1.75} />;
}

export function PillarIcon({ id }: { id: 'kalima' | 'namaz' | 'zakat' | 'roza' | 'hajj' }) {
  const cls = 'w-9 h-9 text-[#093825]';
  switch (id) {
    case 'kalima':
      // Raised index finger / Shahadah symbol in crisp minimal geometry
      return (
        <svg viewBox="0 0 40 40" fill="none" className={cls} aria-hidden="true">
          <path
            d="M20 7v15M15 22v-3a2 2 0 1 1 4 0M19 20a2 2 0 1 1 4 0v2M23 21a2 2 0 1 1 4 0v5c0 4.5-3.2 7-7 7h-2c-3.5 0-6-2.8-6-6.2V23a2 2 0 1 1 4 0"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="4.5" r="1.5" fill="#D99B1C" />
        </svg>
      );
    case 'namaz':
      // Prayer arch / mihrab silhouette
      return (
        <svg viewBox="0 0 40 40" fill="none" className={cls} aria-hidden="true">
          <path
            d="M10 34V21c0-7 10-13 10-13s10 6 10 13v13"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M6 34h28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 34v-7a4 4 0 0 1 8 0v7" stroke="#D99B1C" strokeWidth="2" />
          <circle cx="20" cy="17" r="2" fill="currentColor" />
        </svg>
      );
    case 'zakat':
      // Giving hands + coin/heart
      return (
        <svg viewBox="0 0 40 40" fill="none" className={cls} aria-hidden="true">
          <circle cx="20" cy="13" r="5.5" stroke="#D99B1C" strokeWidth="2.2" />
          <path
            d="M20 10.5v5M18 12h4"
            stroke="#D99B1C"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M8 24l6 6h12l6-6M10 24c2.5-2 5.5-2 8 0h4c2.5-2 5.5-2 8 0"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M11 33h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'roza':
      // Crescent moon & star lantern
      return (
        <svg viewBox="0 0 40 40" fill="none" className={cls} aria-hidden="true">
          <path
            d="M26 26.5A10.5 10.5 0 1 1 18.5 9a8.5 8.5 0 0 0 7.5 17.5Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M26.5 10l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5Z"
            fill="#D99B1C"
          />
          <path d="M11 33h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'hajj':
      // Minimalist Kaaba geometric cube
      return (
        <svg viewBox="0 0 40 40" fill="none" className={cls} aria-hidden="true">
          <path
            d="M20 7L32 13.5v13L20 33L8 26.5v-13L20 7Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M8 13.5L20 20l12-6.5M20 20v13" stroke="currentColor" strokeWidth="2" />
          <path d="M8 17.5L20 24l12-6.5" stroke="#D99B1C" strokeWidth="2.2" />
        </svg>
      );
  }
}

export function ScallopedMedallion({
  children,
  active,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      className={`group relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#093825] transition-transform duration-200 cursor-pointer ${
        active ? 'scale-105' : 'hover:-translate-y-1 hover:scale-[1.03]'
      }`}
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full drop-shadow-[0_8px_18px_rgba(9,56,37,0.18)]"
        aria-hidden="true"
      >
        {/* 12-petal scalloped rosette silhouette matching the reference Five Pillars badges */}
        <path
          d="M60 6 C66 6 70 11 75 13 C80 15 86 12 91 16 C96 20 94 27 97 32 C100 37 107 38 109 44 C111 50 106 54 106 60 C106 66 111 70 109 76 C107 82 100 83 97 88 C94 93 96 100 91 104 C86 108 80 105 75 107 C70 109 66 114 60 114 C54 114 50 109 45 107 C40 105 34 108 29 104 C24 100 26 93 23 88 C20 83 13 82 11 76 C9 70 14 66 14 60 C14 54 9 50 11 44 C13 38 20 37 23 32 C26 27 24 20 29 16 C34 12 40 15 45 13 C50 11 54 6 60 6 Z"
          fill="#FFFFFF"
          stroke={active ? '#093825' : 'transparent'}
          strokeWidth={active ? '3' : '0'}
        />
      </svg>
      <span className="relative z-10">{children}</span>
    </button>
  );
}
