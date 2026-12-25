import { Check, ArrowRight, Users, BookOpen, ShieldCheck } from 'lucide-react';
import { Lang, PageId } from '../types';
import { ABOUT_CONTENT, ASSETS, INSTITUTION, TEACHERS_STUDENTS_DATA } from '../data/madrasaData';
import { GoldDivider } from './GeometricDecor';

interface AboutViewProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigate: (page: PageId) => void;
  onOpenContribute: (fundId?: string) => void;
}

export function AboutView({
  lang,
  onToggleLang,
  onNavigate,
  onOpenContribute,
}: AboutViewProps) {
  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      {/* Page Header Band */}
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-4xl mx-auto text-center">
          <img
            src={ASSETS.logo}
            alt={INSTITUTION.name[lang]}
            referrerPolicy="no-referrer"
            className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-5 rounded-full object-contain ring-2 ring-[#EAB335]/60 bg-[#093825]"
          />
          <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2 tabular-nums">
            {INSTITUTION.founded[lang]}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold leading-tight text-white mb-3">
            {INSTITUTION.name[lang]}
          </h1>
          <p className="text-white/80 text-base sm:text-lg">
            {lang === 'bn'
              ? 'একটি দ্বীনি ও কল্যাণমূলক শিক্ষা প্রতিষ্ঠান · শেখের গাঁও, মৌলভীবাজার'
              : 'A Center of Quranic Learning & Community Welfare · Shekher Gaon, Moulvibazar'}
          </p>
        </div>
      </section>

      {/* Editorial Narrative Body (matching screenshots 8 & 9 in modern layout) */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        {/* ১. ভূমিকা ও প্রকল্পের লক্ষ্য */}
        <section>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] pb-3 border-b-[3px] border-[#093825] mb-6">
            {ABOUT_CONTENT.introGoal.heading[lang]}
          </h2>
          <p className="text-[16px] sm:text-[17px] text-[#35443E] leading-[1.85] mb-6">
            {ABOUT_CONTENT.introGoal.lead[lang]}
          </p>
          <div className="bg-[#EAF2EE] border-l-4 border-[#093825] px-5 sm:px-7 py-5 mb-6 rounded-r-md">
            <p className="text-[15px] sm:text-[16.5px] text-[#1A2420] leading-[1.85]">
              <strong className="font-semibold text-[#093825]">
                {ABOUT_CONTENT.introGoal.coreGoalLabel[lang]}
              </strong>{' '}
              {ABOUT_CONTENT.introGoal.coreGoalText[lang]}
            </p>
          </div>
          <p className="text-[16px] sm:text-[17px] text-[#35443E] leading-[1.85]">
            {ABOUT_CONTENT.introGoal.closing[lang]}
          </p>
        </section>

        {/* পরিচিতি ও ইতিহাস */}
        <section>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-3">
            {lang === 'bn'
              ? 'মাদ্রাসার পরিচিতি ও প্রতিষ্ঠার ইতিহাস'
              : 'Introduction & Founding History'}
          </h2>
          <div className="w-12 h-0.5 bg-[#D99B1C] mb-6" aria-hidden="true" />
          <div className="space-y-5 text-[16px] sm:text-[17px] text-[#35443E] leading-[1.85] max-w-3xl">
            {ABOUT_CONTENT.history[lang].map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Quiet key facts hairline strip */}
          <dl className="mt-10 pt-8 border-t border-[#0F5A3C]/15 grid grid-cols-1 sm:grid-cols-3 gap-6 tabular-nums">
            <div>
              <dt className="text-xs font-medium text-[#52615B] mb-1">
                {lang === 'bn' ? 'প্রতিষ্ঠার সাল' : 'Established'}
              </dt>
              <dd className="font-display text-2xl font-semibold text-[#093825]">
                {INSTITUTION.stats.foundedYear[lang]}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#52615B] mb-1">
                {lang === 'bn' ? 'বর্তমান শিক্ষার্থী' : 'Current Students'}
              </dt>
              <dd className="font-display text-2xl font-semibold text-[#093825]">
                {INSTITUTION.stats.students[lang]}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#52615B] mb-1">
                {lang === 'bn' ? 'নিবেদিতপ্রাণ শিক্ষক' : 'Dedicated Teachers'}
              </dt>
              <dd className="font-display text-2xl font-semibold text-[#093825]">
                {INSTITUTION.stats.teachers[lang]}
              </dd>
            </div>
          </dl>
        </section>

        {/* ভিশন */}
        <section className="bg-white border border-[#0F5A3C]/12 rounded-lg p-8 sm:p-10 shadow-[0_8px_24px_-16px_rgba(9,56,37,0.16)]">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-3">
            {lang === 'bn' ? 'ভিশন (Vision)' : 'Vision'}
          </h2>
          <div className="w-12 h-0.5 bg-[#D99B1C] mb-5" aria-hidden="true" />
          <p className="text-[16px] sm:text-lg text-[#35443E] leading-[1.85] max-w-3xl">
            {ABOUT_CONTENT.vision[lang]}
          </p>
        </section>

        {/* মিশন */}
        <section>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-3">
            {lang === 'bn' ? 'মিশন (Mission)' : 'Mission'}
          </h2>
          <div className="w-12 h-0.5 bg-[#D99B1C] mb-6" aria-hidden="true" />
          <ol className="space-y-4">
            {ABOUT_CONTENT.mission[lang].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 pb-4 border-b border-[#0F5A3C]/10 last:border-b-0"
              >
                <span className="font-display text-lg font-semibold text-[#D99B1C] w-7 shrink-0 tabular-nums">
                  {lang === 'bn'
                    ? String(idx + 1)
                        .padStart(2, '0')
                        .replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)])
                    : String(idx + 1).padStart(2, '0')}
                  .
                </span>
                <span className="text-[15px] sm:text-[16px] text-[#35443E] leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* আমাদের মাদ্রাসার বৈশিষ্ট্য সমূহ */}
        <section>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-3">
            {lang === 'bn' ? 'আমাদের মাদ্রাসার বৈশিষ্ট্য সমূহ' : 'Distinctive Features'}
          </h2>
          <div className="w-12 h-0.5 bg-[#D99B1C] mb-6" aria-hidden="true" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_CONTENT.features[lang].map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 bg-white border border-[#0F5A3C]/10 rounded-lg p-5"
              >
                <span className="w-6 h-6 rounded-full bg-[#EAF2EE] text-[#0F5A3C] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <span className="text-[15px] text-[#35443E] leading-relaxed">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* শিক্ষক ও শিক্ষার্থী পরিচিতি */}
        <section>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-3">
            {lang === 'bn' ? 'শিক্ষক ও শিক্ষার্থী' : 'Teachers & Students'}
          </h2>
          <div className="w-12 h-0.5 bg-[#D99B1C] mb-6" aria-hidden="true" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white border border-[#0F5A3C]/12 rounded-lg p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-4">
                <Users className="w-5 h-5 text-[#0F5A3C]" />
                <h3 className="font-display text-xl font-semibold text-[#093825]">
                  {lang === 'bn' ? 'শিক্ষকমণ্ডলী (২ জন)' : 'Faculty (2 Teachers)'}
                </h3>
              </div>
              <div className="space-y-4">
                {TEACHERS_STUDENTS_DATA.teachers.map((t, idx) => (
                  <div key={idx} className="pb-4 border-b border-[#0F5A3C]/10 last:border-b-0 last:pb-0">
                    <p className="font-semibold text-[#093825] text-[15px] mb-1">
                      {t.role[lang]}
                    </p>
                    <p className="text-sm text-[#52615B] leading-relaxed">
                      {t.responsibility[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#0F5A3C]/12 rounded-lg p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-4">
                <BookOpen className="w-5 h-5 text-[#0F5A3C]" />
                <h3 className="font-display text-xl font-semibold text-[#093825]">
                  {lang === 'bn' ? 'শিক্ষার্থী শাখা (২১ জন)' : 'Students (21 Enrolled)'}
                </h3>
              </div>
              <div className="space-y-4">
                {TEACHERS_STUDENTS_DATA.studentGroups.map((g, idx) => (
                  <div key={idx} className="pb-4 border-b border-[#0F5A3C]/10 last:border-b-0 last:pb-0">
                    <p className="font-semibold text-[#093825] text-[15px] mb-1">
                      {g.count[lang]}
                    </p>
                    <p className="text-sm text-[#52615B] leading-relaxed">
                      {g.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#EAF2EE] border border-[#0F5A3C]/15 rounded-lg p-4 sm:p-5 flex items-start gap-3 text-sm text-[#35443E]">
            <ShieldCheck className="w-5 h-5 text-[#0F5A3C] shrink-0 mt-0.5" />
            <span>{TEACHERS_STUDENTS_DATA.privacyNote[lang]}</span>
          </div>
        </section>

        {/* Pull Quote & Actions */}
        <section className="pt-10 border-t border-[#0F5A3C]/15 text-center">
          <GoldDivider className="mb-6" />
          <blockquote className="font-display text-2xl sm:text-3xl text-[#093825] max-w-2xl mx-auto leading-snug mb-3">
            “{INSTITUTION.tagline[lang]}”
          </blockquote>
          <p className="text-sm text-[#52615B] mb-8">
            {lang === 'bn'
              ? 'Supporting Students Through Quran, Education and Care'
              : 'একটি শিশুর হিফজ শিক্ষা, একটি সুন্দর ভবিষ্যতের পথে।'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenContribute('lillah-sponsor')}
              className="px-7 py-3 text-sm sm:text-base font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'লিল্লাহ উদ্যোগে অংশ নিন' : 'Join Lillah Initiative'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('transparency')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium text-[#093825] border border-[#093825]/30 hover:border-[#093825] rounded-md transition-colors cursor-pointer"
            >
              <span>{lang === 'bn' ? 'স্বচ্ছতা ও হিসাব' : 'Transparency & Reports'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </article>
    </div>
  );
}
