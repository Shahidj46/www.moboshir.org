import { ArrowRight, BookOpen, Check, HeartHandshake, Home, ShieldCheck, Utensils } from 'lucide-react';
import { Lang, PageId } from '../types';
import { DEMO_STUDENT_PROFILES, formatBDT, formatNumber } from '../data/madrasaData';
import { GoldDivider } from './GeometricDecor';

interface SponsorStudentViewProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onOpenContribute: (fundId?: string) => void;
}

const SPONSOR_TIERS = [
  {
    id: 'education-materials',
    icon: BookOpen,
    amount: 500,
    period: { bn: '/মাস', en: '/month' },
    title: { bn: 'শিক্ষা উপকরণ সহায়তা', en: 'Learning Materials' },
    desc: {
      bn: 'কোরআন শরীফ, কায়দা, খাতা, কলম ও মৌলিক পাঠ্যপুস্তকের জন্য নিয়মিত অংশগ্রহণ।',
      en: 'Supports Mushafs, Qaida booklets, notebooks, pens, and essential study tools.',
    },
    perks: {
      bn: ['শিক্ষা উপকরণ ক্রয়ে ব্যয়', 'লিখিত রসিদ প্রদান'],
      en: ['Dedicated to study supplies', 'Numbered receipt issued'],
    },
  },
  {
    id: 'monthly-meal',
    icon: Utensils,
    amount: 1500,
    period: { bn: '/মাস', en: '/month' },
    title: { bn: 'মাসিক খাদ্য সহায়তা', en: 'Monthly Meal Care' },
    desc: {
      bn: 'একজন শিক্ষার্থীর প্রতিদিন পুষ্টিকর ও স্বাস্থ্যসম্মত খাবারের আংশিক বা পূর্ণ ব্যয়ে অংশ নিন।',
      en: 'Contributes toward nutritious, hygienic daily meals for a residential student.',
    },
    perks: {
      bn: ['সকাল-দুপুর-রাতের খাবার', 'মাসিক ব্যয়ের স্বচ্ছ হিসাব'],
      en: ['Covers daily nutritious meals', 'Transparent monthly tracking'],
    },
  },
  {
    id: 'lillah-sponsor',
    icon: HeartHandshake,
    amount: 3000,
    period: { bn: '/মাস', en: '/month' },
    title: { bn: 'পূর্ণাঙ্গ শিক্ষার্থী স্পনসর', en: 'Full Student Sponsor' },
    desc: {
      bn: 'একজন এতিম শিক্ষার্থীর থাকা, খাবার, কোরআন হিফজ শিক্ষা ও প্রাথমিক চিকিৎসার পূর্ণ দায়িত্ব।',
      en: 'Covers full boarding, meals, Hifz instruction, and basic healthcare for one child.',
    },
    perks: {
      bn: ['আবাসন, খাবার ও হিফজ শিক্ষা', 'পৃথক লিল্লাহ রসিদ ও আপডেট', 'যেকোনো সময় পরিবর্তনযোগ্য'],
      en: ['Boarding, meals & Hifz classes', 'Numbered receipt & updates', 'Flexible ongoing commitment'],
    },
    featured: true,
  },
];

export function SponsorStudentView({
  lang,
  onNavigate,
  onOpenContribute,
}: SponsorStudentViewProps) {
  const residentialDemoStudents = DEMO_STUDENT_PROFILES.filter((s) => s.isResidential).slice(0, 6);

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      {/* Header Band */}
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2">
            {lang === 'bn' ? 'সদকায়ে জারিয়াহ উদ্যোগ' : 'Sadaqah Jariyah Program'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-white mb-3">
            {lang === 'bn' ? 'একজন শিক্ষার্থীর দায়িত্ব নিন' : 'Sponsor a Student'}
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {lang === 'bn'
              ? 'দেশ-বিদেশ থেকে নিয়মিত অল্প অল্প অনুদানের মাধ্যমে একজন এতিম শিক্ষার্থীর নিরাপদ আবাসন, পুষ্টিকর খাবার ও কোরআন হিফজ শিক্ষায় অংশ নিন।'
              : 'Join with a steady monthly contribution from anywhere in the world to sustain an orphan student’s safe residence, meals, and Hifz education.'}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* Sponsorship Tiers */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-2">
              {lang === 'bn' ? 'সহযোগিতার স্তরসমূহ' : 'Sponsorship Options'}
            </h2>
            <GoldDivider />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {SPONSOR_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.id}
                  className={`rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
                    tier.featured
                      ? 'bg-[#093825] text-white border-2 border-[#EAB335] shadow-[0_18px_40px_-18px_rgba(9,56,37,0.45)]'
                      : 'bg-white text-[#1A2420] border border-[#0F5A3C]/12 shadow-[0_10px_28px_-18px_rgba(9,56,37,0.2)]'
                  }`}
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-5 ${
                        tier.featured
                          ? 'bg-[#EAB335] text-[#093825]'
                          : 'bg-[#EAF2EE] text-[#0F5A3C]'
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.9} />
                    </div>
                    <h3
                      className={`font-display text-xl sm:text-2xl font-semibold mb-2 ${
                        tier.featured ? 'text-[#EAB335]' : 'text-[#093825]'
                      }`}
                    >
                      {tier.title[lang]}
                    </h3>
                    <p
                      className={`font-display text-3xl font-bold mb-3 tabular-nums ${
                        tier.featured ? 'text-white' : 'text-[#093825]'
                      }`}
                    >
                      {formatBDT(tier.amount, lang)}
                      <span
                        className={`text-sm font-normal ml-1 ${
                          tier.featured ? 'text-white/75' : 'text-[#52615B]'
                        }`}
                      >
                        {tier.period[lang]}
                      </span>
                    </p>
                    <p
                      className={`text-sm leading-relaxed mb-5 ${
                        tier.featured ? 'text-white/85' : 'text-[#52615B]'
                      }`}
                    >
                      {tier.desc[lang]}
                    </p>
                    <ul className="space-y-2.5 mb-7">
                      {tier.perks[lang].map((perk, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              tier.featured ? 'text-[#EAB335]' : 'text-[#0F5A3C]'
                            }`}
                          />
                          <span className={tier.featured ? 'text-white/90' : 'text-[#35443E]'}>
                            {perk}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenContribute(tier.id)}
                    className={`w-full py-3 px-5 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                      tier.featured
                        ? 'bg-[#EAB335] hover:bg-[#D99B1C] text-[#093825]'
                        : 'bg-[#093825] hover:bg-[#0F5A3C] text-white'
                    }`}
                  >
                    {lang === 'bn' ? 'এখনই স্পনসর করুন' : 'Sponsor Now'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Privacy-Protected Demo Student Cards */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-1">
                {lang === 'bn' ? 'আবাসিক শিক্ষার্থীবৃন্দ (ডেমো তালিকা)' : 'Residential Students (Demo)'}
              </h2>
              <p className="text-sm text-[#52615B]">
                {lang === 'bn'
                  ? 'মাদ্রাসার ২১ জন শিক্ষার্থীর মধ্য থেকে লিল্লাহ বোর্ডিংয়ে থাকা কয়েকটি নমুনা প্রোফাইল।'
                  : 'Sample residential profiles from our 21 enrolled students.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('profiles')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#093825] hover:text-[#A6720C] transition-colors cursor-pointer shrink-0"
            >
              <span>{lang === 'bn' ? 'সকল ২১ জন শিক্ষার্থী দেখুন' : 'View All 21 Profiles'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {residentialDemoStudents.map((student) => (
              <div
                key={student.id}
                className="bg-white border border-[#0F5A3C]/12 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-18px_rgba(9,56,37,0.18)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-full bg-[#EAF2EE] text-[#093825] font-display font-bold text-lg flex items-center justify-center shrink-0">
                        {student.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#52615B] tabular-nums">
                          {student.rollNo}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#093825] truncate">
                          {student.name[lang]}
                        </h3>
                      </div>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#FBF4E4] text-[#A6720C] flex items-center justify-center shrink-0">
                      <Home className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="text-xs text-[#0F5A3C] font-medium mb-2">
                    {student.divisionLabel[lang]} · {student.progressLabel[lang]}
                  </p>
                  <div className="h-2 w-full bg-[#F1ECE2] rounded-full overflow-hidden mb-1">
                    <div
                      className="h-full bg-[#0F5A3C] rounded-full"
                      style={{ width: `${student.progressPct}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#52615B] tabular-nums">
                    {lang === 'bn'
                      ? `বয়স: ${formatNumber(student.age, lang)} বছর · উপস্থিতি: ${formatNumber(student.attendancePct, lang)}%`
                      : `Age: ${student.age} yrs · Attendance: ${student.attendancePct}%`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenContribute('lillah-sponsor')}
                  className="w-full py-2.5 text-xs sm:text-sm font-semibold text-[#093825] bg-[#EAF2EE] hover:bg-[#EAB335] rounded-md transition-colors cursor-pointer"
                >
                  {lang === 'bn' ? 'দায়িত্ব নিতে অংশ নিন' : 'Support This Division'}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#EAF2EE] border border-[#0F5A3C]/15 rounded-lg p-4 sm:p-5 flex items-start gap-3 text-sm text-[#35443E]">
            <ShieldCheck className="w-5 h-5 text-[#0F5A3C] shrink-0 mt-0.5" />
            <span>
              {lang === 'bn'
                ? 'শিশুদের আত্মমর্যাদা ও গোপনীয়তা রক্ষার্থে এখানে কেবল ডেমো নাম ও তথ্য ব্যবহার করা হয়েছে। অভিভাবকের লিখিত সম্মতি ছাড়া কোনো শিক্ষার্থীর প্রকৃত পরিচয় প্রকাশ করা হয় না।'
                : 'To protect student dignity and privacy, all displayed student names are demo placeholders. No child’s real details are published without written guardian consent.'}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
