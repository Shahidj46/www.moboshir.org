import { useState } from 'react';
import {
  Send,
  Calendar,
  Facebook,
  Youtube,
  X,
} from 'lucide-react';
import { Lang, NewsItem, NewsletterRecord, PageId } from '../types';
import { ASSETS, INSTITUTION, NEWS_ITEMS } from '../data/madrasaData';
import { SafeImage } from './GeometricDecor';

interface FooterProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigate: (page: PageId) => void;
  onSubscribe: (record: NewsletterRecord) => void;
}

export function Footer({ lang, onToggleLang, onNavigate, onSubscribe }: FooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onSubscribe({
      name: name.trim() || (lang === 'bn' ? 'শুভানুধ্যায়ী' : 'Well-wisher'),
      email: email.trim(),
      subscribedAt: new Date().toISOString(),
    });
    setName('');
    setEmail('');
    setSubscribed(true);
    window.setTimeout(() => setSubscribed(false), 5000);
  };

  const quickLinks: { id: PageId; bn: string; en: string }[] = [
    { id: 'about', bn: 'আমাদের পরিচিতি ও শিক্ষক-শিক্ষার্থী', en: 'About, Faculty & Students' },
    { id: 'projects', bn: 'উন্নয়ন প্রকল্প ও লিল্লাহ তহবিল', en: 'Initiatives & Lillah Funds' },
    { id: 'transparency', bn: 'স্বচ্ছতা, বাজেট ও রোডম্যাপ', en: 'Transparency & Roadmap' },
    { id: 'gallery', bn: 'ফটো গ্যালারি', en: 'Photo Gallery' },
  ];

  return (
    <footer className="relative bg-[#061811] text-white overflow-hidden">
      {/* Subtle open-Quran dusk texture matching reference layout */}
      <SafeImage
        src={ASSETS.quranBanner}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-[0.14] pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#061811]/90 via-[#061811]/94 to-[#04100B]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: পরিচিতি ও গুরুত্বপূর্ণ লিংক (replaces redundant Contact info) */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={ASSETS.logo}
                alt={INSTITUTION.name[lang]}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-contain shrink-0 ring-1 ring-[#EAB335]/60 bg-[#093825]"
              />
              <div>
                <h3 className="font-display text-base font-semibold text-[#EAB335] leading-snug">
                  {INSTITUTION.name[lang]}
                </h3>
                <p className="text-xs text-white/65 mt-0.5 tabular-nums">
                  {lang === 'bn' ? 'স্থাপিত: ১৫ এপ্রিল ১৯৯৪' : 'Est. 15 April 1994'}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-5">
              {INSTITUTION.tagline[lang]}
            </p>
            <p className="text-xs font-semibold text-[#EAB335]/90 mb-2.5">
              {lang === 'bn' ? 'গুরুত্বপূর্ণ লিংক' : 'Quick Links'}
            </p>
            <ul className="space-y-2 text-sm text-white/85">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#EAB335] transition-colors cursor-pointer text-left"
                  >
                    {link[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: সর্বশেষ সংবাদ */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-semibold text-[#EAB335] mb-4">
              {lang === 'bn' ? 'সর্বশেষ সংবাদ ও আপডেট' : 'Latest Updates'}
            </h3>
            <ul className="divide-y divide-white/10">
              {NEWS_ITEMS.map((item) => (
                <li key={item.id} className="py-3 first:pt-0">
                  <button
                    type="button"
                    onClick={() => setSelectedNews(item)}
                    className="group flex items-start gap-3.5 text-left w-full cursor-pointer"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title[lang]}
                      className="w-16 h-14 object-cover rounded-sm shrink-0 bg-[#093825]"
                    />
                    <div className="min-w-0">
                      <p className="text-sm text-white/90 group-hover:text-[#EAB335] transition-colors leading-snug line-clamp-2 mb-1">
                        {item.title[lang]}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#EAB335]/85 tabular-nums">
                        <Calendar className="w-3 h-3" />
                        {item.date[lang]}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: নিউজলেটার */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-semibold text-[#EAB335] mb-4">
              {lang === 'bn' ? 'নিউজলেটার' : 'Newsletter'}
            </h3>
            <p className="text-sm text-white/80 leading-relaxed mb-5">
              {lang === 'bn'
                ? 'মাসিক আয়-ব্যয়ের প্রতিবেদন, উন্নয়ন অগ্রগতি ও কার্যক্রমের নিয়মিত আপডেট পেতে যুক্ত থাকুন।'
                : 'Receive monthly transparency updates, campus progress, and community announcements.'}
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'bn' ? 'আপনার নাম' : 'Your name'}
                className="w-full h-11 px-4 text-sm bg-transparent border border-white/25 rounded-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#EAB335]"
              />
              <div className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === 'bn' ? 'আপনার ইমেইল দিন' : 'Your email address'}
                  className="flex-1 min-w-0 h-11 px-4 text-sm bg-transparent border border-r-0 border-white/25 rounded-l-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#EAB335]"
                />
                <button
                  type="submit"
                  aria-label={lang === 'bn' ? 'সাবস্ক্রাইব করুন' : 'Subscribe'}
                  className="w-12 h-11 bg-[#EAB335] hover:bg-[#D99B1C] text-[#093825] flex items-center justify-center rounded-r-sm transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-[#EAB335]">
                  {lang === 'bn'
                    ? 'জাযাকাল্লাহ খাইর! আপনার ইমেইল সংরক্ষিত হয়েছে।'
                    : 'JazakAllah Khair! Your email has been saved locally.'}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="relative z-10 border-t border-[#D99B1C]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/75">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-center sm:text-left">
            <span className="text-[#EAB335]">
              © 2026 {INSTITUTION.shortName[lang]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত' : 'All rights reserved'}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onToggleLang}
              className="hover:text-[#EAB335] underline-offset-4 hover:underline cursor-pointer"
            >
              {lang === 'bn' ? 'English' : 'বাংলা'}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={INSTITUTION.contact.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#EAB335] hover:text-[#093825] flex items-center justify-center transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={INSTITUTION.contact.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#EAB335] hover:text-[#093825] flex items-center justify-center transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* News Detail Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="max-w-xl w-full bg-[#FBF9F5] text-[#1A2420] rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-[#093825]">
              <SafeImage
                src={selectedNews.image}
                alt={selectedNews.title[lang]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-[#EAB335] hover:text-[#093825] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#0F5A3C] mb-2 tabular-nums">
                {selectedNews.date[lang]}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#093825] mb-3">
                {selectedNews.title[lang]}
              </h3>
              <p className="text-[15px] text-[#52615B] leading-relaxed">
                {selectedNews.body[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
