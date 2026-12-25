import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Lang } from '../types';

interface BackToTopButtonProps {
  lang: Lang;
}

const SHOW_AFTER_PX = 320;
const RING_RADIUS = 22;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function BackToTopButton({ lang }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setVisible(scrollTop > SHOW_AFTER_PX);
      setProgress(ratio);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const label = lang === 'bn' ? 'উপরে ফিরুন' : 'Back to top';
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-40 w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#093825] text-[#EAB335] shadow-[0_8px_24px_rgba(6,33,22,0.35)] border border-[#D99B1C]/45 flex items-center justify-center cursor-pointer transition-all duration-300 ease-out hover:bg-[#0F5A3C] hover:border-[#EAB335] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(6,33,22,0.45)] active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB335] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5] ${
        visible
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-4 scale-90 pointer-events-none'
      }`}
    >
      <svg
        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
        viewBox="0 0 52 52"
        aria-hidden="true"
      >
        <circle
          cx="26"
          cy="26"
          r={RING_RADIUS}
          fill="none"
          stroke="rgba(234, 179, 53, 0.2)"
          strokeWidth="2.5"
        />
        <circle
          cx="26"
          cy="26"
          r={RING_RADIUS}
          fill="none"
          stroke="#EAB335"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          className="transition-[stroke-dashoffset] duration-150 ease-out"
        />
      </svg>
      <ArrowUp
        className="relative w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5"
        strokeWidth={2.4}
      />
    </button>
  );
}
