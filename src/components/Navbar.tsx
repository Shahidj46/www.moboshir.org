import { useState, useEffect } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Lang, PageId } from '../types';
import { ASSETS, INSTITUTION } from '../data/madrasaData';

interface NavbarProps {
  lang: Lang;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenContribute: () => void;
  onToggleLang: () => void;
}

const NAV_ITEMS: { id: PageId; bn: string; en: string }[] = [
  { id: 'home', bn: 'হোম', en: 'Home' },
  { id: 'about', bn: 'পরিচিতি', en: 'About Us' },
  { id: 'projects', bn: 'প্রকল্প', en: 'Projects' },
  { id: 'sponsor', bn: 'শিক্ষার্থী স্পনসর', en: 'Sponsor a Student' },
  { id: 'expenses', bn: 'মাসিক খরচ', en: 'Monthly Expenses' },
  { id: 'reports', bn: 'আর্থিক প্রতিবেদন', en: 'Financial Reports' },
  { id: 'gallery', bn: 'গ্যালারি', en: 'Gallery' },
  { id: 'contact', bn: 'যোগাযোগ', en: 'Contact' },
];

const MOBILE_EXTRA_ITEMS: { id: PageId; bn: string; en: string }[] = [
  { id: 'profiles', bn: 'শিক্ষক ও শিক্ষার্থী পরিচিতি', en: 'Our Students & Teachers' },
  { id: 'transparency', bn: 'স্বচ্ছতা ও অ্যাডমিন নোটিশ', en: 'Transparency & Admin' },
];

export function Navbar({
  lang,
  activePage,
  onNavigate,
  onOpenContribute,
  onToggleLang,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const isTransparent = activePage === 'home' && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
        isTransparent
          ? 'bg-[#093825]/65 backdrop-blur-md border-[#D99B1C]/45 text-white'
          : 'bg-[#093825]/96 backdrop-blur-md border-[#D99B1C]/40 text-white shadow-[0_8px_24px_-12px_rgba(6,33,22,0.5)]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-3 xl:gap-5">
        {/* Zone 1: Brand mark (single-line wordmark + official circular seal) */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAB335] cursor-pointer"
          aria-label={INSTITUTION.name[lang]}
        >
          <img
            src={ASSETS.logo}
            alt={INSTITUTION.name[lang]}
            referrerPolicy="no-referrer"
            className="w-10 h-10 md:w-11 md:h-11 rounded-full object-contain shrink-0 ring-1 ring-[#EAB335]/60 bg-[#093825]"
          />
          <span className="font-display font-semibold text-[12px] sm:text-sm xl:text-[14px] tracking-wide text-white truncate max-w-[155px] sm:max-w-[260px] xl:max-w-[220px] 2xl:max-w-[300px]">
            {INSTITUTION.name[lang]}
          </span>
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          className="hidden xl:flex items-center gap-3.5 2xl:gap-5 text-[13px] 2xl:text-[14px] font-medium"
          aria-label={lang === 'bn' ? 'প্রধান নেভিগেশন' : 'Primary navigation'}
        >
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAB335] ${
                  active ? 'text-[#EAB335]' : 'text-white/90 hover:text-[#EAB335]'
                }`}
              >
                {item[lang]}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#EAB335] transition-opacity duration-150 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + Bangla/English switcher right beside it */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenContribute}
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2 text-sm font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {lang === 'bn' ? 'সহযোগিতা করুন' : 'Participate'}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'bn' ? 'Switch language to English' : 'ভাষা বাংলায় পরিবর্তন করুন'}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium text-[#EAB335] border border-[#EAB335]/45 hover:bg-[#EAB335] hover:text-[#093825] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={lang === 'bn' ? 'মেনু খুলুন' : 'Toggle menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#062116] border-t border-[#D99B1C]/30 px-4 py-5 space-y-1.5 max-h-[calc(100svh-4rem)] overflow-y-auto">
          {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F5A3C] text-[#EAB335]'
                    : 'text-white/90 hover:bg-white/5 hover:text-[#EAB335]'
                }`}
              >
                {item[lang]}
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleLang}
              className="px-3 py-2 text-sm text-white/85 hover:text-[#EAB335] border border-white/20 rounded-md cursor-pointer"
            >
              {lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContribute();
              }}
              className="flex-1 py-2.5 px-4 text-sm font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md cursor-pointer"
            >
              {lang === 'bn' ? 'সহযোগিতা করুন' : 'Participate'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
