import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FundCategory, Lang } from '../types';
import {
  DEVELOPMENT_PROJECTS,
  LILLAH_FUNDS,
  URGENT_NEEDS,
  formatBDT,
  formatNumber,
} from '../data/madrasaData';
import { GoldDivider, SafeImage } from './GeometricDecor';

interface ProjectsViewProps {
  lang: Lang;
  onToggleLang: () => void;
  projectExtra: Record<string, number>;
  onOpenContribute: (fundId?: FundCategory, projectId?: string) => void;
}

export function ProjectsView({
  lang,
  onToggleLang,
  projectExtra,
  onOpenContribute,
}: ProjectsViewProps) {
  const [filter, setFilter] = useState<'all' | 'projects' | 'funds'>('all');

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      {/* Header */}
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2">
            {lang === 'bn' ? 'সদকায়ে জারিয়াহ ও উন্নয়ন পরিকল্পনা' : 'Sadaqah Jariyah & Stewardship'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-white mb-3">
            {lang === 'bn' ? 'উন্নয়ন প্রকল্প ও লিল্লাহ তহবিল' : 'Development Initiatives & Lillah Funds'}
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === 'bn'
              ? 'প্রথম পর্যায়ে বিদ্যমান দুটি বড় কক্ষের সংস্কার, নিরাপদ আবাসন ও আধুনিক শিক্ষা উপকরণ নিশ্চিতকরণে আমাদের স্বচ্ছ কর্মপরিকল্পনা।'
              : 'Our transparent Phase-1 roadmap focused on renovating existing halls, dignified boarding, and quality learning resources.'}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Interactive Filter Tabs */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-[#EFEAE0] rounded-lg">
            {[
              { id: 'all' as const, bn: 'সব উদ্যোগ', en: 'All Initiatives' },
              { id: 'projects' as const, bn: '৫টি উন্নয়ন প্রকল্প', en: '5 Upgrade Projects' },
              { id: 'funds' as const, bn: 'নিয়মিত লিল্লাহ ও যাকাত', en: 'Lillah & Zakat Funds' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#093825] text-white shadow-sm'
                    : 'text-[#35443E] hover:text-[#093825]'
                }`}
              >
                {tab[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* 5 Development Projects */}
        {(filter === 'all' || filter === 'projects') && (
          <section>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-2">
                {lang === 'bn' ? 'প্রথম পর্যায়ের ৫টি উন্নয়ন প্রকল্প' : 'Five Phase-1 Development Projects'}
              </h2>
              <GoldDivider className="mb-3" />
              <p className="text-sm sm:text-base text-[#52615B]">
                {lang === 'bn'
                  ? 'মোট প্রাথমিক পরিকল্পনা বাজেট ৳১০,০০,০০০ — স্থানীয় বাজারদর যাচাই সাপেক্ষে ধাপে ধাপে বাস্তবায়িত হবে।'
                  : 'Preliminary Phase-1 plan totaling BDT 1,000,000 — implemented in stages following local contractor quotes.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {DEVELOPMENT_PROJECTS.map((project) => {
                const collected = project.collected + (projectExtra[project.id] || 0);
                const pct = Math.min(100, Math.round((collected / project.target) * 100));
                const remaining = Math.max(0, project.target - collected);

                return (
                  <div
                    key={project.id}
                    className="bg-white border border-[#0F5A3C]/12 rounded-lg overflow-hidden shadow-[0_8px_24px_-16px_rgba(9,56,37,0.18)] flex flex-col"
                  >
                    {project.image && (
                      <div className="h-48 bg-[#093825] overflow-hidden">
                        <SafeImage
                          src={project.image}
                          alt={project.title[lang]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6 sm:p-7 flex flex-col flex-1">
                      <h3 className="font-display text-xl font-semibold text-[#093825] mb-2">
                        {project.title[lang]}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#52615B] leading-relaxed mb-4">
                        {project.description[lang]}
                      </p>
                      <ul className="space-y-1.5 mb-6 text-sm text-[#35443E]">
                        {project.highlights[lang].map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#0F5A3C] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-4 border-t border-[#0F5A3C]/10">
                        <div className="flex items-center justify-between text-xs text-[#52615B] mb-1.5 tabular-nums">
                          <span>
                            {lang === 'bn'
                              ? `সংগৃহীত: ${formatBDT(collected, lang)}`
                              : `Raised: ${formatBDT(collected, lang)}`}
                          </span>
                          <span>
                            {lang === 'bn'
                              ? `${formatNumber(pct, lang)}% · বাকি ${formatBDT(remaining, lang)}`
                              : `${pct}% · ${formatBDT(remaining, lang)} left`}
                          </span>
                        </div>
                        <div className="h-2.5 w-full bg-[#EAF2EE] rounded-full overflow-hidden mb-5">
                          <div
                            className="h-full bg-[#0F5A3C] rounded-full transition-all duration-500"
                            style={{ width: `${Math.max(pct, 4)}%` }}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenContribute('campus-upgrade', project.id)}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
                        >
                          <span>{lang === 'bn' ? 'এই প্রকল্পে অংশ নিন' : 'Support This Initiative'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Regular Lillah Funds & Separate Zakat Account */}
        {(filter === 'all' || filter === 'funds') && (
          <section>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-2">
                {lang === 'bn' ? 'নিয়মিত লিল্লাহ ও সদকায়ে জারিয়াহ তহবিল' : 'Regular Lillah & Sadaqah Funds'}
              </h2>
              <GoldDivider className="mb-3" />
              <p className="text-sm sm:text-base text-[#52615B]">
                {lang === 'bn'
                  ? 'প্রতিমাসের শিক্ষা, খাদ্য ও আবাসন পরিচালনা স্বনির্ভর রাখতে আপনার সামর্থ্য অনুযায়ী নিয়মিত অংশীদারিত্ব নির্বাচন করুন।'
                  : 'Preliminary monthly partnership tiers pending final confirmation of institutional accounts.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {LILLAH_FUNDS.map((fund) => (
                <div
                  key={fund.id}
                  className={`rounded-lg p-6 sm:p-7 border flex flex-col ${
                    fund.isSeparateAccount
                      ? 'bg-[#093825] text-white border-[#D99B1C]/50'
                      : 'bg-white text-[#1A2420] border-[#0F5A3C]/12 shadow-[0_8px_24px_-16px_rgba(9,56,37,0.14)]'
                  }`}
                >
                  <p
                    className={`text-xs font-medium mb-2 ${
                      fund.isSeparateAccount ? 'text-[#EAB335]' : 'text-[#0F5A3C]'
                    }`}
                  >
                    {fund.frequency[lang]}
                  </p>
                  <h3
                    className={`font-display text-xl font-semibold mb-2 ${
                      fund.isSeparateAccount ? 'text-white' : 'text-[#093825]'
                    }`}
                  >
                    {fund.title[lang]}
                  </h3>
                  <p
                    className={`font-display text-2xl font-bold mb-3 tabular-nums ${
                      fund.isSeparateAccount ? 'text-[#EAB335]' : 'text-[#D99B1C]'
                    }`}
                  >
                    {fund.amountLabel[lang]}
                  </p>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      fund.isSeparateAccount ? 'text-white/85' : 'text-[#52615B]'
                    }`}
                  >
                    {fund.description[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenContribute(fund.id)}
                    className={`mt-auto w-full py-2.5 px-4 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                      fund.isSeparateAccount
                        ? 'bg-[#EAB335] text-[#093825] hover:bg-[#D99B1C]'
                        : 'bg-[#093825] text-white hover:bg-[#0F5A3C]'
                    }`}
                  >
                    {lang === 'bn' ? 'অংশগ্রহণ করুন' : 'Participate'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Urgent Classroom Equipment Table */}
        <section className="bg-white border border-[#0F5A3C]/12 rounded-lg overflow-hidden">
          <div className="px-6 py-5 bg-[#EAF2EE] border-b border-[#0F5A3C]/12">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#093825]">
              {lang === 'bn' ? 'তাৎক্ষণিক প্রয়োজনীয় শ্রেণিকক্ষ সামগ্রী' : 'Immediate Classroom Essentials'}
            </h2>
            <p className="text-sm text-[#52615B] mt-1">
              {lang === 'bn'
                ? 'প্রস্তাবনা অনুযায়ী শ্রেণিকক্ষের জরুরি উপকরণের তালিকা।'
                : 'Priority furnishings listed in the initial assessment report.'}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#0F5A3C]/10 text-[#093825] bg-[#FBF9F5]">
                  <th className="py-3 px-6 font-semibold w-16">#</th>
                  <th className="py-3 px-6 font-semibold">
                    {lang === 'bn' ? 'বিবরণ' : 'Item'}
                  </th>
                  <th className="py-3 px-6 font-semibold text-right">
                    {lang === 'bn' ? 'পরিমাণ' : 'Quantity'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0F5A3C]/8">
                {URGENT_NEEDS.map((need, i) => (
                  <tr key={i} className="hover:bg-[#FBF9F5]/80">
                    <td className="py-3.5 px-6 text-[#52615B] tabular-nums">
                      {formatNumber(i + 1, lang)}
                    </td>
                    <td className="py-3.5 px-6 text-[#1A2420] font-medium">
                      {need[lang]}
                    </td>
                    <td className="py-3.5 px-6 text-right text-[#52615B] tabular-nums">
                      {need.qty[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
