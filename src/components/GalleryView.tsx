import { useState } from 'react';
import { Maximize2, ShieldCheck, X } from 'lucide-react';
import { GalleryItem, Lang } from '../types';
import { GALLERY_ITEMS, NEWS_ITEMS } from '../data/madrasaData';
import { GoldDivider, SafeImage } from './GeometricDecor';

interface GalleryViewProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function GalleryView({ lang, onToggleLang }: GalleryViewProps) {
  const [filter, setFilter] = useState<'all' | 'study' | 'architecture' | 'campus'>('all');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2">
            {lang === 'bn' ? 'ছবি ও কার্যক্রম আপডেট' : 'Visual Archive & Updates'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-white mb-3">
            {lang === 'bn' ? 'ফটো গ্যালারি' : 'Photo Gallery'}
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === 'bn'
              ? 'মাদ্রাসার বাস্তব ছবি, শিক্ষা কার্যক্রম ও উন্নয়ন পরিকল্পনার নির্বাচিত স্থিরচিত্র।'
              : 'Authentic photographs of our campus, existing rooms, and future learning vision.'}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {/* Filter Tabs */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-[#EFEAE0] rounded-lg">
            {[
              { id: 'all' as const, bn: 'সব ছবি', en: 'All' },
              { id: 'campus' as const, bn: 'মাদ্রাসার ছবি', en: 'Campus Photos' },
              { id: 'study' as const, bn: 'শিক্ষা ও হিফজ', en: 'Study' },
              { id: 'architecture' as const, bn: 'স্থাপত্য', en: 'Architecture' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  filter === t.id
                    ? 'bg-[#093825] text-white shadow-sm'
                    : 'text-[#35443E] hover:text-[#093825]'
                }`}
              >
                {t[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(item)}
              className="group bg-white border border-[#0F5A3C]/12 rounded-lg overflow-hidden text-left shadow-[0_8px_24px_-16px_rgba(9,56,37,0.16)] cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-[#093825] overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[#062116]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Maximize2 className="w-6 h-6 text-[#EAB335]" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-[#093825] mb-1">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-[#52615B] leading-relaxed">
                  {item.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Child Dignity & Consent Commitment */}
        <section className="bg-[#EAF2EE] border border-[#0F5A3C]/15 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4">
          <ShieldCheck className="w-7 h-7 text-[#0F5A3C] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-xl font-semibold text-[#093825] mb-1.5">
              {lang === 'bn' ? 'শিশুদের মর্যাদা ও গোপনীয়তা সুরক্ষা নীতি' : 'Child Dignity & Privacy Policy'}
            </h2>
            <p className="text-sm text-[#35443E] leading-relaxed">
              {lang === 'bn'
                ? 'আমাদের ওয়েবসাইট ও প্রচারণায় অভিভাবক বা তত্ত্বাবধায়কের সম্মতি ছাড়া কোনো শিক্ষার্থীর ছবি, পূর্ণ নাম বা ব্যক্তিগত তথ্য প্রকাশ করা হয় না। কোনো শিশুকে অসহায়ভাবে উপস্থাপন না করে সম্মানের সাথে তাদের শিক্ষা ও অগ্রগতিকে তুলে ধরাই আমাদের নীতি।'
                : 'No student photograph, full name, or personal detail is published without documented guardian consent. We uphold every child’s dignity and celebrate learning rather than depicting vulnerability.'}
            </p>
          </div>
        </section>

        {/* Recent Updates List */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-2">
              {lang === 'bn' ? 'সাম্প্রতিক কার্যক্রম ও ঘোষণা' : 'Recent Announcements'}
            </h2>
            <GoldDivider />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_ITEMS.map((news) => (
              <article
                key={news.id}
                className="bg-white border border-[#0F5A3C]/12 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#093825]">
                  <SafeImage
                    src={news.image}
                    alt={news.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#0F5A3C] mb-2 tabular-nums">
                    {news.date[lang]}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#093825] mb-2">
                    {news.title[lang]}
                  </h3>
                  <p className="text-sm text-[#52615B] leading-relaxed">
                    {news.body[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#093825] rounded-lg overflow-hidden border border-[#D99B1C]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#EAB335] hover:text-[#093825] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <SafeImage
              src={lightbox.image}
              alt={lightbox.title[lang]}
              className="w-full max-h-[70vh] object-contain bg-[#062116]"
            />
            <div className="px-6 py-4 text-white">
              <h3 className="font-display text-lg font-semibold text-[#EAB335]">
                {lightbox.title[lang]}
              </h3>
              <p className="text-sm text-white/85 mt-1">{lightbox.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
