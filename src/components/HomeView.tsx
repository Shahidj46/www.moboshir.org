import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowRight,
  X,
  BookOpen,
  Users,
  Award,
  ShieldCheck,
  Megaphone,
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  PencilLine,
} from 'lucide-react';
import {
  GalleryItem,
  Lang,
  MessageRecord,
  NoticeRecord,
  PageId,
  PillarOfIslam,
} from '../types';
import {
  ASSETS,
  DAILY_PROGRAMS,
  FIVE_PILLARS,
  GALLERY_ITEMS,
  HERO_SLIDES,
  INSTITUTION,
  SERVICE_PILLARS,
  STATS_ITEMS,
  formatBDT,
  formatNumber,
} from '../data/madrasaData';
import {
  GoldDivider,
  PillarIcon,
  SafeImage,
  ScallopedMedallion,
  ServiceIcon,
} from './GeometricDecor';

interface HomeViewProps {
  lang: Lang;
  onToggleLang: () => void;
  totalCollected: number;
  activeNotice: NoticeRecord;
  onSaveNotice: (notice: NoticeRecord) => void;
  onNavigate: (page: PageId) => void;
  onOpenContribute: (fundId?: string) => void;
  onSubmitMessage: (msg: MessageRecord) => void;
}

export function HomeView({
  lang,
  totalCollected,
  activeNotice,
  onSaveNotice,
  onNavigate,
  onOpenContribute,
  onSubmitMessage,
}: HomeViewProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activePillar, setActivePillar] = useState<PillarOfIslam>(FIVE_PILLARS[0]);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // Admin notice edit modal state
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [nDate, setNDate] = useState('');
  const [nTitle, setNTitle] = useState('');
  const [nBody, setNBody] = useState('');
  const [nHighlights, setNHighlights] = useState('');

  const openNoticeEditor = () => {
    setNDate(activeNotice.date);
    setNTitle(activeNotice.title);
    setNBody(activeNotice.body);
    setNHighlights(activeNotice.highlights.join('\n'));
    setNoticeModalOpen(true);
  };

  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nTitle.trim() || !nBody.trim()) return;
    onSaveNotice({
      id: `notice-${Date.now()}`,
      date: nDate.trim() || activeNotice.date,
      title: nTitle.trim(),
      body: nBody.trim(),
      highlights: nHighlights
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      updatedAt: new Date().toISOString(),
    });
    setNoticeModalOpen(false);
  };

  // Home Contact form state
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cSubject, setCSubject] = useState('');
  const [cBody, setCBody] = useState('');
  const [cSent, setCSent] = useState(false);

  const handleHomeContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cBody.trim()) return;
    onSubmitMessage({
      id: `msg-${Date.now()}`,
      name: cName.trim(),
      email: cEmail.trim(),
      phone: cPhone.trim(),
      subject: cSubject.trim() || (lang === 'bn' ? 'সাধারণ জিজ্ঞাসা' : 'General inquiry'),
      body: cBody.trim(),
      createdAt: new Date().toISOString(),
    });
    setCName('');
    setCEmail('');
    setCPhone('');
    setCSubject('');
    setCBody('');
    setCSent(true);
    window.setTimeout(() => setCSent(false), 6000);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];
  const progressPct = Math.min(
    100,
    Math.round((totalCollected / INSTITUTION.stats.phaseOneGoal) * 100)
  );

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  // Featured 4 items for the asymmetric gallery layout (tall left, 2 stacked mid, tall right)
  const featuredLeft = GALLERY_ITEMS[0];
  const featuredMidTop = GALLERY_ITEMS[1];
  const featuredMidBottom = GALLERY_ITEMS[2];
  const featuredRight = GALLERY_ITEMS[3];

  return (
    <div>
      {/* 1. Full-Bleed Hero Slider */}
      <section className="relative w-full min-h-[72svh] sm:min-h-[82vh] max-h-[860px] flex items-center justify-center overflow-hidden bg-[#062116] text-white pt-16">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === slideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={idx !== slideIndex}
          >
            <SafeImage
              src={slide.image}
              alt={slide.headline[lang]}
              className="w-full h-full object-cover scale-[1.01]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#062116]/80 via-[#093825]/62 to-[#062116]/88" />
          </div>
        ))}

        {/* Slide Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label={lang === 'bn' ? 'পূর্ববর্তী স্লাইড' : 'Previous slide'}
          className="hidden sm:flex absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-md border border-[#EAB335]/60 bg-[#062116]/45 text-white hover:bg-[#EAB335] hover:text-[#093825] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label={lang === 'bn' ? 'পরবর্তী স্লাইড' : 'Next slide'}
          className="hidden sm:flex absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-md border border-[#EAB335]/60 bg-[#062116]/45 text-white hover:bg-[#EAB335] hover:text-[#093825] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Centered Reverent Typography */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center py-12 sm:py-16">
          <p
            className="font-arabic text-2xl sm:text-5xl md:text-[56px] text-white/95 leading-tight mb-4 sm:mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            aria-label="Bismillahir Rahmanir Rahim"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          <p className="text-sm sm:text-lg text-white/90 font-medium tracking-wide mb-2.5 sm:mb-3">
            {currentSlide.greeting[lang]}
          </p>

          <h1 className="font-display text-[26px] sm:text-4xl md:text-[52px] font-semibold leading-[1.28] text-white mb-3 max-w-3xl mx-auto">
            {currentSlide.headline[lang]}
          </h1>

          <p className="text-base sm:text-xl font-medium text-[#EAB335] mb-4 sm:mb-5">
            {currentSlide.reference[lang]}
          </p>

          <p className="text-sm sm:text-lg text-white/88 max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-8">
            {currentSlide.subtitle[lang]}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => onOpenContribute('lillah-sponsor')}
              className="px-7 py-3 text-sm sm:text-base font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'লিল্লাহ উদ্যোগে অংশ নিন' : 'Join Lillah Initiative'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="px-7 py-3 text-sm sm:text-base font-medium text-white border border-white/45 hover:border-[#EAB335] hover:text-[#EAB335] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'আমাদের পরিচিতি' : 'About Our Madrasa'}
            </button>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 inset-x-0 z-20 flex items-center justify-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`${lang === 'bn' ? 'স্লাইড' : 'Slide'} ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === slideIndex
                  ? 'w-8 bg-[#EAB335]'
                  : 'w-2.5 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Quiet Institutional Utility Ribbon (Location · Founded · Stats) */}
      <section className="bg-[#093825] text-white/90 border-b border-[#D99B1C]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm tabular-nums">
          <span>{INSTITUTION.location[lang]}</span>
          <span className="text-[#EAB335]/70" aria-hidden="true">·</span>
          <span>{lang === 'bn' ? 'স্থাপিত: ১৫ এপ্রিল ১৯৯৪' : 'Est. 15 April 1994'}</span>
          <span className="text-[#EAB335]/70" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onNavigate('profiles')}
            className="text-[#EAB335] hover:underline underline-offset-4 cursor-pointer"
          >
            {lang === 'bn' ? 'শিক্ষক ও শিক্ষার্থী পরিচিতি →' : 'Teachers & Students →'}
          </button>
        </div>
      </section>

      {/* 4-Card Stats Strip with crisp corners & refined hover animation */}
      <section className="bg-[#F5F1E8] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-b border-[#0F5A3C]/10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {STATS_ITEMS.map((stat) => {
            const Icon =
              stat.icon === 'book'
                ? BookOpen
                : stat.icon === 'teacher'
                  ? Users
                  : stat.icon === 'award'
                    ? Award
                    : ShieldCheck;
            return (
              <div
                key={stat.id}
                className="group relative overflow-hidden bg-white rounded-xl border border-[#0F5A3C]/12 hover:border-[#D99B1C]/70 px-4 py-6 sm:px-6 sm:py-8 text-center shadow-[0_10px_28px_-18px_rgba(9,56,37,0.22)] hover:shadow-[0_20px_36px_-18px_rgba(9,56,37,0.34)] transition-all duration-200 ease-out hover:-translate-y-1.5 cursor-default"
              >
                <span
                  className="absolute top-0 inset-x-0 h-[3px] bg-[#0F5A3C] group-hover:bg-[#D99B1C] transition-colors duration-200"
                  aria-hidden="true"
                />
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0F5A3C] text-white group-hover:bg-[#EAB335] group-hover:text-[#093825] group-hover:scale-110 flex items-center justify-center mx-auto mb-3 sm:mb-4 transition-all duration-200 ease-out">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <p className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#093825] group-hover:text-[#0F5A3C] tabular-nums mb-1 transition-colors duration-200">
                  {stat.value[lang]}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#52615B] group-hover:text-[#1A2420] transition-colors duration-200 leading-snug">
                  {stat.label[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. আমাদের সেবা সমূহ (Our Educational Programs — matching screenshot 2) */}
      <section className="bg-islamic-lattice py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#093825] mb-3">
              {lang === 'bn' ? 'আমাদের শিক্ষা ও সেবা বিভাগ' : 'Our Academic & Welfare Programs'}
            </h2>
            <GoldDivider className="mb-4" />
            <p className="text-[#52615B] text-base sm:text-[17px] leading-relaxed">
              {lang === 'bn'
                ? 'মানসম্মত কোরআন শিক্ষা, নিরাপদ ও মর্যাদাপূর্ণ পরিবেশ এবং যত্নশীল শিক্ষকমণ্ডলীর মাধ্যমে আমরা নিরবচ্ছিন্ন শিক্ষা সেবা প্রদান করছি।'
                : 'Providing steadfast Quranic instruction, dignified boarding, and dedicated mentorship in a calm, caring environment.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="group bg-white hover:bg-[#093825] border border-[#0F5A3C]/10 hover:border-[#EAB335]/80 rounded-lg px-8 py-11 text-center shadow-[0_8px_30px_-18px_rgba(9,56,37,0.18)] hover:shadow-[0_22px_42px_-16px_rgba(9,56,37,0.42)] hover:-translate-y-1.5 transition-all duration-300 ease-out"
              >
                {/* Framed geometric icon lockup inspired by screenshot 2 */}
                <div className="relative w-16 h-16 mx-auto mb-7">
                  <div
                    className="absolute -top-2 -left-2 w-14 h-14 border border-[#093825]/35 group-hover:border-[#EAB335]/75 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 w-14 h-14 ml-2 mt-2 bg-[#093825] text-white group-hover:bg-[#EAB335] group-hover:text-[#093825] flex items-center justify-center transition-colors duration-300">
                    <ServiceIcon type={pillar.icon} />
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-[22px] font-semibold text-[#093825] group-hover:text-[#EAB335] mb-3 transition-colors duration-300">
                  {pillar.title[lang]}
                </h3>
                <div
                  className="w-10 group-hover:w-16 h-0.5 bg-[#D99B1C] group-hover:bg-[#EAB335] mx-auto mb-4 transition-all duration-300"
                  aria-hidden="true"
                />
                <p className="text-[#52615B] group-hover:text-white/90 text-[15px] leading-relaxed transition-colors duration-300">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. লিল্লাহ তহবিল ও উন্নয়ন উদ্যোগ (Progress Banner — matching screenshot 3) */}
      <section className="relative w-full py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#093825] text-white">
        <SafeImage
          src={ASSETS.heroTwilight}
          alt={lang === 'bn' ? 'মসজিদের গোধূলি দৃশ্য' : 'Twilight mosque reflection'}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062116]/78 via-[#0F5A3C]/72 to-[#062116]/85" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="text-sm sm:text-base font-semibold tracking-wide text-[#EAB335] mb-2">
            {lang === 'bn' ? 'আপনার সদকায়ে জারিয়াহ' : 'Your Sadaqah Jariyah'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[44px] font-semibold text-white mb-4">
            {lang === 'bn'
              ? 'লিল্লাহ তহবিল ও উন্নয়ন উদ্যোগ'
              : 'Lillah Stewardship & Development'}
          </h2>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-9">
            {lang === 'bn'
              ? 'শিক্ষার্থীদের নিরাপদ আবাসন, আধুনিক হিফজ শ্রেণিকক্ষ, পুষ্টিকর খাবার ও শিক্ষা উপকরণ গড়ে তুলতে আমাদের এই স্বচ্ছ ও দীর্ঘমেয়াদি কল্যাণমূলক উদ্যোগে শরিক হোন।'
              : 'Join our transparent Phase-1 initiative to upgrade classrooms, dignified boarding, pure water, and learning tools for our students.'}
          </p>

          {/* Progress Bar */}
          <div className="max-w-xl mx-auto mb-8">
            <div className="flex items-center justify-between text-xs sm:text-sm text-white/90 mb-2 tabular-nums">
              <span>
                {lang === 'bn'
                  ? `অংশগ্রহণ: ${formatBDT(totalCollected, lang)}`
                  : `Contributed: ${formatBDT(totalCollected, lang)}`}
              </span>
              <span>
                {lang === 'bn'
                  ? `প্রাথমিক লক্ষ্য: ${formatBDT(INSTITUTION.stats.phaseOneGoal, lang)}`
                  : `Phase-1 Plan: ${formatBDT(INSTITUTION.stats.phaseOneGoal, lang)}`}
              </span>
            </div>
            <div
              className="h-7 w-full bg-white/95 rounded-sm overflow-hidden p-0.5"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-[#EAB335] text-[#093825] text-xs font-bold flex items-center justify-center transition-all duration-500 tabular-nums"
                style={{ width: `${Math.max(progressPct, 10)}%` }}
              >
                {formatNumber(progressPct, lang)}%
              </div>
            </div>
          </div>

          <p className="font-display text-xl sm:text-2xl text-white/95 mb-8">
            {lang === 'bn'
              ? 'মাদ্রাসার সার্বিক উন্নয়নে আপনার অংশগ্রহণ অত্যন্ত মূল্যবান।'
              : 'Every sincere contribution sustains sacred knowledge for generations.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenContribute('campus-upgrade')}
              className="px-8 py-3 text-sm sm:text-base font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'সহযোগিতা করুন' : 'Participate Now'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium text-white border border-white/45 hover:border-[#EAB335] hover:text-[#EAB335] rounded-md transition-colors cursor-pointer"
            >
              <span>{lang === 'bn' ? '৫টি প্রকল্প দেখুন' : 'View 5 Initiatives'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. কোরআনের বাণী ব্যানার (Surah Ar-Rahman Banner — matching screenshot 4) */}
      <section className="relative w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#120D08] text-white">
        <SafeImage
          src={ASSETS.quranBanner}
          alt={lang === 'bn' ? 'রেহালে খোলা পবিত্র কোরআন' : 'Open Holy Quran on wooden stand'}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#093825]/35 via-[#181007]/65 to-[#062116]/90" />

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="hidden lg:block lg:col-span-5" />
          <div className="lg:col-span-7 text-center lg:text-right">
            <p
              className="font-arabic text-3xl sm:text-5xl md:text-6xl text-white leading-[1.45] mb-4 sm:mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
              lang="ar"
            >
              فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ
            </p>
            <p className="font-display text-xl sm:text-2xl text-white/95 leading-snug mb-3">
              {lang === 'bn'
                ? 'সুতরাং তোমরা উভয়ে তোমাদের প্রতিপালকের কোন কোন অনুগ্রহ অস্বীকার করবে?'
                : 'So which of the favors of your Lord would you deny?'}
            </p>
            <p className="text-sm sm:text-base font-medium text-[#EAB335]">
              {lang === 'bn'
                ? '{ সূরা আর-রহমান ৫৫:১৩ }'
                : '{ Surah Ar-Rahman 55:13 }'}
            </p>
          </div>
        </div>
      </section>

      {/* 5. আমাদের প্রতিদিনের কার্যক্রম (Daily Schedule Duo — matching screenshots 4 & 5) */}
      <section className="bg-white py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#093825] mb-3">
              {lang === 'bn' ? 'আমাদের প্রতিদিনের কার্যক্রম' : 'Our Daily Academic Rhythm'}
            </h2>
            <GoldDivider className="mb-4" />
            <p className="text-[#52615B] text-base sm:text-[17px] leading-relaxed">
              {lang === 'bn'
                ? 'শিক্ষার্থীদের কোরআন শিক্ষা, নৈতিকতা ও সার্বিক কল্যাণ নিশ্চিত করতে আমরা প্রতিদিন সুশৃঙ্খল সময়সূচি অনুসরণ করি।'
                : 'Every day follows a balanced, nurturing rhythm pairing sacred memorization with character and general studies.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {DAILY_PROGRAMS.map((program) => (
              <div
                key={program.id}
                className="group relative aspect-[4/3] sm:aspect-[16/10] rounded-lg overflow-hidden bg-[#093825] shadow-[0_12px_32px_-16px_rgba(9,56,37,0.3)]"
              >
                <SafeImage
                  src={program.image}
                  alt={program.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062116]/90 via-[#062116]/52 to-[#062116]/25 flex flex-col items-center justify-center text-center px-5 py-6 sm:px-6 sm:py-8">
                  <p className="text-xs sm:text-sm font-semibold text-[#EAB335] mb-2 tabular-nums">
                    {program.time[lang]}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl lg:text-[28px] font-semibold text-white mb-2">
                    {program.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-[15px] text-white/85 max-w-md leading-relaxed">
                    {program.subtitle[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ইসলামের পাঁচ স্তম্ভ (Warm Antique Gold Band — balanced on mobile) */}
      <section className="w-full bg-gradient-to-r from-[#D99B1C] via-[#E5A723] to-[#D99B1C] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-8 sm:mb-10 drop-shadow-[0_1px_2px_rgba(9,56,37,0.18)]">
            {lang === 'bn' ? 'ইসলামের পাঁচ স্তম্ভ' : 'Five Pillars of Islam'}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 sm:gap-8 justify-items-center">
            {FIVE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col items-center gap-2.5 sm:gap-3 last:col-span-2 sm:last:col-span-1"
              >
                <ScallopedMedallion
                  active={activePillar.id === pillar.id}
                  onClick={() => setActivePillar(pillar)}
                  ariaLabel={pillar.title[lang]}
                >
                  <PillarIcon id={pillar.id} />
                </ScallopedMedallion>
                <span className="text-base sm:text-lg font-semibold text-[#093825]">
                  {pillar.title[lang]}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive subtle explanation drawer */}
          <div className="mt-10 max-w-2xl mx-auto bg-white/95 text-[#1A2420] rounded-lg px-6 py-5 shadow-[0_10px_28px_-14px_rgba(9,56,37,0.28)]">
            <div className="flex items-center justify-center gap-3 mb-1.5">
              <span className="font-display text-lg font-semibold text-[#093825]">
                {activePillar.title[lang]}
              </span>
              <span className="text-[#D99B1C]" aria-hidden="true">·</span>
              <span className="font-arabic text-xl text-[#0F5A3C]" lang="ar">
                {activePillar.arabic}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] text-[#52615B] leading-relaxed">
              {activePillar.summary[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* নোটিশ বোর্ড — Single focused box showing the admin-published notice */}
      <section className="bg-[#F3EFE7] py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#0F5A3C]/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#093825] inline-flex items-center gap-3 mb-2">
              <Megaphone className="w-7 h-7 text-[#0F5A3C]" strokeWidth={1.8} />
              <span>{lang === 'bn' ? 'নোটিশ বোর্ড' : 'Notice Board'}</span>
            </h2>
            <GoldDivider />
          </div>

          <div className="bg-white border border-[#0F5A3C]/25 rounded-xl p-6 sm:p-9 shadow-[0_14px_36px_-22px_rgba(9,56,37,0.28)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#0F5A3C]/12">
              <span className="text-xs sm:text-sm font-semibold text-[#0F5A3C] tabular-nums">
                {activeNotice.date}
              </span>
              <button
                type="button"
                onClick={openNoticeEditor}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52615B] hover:text-[#093825] transition-colors cursor-pointer"
              >
                <PencilLine className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'নোটিশ আপডেট (অ্যাডমিন)' : 'Update Notice (Admin)'}</span>
              </button>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#093825] mb-3 leading-snug">
              {activeNotice.title}
            </h3>
            <p className="text-sm sm:text-[16px] text-[#35443E] leading-relaxed">
              {activeNotice.body}
            </p>

            {activeNotice.highlights.length > 0 && (
              <ul className="mt-4 pt-4 border-t border-[#0F5A3C]/10 space-y-2 text-sm text-[#35443E]">
                {activeNotice.highlights.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#D99B1C] font-bold">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* 7. ফটো গ্যালারি (Renamed to Photo Gallery only & showcasing real attached madrasa photos) */}
      <section className="bg-islamic-lattice py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#093825] mb-3">
              {lang === 'bn' ? 'ফটো গ্যালারি' : 'Photo Gallery'}
            </h2>
            <GoldDivider className="mb-4" />
            <p className="text-[#52615B] text-base sm:text-[17px] leading-relaxed">
              {lang === 'bn'
                ? 'মাদ্রাসার বর্তমান অবকাঠামো ও শিক্ষা কার্যক্রমের বাস্তব চিত্রসমূহ।'
                : 'Authentic photographs of our campus building, current rooms, and learning vision.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* Tall Left */}
            <button
              type="button"
              onClick={() => setLightboxItem(featuredLeft)}
              className="group relative md:col-span-5 min-h-[250px] sm:min-h-[340px] md:min-h-[470px] overflow-hidden border-[4px] sm:border-[5px] border-[#E5A723] bg-[#093825] text-left cursor-pointer"
            >
              <SafeImage
                src={featuredLeft.image}
                alt={featuredLeft.title[lang]}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062116]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-5">
                <span className="text-white font-display text-lg font-medium">
                  {featuredLeft.title[lang]}
                </span>
                <Maximize2 className="w-5 h-5 text-[#EAB335] shrink-0" />
              </div>
            </button>

            {/* Stacked Middle */}
            <div className="md:col-span-3 flex flex-col gap-4 sm:gap-5">
              {[featuredMidTop, featuredMidBottom].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative flex-1 min-h-[190px] sm:min-h-[220px] overflow-hidden border-[4px] sm:border-[5px] border-[#E5A723] bg-[#093825] text-left cursor-pointer"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[#062116]/55 group-hover:bg-[#062116]/70 transition-colors flex flex-col items-center justify-center p-4 text-center">
                    <span className="font-display text-base font-medium text-[#EAB335] mb-2">
                      {item.title[lang]}
                    </span>
                    <span className="w-8 h-8 border border-white/60 flex items-center justify-center text-white">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Tall Right */}
            <button
              type="button"
              onClick={() => setLightboxItem(featuredRight)}
              className="group relative md:col-span-4 min-h-[250px] sm:min-h-[340px] md:min-h-[470px] overflow-hidden border-[4px] sm:border-[5px] border-[#E5A723] bg-[#093825] text-left cursor-pointer"
            >
              <SafeImage
                src={featuredRight.image}
                alt={featuredRight.title[lang]}
                className="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062116]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-5">
                <span className="text-white font-display text-lg font-medium">
                  {featuredRight.title[lang]}
                </span>
                <Maximize2 className="w-5 h-5 text-[#EAB335] shrink-0" />
              </div>
            </button>
          </div>

          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="px-8 py-3 text-sm sm:text-base font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'আরও দেখুন' : 'View Full Gallery'}
            </button>
          </div>
        </div>
      </section>

      {/* আমাদের সাথে যোগাযোগ (Contact Section — modernized from attached reference screenshot) */}
      <section className="bg-[#FBF9F5] py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#0F5A3C]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs sm:text-sm font-semibold text-[#D99B1C] mb-2">
              {lang === 'bn' ? 'যোগাযোগ করুন' : 'Get in Touch'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#093825] mb-3">
              {lang === 'bn' ? 'আমাদের সাথে যোগাযোগ' : 'Contact Us'}
            </h2>
            <GoldDivider />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Info Card */}
            <div className="lg:col-span-5 bg-white border border-[#0F5A3C]/12 rounded-xl p-7 sm:p-9 shadow-[0_14px_36px_-22px_rgba(9,56,37,0.22)] flex flex-col justify-between gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0F5A3C] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#093825] mb-2">
                      {lang === 'bn' ? 'ঠিকানা' : 'Address'}
                    </h3>
                    <p className="text-sm text-[#35443E] leading-relaxed mb-2">
                      {INSTITUTION.location[lang]}
                    </p>
                    <p className="text-sm text-[#52615B] flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#0F5A3C] shrink-0" />
                      <span>{INSTITUTION.contact.phonePlaceholder[lang]}</span>
                    </p>
                    <p className="text-sm text-[#52615B] flex items-center gap-2 mt-1 break-all">
                      <Mail className="w-3.5 h-3.5 text-[#0F5A3C] shrink-0" />
                      <span>{INSTITUTION.contact.email}</span>
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#0F5A3C]/10">
                    <h3 className="font-display text-lg font-semibold text-[#093825] mb-2">
                      {lang === 'bn'
                        ? 'লিল্লাহ ও সহযোগিতা পাঠানোর মাধ্যম'
                        : 'Lillah Participation Channels'}
                    </h3>
                    <div className="space-y-1.5 text-sm text-[#52615B] leading-relaxed">
                      <p>
                        {lang === 'bn'
                          ? 'bKash / Nagad: কমিটির অনুমোদনের পর হালনাগাদ করা হবে'
                          : 'bKash / Nagad: To be published upon committee confirmation'}
                      </p>
                      <p>
                        {lang === 'bn'
                          ? 'বাংলাদেশ ও UK ব্যাংক হিসাব: মাদ্রাসার নামে পৃথক হিসাব প্রক্রিয়াধীন'
                          : 'BD & UK Bank Account: Dedicated institutional account in progress'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7 bg-white border border-[#0F5A3C]/12 rounded-xl p-7 sm:p-9 shadow-[0_14px_36px_-22px_rgba(9,56,37,0.22)]">
              {cSent && (
                <div className="mb-5 p-3.5 rounded-lg bg-[#EAF2EE] border border-[#0F5A3C]/20 flex items-center gap-2.5 text-sm text-[#093825]">
                  <CheckCircle2 className="w-4 h-4 text-[#0F5A3C] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'জাযাকাল্লাহ খাইর! আপনার বার্তাটি সংরক্ষিত হয়েছে।'
                      : 'JazakAllah Khair! Your message has been recorded.'}
                  </span>
                </div>
              )}
              <form onSubmit={handleHomeContact} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                    placeholder={lang === 'bn' ? 'আপনার নাম *' : 'Your Name *'}
                    className="w-full h-11 px-4 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/18 rounded-lg focus:outline-none focus:border-[#0F5A3C]"
                  />
                  <input
                    type="email"
                    required
                    value={cEmail}
                    onChange={(e) => setCEmail(e.target.value)}
                    placeholder={lang === 'bn' ? 'ইমেইল ঠিকানা *' : 'Email Address *'}
                    className="w-full h-11 px-4 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/18 rounded-lg focus:outline-none focus:border-[#0F5A3C]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    value={cPhone}
                    onChange={(e) => setCPhone(e.target.value)}
                    placeholder={lang === 'bn' ? 'ফোন নম্বর' : 'Phone Number'}
                    className="w-full h-11 px-4 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/18 rounded-lg focus:outline-none focus:border-[#0F5A3C]"
                  />
                  <input
                    type="text"
                    value={cSubject}
                    onChange={(e) => setCSubject(e.target.value)}
                    placeholder={lang === 'bn' ? 'বিষয়' : 'Subject'}
                    className="w-full h-11 px-4 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/18 rounded-lg focus:outline-none focus:border-[#0F5A3C]"
                  />
                </div>
                <textarea
                  rows={5}
                  required
                  value={cBody}
                  onChange={(e) => setCBody(e.target.value)}
                  placeholder={lang === 'bn' ? 'আপনার বার্তা *' : 'Your Message *'}
                  className="w-full p-4 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/18 rounded-lg focus:outline-none focus:border-[#0F5A3C]"
                />
                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-[#093825] hover:bg-[#0F5A3C] text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'বার্তা পাঠান' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#093825] rounded-lg overflow-hidden shadow-2xl border border-[#D99B1C]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#EAB335] hover:text-[#093825] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <SafeImage
              src={lightboxItem.image}
              alt={lightboxItem.title[lang]}
              className="w-full max-h-[70vh] object-contain bg-[#062116]"
            />
            <div className="px-6 py-4 text-white">
              <h3 className="font-display text-lg font-semibold text-[#EAB335] mb-1">
                {lightboxItem.title[lang]}
              </h3>
              <p className="text-sm text-white/85">{lightboxItem.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}

      {/* Admin Notice Editor Modal */}
      {noticeModalOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setNoticeModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#FBF9F5] text-[#1A2420] rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#093825] text-white px-6 py-4 flex items-center justify-between border-b border-[#D99B1C]/40">
              <h3 className="font-display text-lg font-semibold">
                {lang === 'bn' ? 'নোটিশ বোর্ড আপডেট (অ্যাডমিন)' : 'Update Notice Board (Admin)'}
              </h3>
              <button
                type="button"
                onClick={() => setNoticeModalOpen(false)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleNoticeSubmit} className="p-6 space-y-4">
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'তারিখ' : 'Date'}
                </span>
                <input
                  type="text"
                  value={nDate}
                  onChange={(e) => setNDate(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'নোটিশের শিরোনাম *' : 'Notice Title *'}
                </span>
                <input
                  type="text"
                  required
                  value={nTitle}
                  onChange={(e) => setNTitle(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'বিস্তারিত বিবরণ *' : 'Notice Details *'}
                </span>
                <textarea
                  rows={4}
                  required
                  value={nBody}
                  onChange={(e) => setNBody(e.target.value)}
                  className="w-full p-3 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'বিশেষ পয়েন্টসমূহ (ঐচ্ছিক, প্রতি লাইনে একটি)' : 'Bullet Points (optional, one per line)'}
                </span>
                <textarea
                  rows={3}
                  value={nHighlights}
                  onChange={(e) => setNHighlights(e.target.value)}
                  className="w-full p-3 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setNoticeModalOpen(false)}
                  className="px-4 py-2 text-sm text-[#52615B] hover:text-[#093825] cursor-pointer"
                >
                  {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-sm font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md cursor-pointer"
                >
                  {lang === 'bn' ? 'প্রকাশ করুন' : 'Publish Notice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
