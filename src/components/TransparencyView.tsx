import { useState, useEffect } from 'react';
import { Check, CheckCircle2, ShieldCheck, Clock, Megaphone } from 'lucide-react';
import {
  ContributionRecord,
  Lang,
  MonthlyExpenseInputs,
  NoticeRecord,
} from '../types';
import {
  GOVERNANCE_COMMITMENTS,
  LILLAH_FUNDS,
  MONTHLY_MODEL,
  PHASE_ONE_BUDGET,
  ROADMAP_90_DAYS,
  formatBDT,
  formatNumber,
} from '../data/madrasaData';
import { GoldDivider } from './GeometricDecor';

interface TransparencyViewProps {
  lang: Lang;
  onToggleLang: () => void;
  expenses: MonthlyExpenseInputs;
  onUpdateExpenses: (next: MonthlyExpenseInputs) => void;
  contributions: ContributionRecord[];
  onVerifyContribution: (id: string) => void;
  activeNotice: NoticeRecord;
  onSaveNotice: (notice: NoticeRecord) => void;
}

const EXPENSE_FIELDS: { key: keyof MonthlyExpenseInputs; bn: string; en: string }[] = [
  { key: 'meals', bn: 'খাবার (২১ জন শিক্ষার্থী)', en: 'Meals (21 students)' },
  { key: 'salaries', bn: 'শিক্ষক ও কর্মচারীর বেতন (২ জন শিক্ষক)', en: 'Teacher salaries (2 teachers)' },
  { key: 'utilities', bn: 'বিদ্যুৎ, পানি ও গ্যাস', en: 'Electricity, water & gas' },
  { key: 'health', bn: 'চিকিৎসা ও স্বাস্থ্যব্যবস্থা', en: 'Healthcare & first aid' },
  { key: 'supplies', bn: 'শিক্ষা উপকরণ', en: 'Books & learning tools' },
  { key: 'maintenance', bn: 'রক্ষণাবেক্ষণ ও জরুরি খরচ', en: 'Maintenance & contingencies' },
];

export function TransparencyView({
  lang,
  expenses,
  onUpdateExpenses,
  contributions,
  onVerifyContribution,
  activeNotice,
  onSaveNotice,
}: TransparencyViewProps) {
  const [nDate, setNDate] = useState(activeNotice.date);
  const [nTitle, setNTitle] = useState(activeNotice.title);
  const [nBody, setNBody] = useState(activeNotice.body);
  const [nHighlights, setNHighlights] = useState(activeNotice.highlights.join('\n'));
  const [noticeSaved, setNoticeSaved] = useState(false);

  useEffect(() => {
    setNDate(activeNotice.date);
    setNTitle(activeNotice.title);
    setNBody(activeNotice.body);
    setNHighlights(activeNotice.highlights.join('\n'));
  }, [activeNotice]);

  const handlePublishNotice = (e: React.FormEvent) => {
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
    setNoticeSaved(true);
    window.setTimeout(() => setNoticeSaved(false), 4000);
  };
  const phaseOneTotal = PHASE_ONE_BUDGET.reduce((sum, r) => sum + r.amount, 0);
  const monthlyModelTotal = MONTHLY_MODEL.reduce((sum, r) => sum + r.total, 0);
  const monthlyModelCount = MONTHLY_MODEL.reduce((sum, r) => sum + r.count, 0);
  const estimatedExpenseTotal =
    expenses.meals +
    expenses.salaries +
    expenses.utilities +
    expenses.health +
    expenses.supplies +
    expenses.maintenance;

  const getFundLabel = (id: string) => {
    const found = LILLAH_FUNDS.find((f) => f.id === id);
    return found ? found.title[lang] : id;
  };

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2">
            {lang === 'bn' ? 'স্বচ্ছতা ও জবাবদিহিতা' : 'Governance & Accountability'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-white mb-3">
            {lang === 'bn' ? 'আর্থিক পরিকল্পনা ও ৯০ দিনের রোডম্যাপ' : 'Financial Plan & 90-Day Roadmap'}
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === 'bn'
              ? 'শুভানুধ্যায়ীদের আস্থা আমাদের সবচেয়ে বড় সম্পদ — প্রতিটি লিল্লাহ ও যাকাত হিসাব আলাদা ও যাচাইযোগ্য রাখার অঙ্গীকার।'
              : 'Trust is our foundation — keeping every Lillah and Zakat commitment documented, separated, and verifiable.'}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Governance Commitments */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-2">
              {lang === 'bn' ? 'পরিচালনা ও স্বচ্ছতার নীতিমালা' : 'Accountability Commitments'}
            </h2>
            <GoldDivider />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GOVERNANCE_COMMITMENTS[lang].map((point, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#0F5A3C]/12 rounded-lg p-5 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-full bg-[#EAF2EE] text-[#0F5A3C] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <span className="text-sm text-[#35443E] leading-relaxed">{point}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Phase-1 Budget & Monthly Model */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Phase-1 Budget */}
          <div className="bg-white border border-[#0F5A3C]/12 rounded-lg overflow-hidden">
            <div className="px-6 py-5 bg-[#093825] text-white">
              <h2 className="font-display text-xl font-semibold">
                {lang === 'bn' ? 'প্রথম পর্যায়ের প্রাথমিক বাজেট' : 'Phase-1 Preliminary Budget'}
              </h2>
              <p className="text-xs text-[#EAB335] mt-1 tabular-nums">
                {lang === 'bn'
                  ? `মোট লক্ষ্য: ${formatBDT(phaseOneTotal, lang)}`
                  : `Planned Total: ${formatBDT(phaseOneTotal, lang)}`}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-[#0F5A3C]/8">
                  {PHASE_ONE_BUDGET.map((row, i) => (
                    <tr key={i} className="hover:bg-[#FBF9F5]">
                      <td className="py-3 px-5 sm:px-6 text-[#1A2420]">{row.item[lang]}</td>
                      <td className="py-3 px-5 sm:px-6 text-right font-medium text-[#093825] tabular-nums whitespace-nowrap">
                        {formatBDT(row.amount, lang)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#EAF2EE] font-semibold text-[#093825]">
                    <td className="py-3.5 px-5 sm:px-6">{lang === 'bn' ? 'মোট' : 'Total'}</td>
                    <td className="py-3.5 px-5 sm:px-6 text-right tabular-nums whitespace-nowrap">
                      {formatBDT(phaseOneTotal, lang)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="px-6 py-3 text-xs text-[#52615B] bg-[#FBF9F5] border-t border-[#0F5A3C]/8">
              {lang === 'bn'
                ? 'এটি প্রাথমিক পরিকল্পনামূলক বাজেট; কাজ শুরুর আগে স্থানীয় বাজারদর যাচাই করে চূড়ান্ত করা হবে।'
                : 'Preliminary planning estimate; final amounts will be confirmed via local contractor quotes.'}
            </p>
          </div>

          {/* Monthly Sustainability Model */}
          <div className="bg-white border border-[#0F5A3C]/12 rounded-lg overflow-hidden">
            <div className="px-6 py-5 bg-[#093825] text-white">
              <h2 className="font-display text-xl font-semibold">
                {lang === 'bn' ? 'নিয়মিত মাসিক আয়ের উদাহরণ' : 'Illustrative Monthly Sustainability'}
              </h2>
              <p className="text-xs text-[#EAB335] mt-1 tabular-nums">
                {lang === 'bn'
                  ? `${formatNumber(monthlyModelCount, lang)} জন নিয়মিত অংশীদার · ${formatBDT(monthlyModelTotal, lang)}/মাস`
                  : `${monthlyModelCount} regular supporters · ${formatBDT(monthlyModelTotal, lang)}/mo`}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#FBF9F5] border-b border-[#0F5A3C]/10 text-[#52615B] text-xs">
                    <th className="py-2.5 px-5 text-left font-medium">
                      {lang === 'bn' ? 'অংশীদারের ধরন' : 'Group'}
                    </th>
                    <th className="py-2.5 px-3 text-right font-medium">
                      {lang === 'bn' ? 'সংখ্যা' : 'Qty'}
                    </th>
                    <th className="py-2.5 px-5 text-right font-medium">
                      {lang === 'bn' ? 'মোট' : 'Total'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0F5A3C]/8">
                  {MONTHLY_MODEL.map((row, i) => (
                    <tr key={i} className="hover:bg-[#FBF9F5]">
                      <td className="py-3 px-5 text-[#1A2420]">{row.group[lang]}</td>
                      <td className="py-3 px-3 text-right text-[#52615B] tabular-nums">
                        {formatNumber(row.count, lang)}
                      </td>
                      <td className="py-3 px-5 text-right font-medium text-[#093825] tabular-nums">
                        {formatBDT(row.total, lang)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#EAF2EE] font-semibold text-[#093825]">
                    <td className="py-3.5 px-5">{lang === 'bn' ? 'মোট' : 'Total'}</td>
                    <td className="py-3.5 px-3 text-right tabular-nums">
                      {formatNumber(monthlyModelCount, lang)}
                    </td>
                    <td className="py-3.5 px-5 text-right tabular-nums">
                      {formatBDT(monthlyModelTotal, lang)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="px-6 py-3 text-xs text-[#52615B] bg-[#FBF9F5] border-t border-[#0F5A3C]/8">
              {lang === 'bn'
                ? 'এটি একটি লক্ষ্যভিত্তিক উদাহরণ, নিশ্চিত আয় নয়।'
                : 'Illustrative target model only, not guaranteed income.'}
            </p>
          </div>
        </section>

        {/* Interactive Monthly Expense Worksheet (from Proposal Page 8) */}
        <section className="bg-white border border-[#0F5A3C]/12 rounded-lg p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#093825]">
                {lang === 'bn' ? 'মাসিক খরচের হিসাব ছক (কমিটির জন্য)' : 'Monthly Expense Worksheet (Editable)'}
              </h2>
              <p className="text-sm text-[#52615B] mt-1">
                {lang === 'bn'
                  ? 'প্রস্তাবনার ফাঁকা ছকটি এখানে পূরণ করে ২১ জন শিক্ষার্থী ও ২ জন শিক্ষকের প্রকৃত মাসিক ব্যয় হিসাব করুন।'
                  : 'Use this saved worksheet to fill in actual monthly operating costs for 21 students and 2 teachers.'}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-[#52615B]">
                {lang === 'bn' ? 'মোট হিসাবকৃত মাসিক খরচ' : 'Estimated Monthly Total'}
              </p>
              <p className="font-display text-2xl font-bold text-[#093825] tabular-nums">
                {formatBDT(estimatedExpenseTotal, lang)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXPENSE_FIELDS.map((field) => (
              <label key={field.key} className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1.5">
                  {field[lang]}
                </span>
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={expenses[field.key] || ''}
                  onChange={(e) =>
                    onUpdateExpenses({
                      ...expenses,
                      [field.key]: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  placeholder={lang === 'bn' ? 'পরিমাণ (৳)' : 'Amount (BDT)'}
                  className="w-full h-11 px-3.5 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C] tabular-nums"
                />
              </label>
            ))}
          </div>
          {estimatedExpenseTotal > 0 && (
            <p className="mt-5 text-sm text-[#0F5A3C] tabular-nums">
              {lang === 'bn'
                ? `৳৩,০০০/মাস হারে প্রয়োজনীয় শিক্ষার্থী-অংশীদার: প্রায় ${formatNumber(Math.ceil(estimatedExpenseTotal / 3000), lang)} জন।`
                : `At BDT 3,000/month per sponsor, approx. ${Math.ceil(estimatedExpenseTotal / 3000)} regular supporters cover monthly costs.`}
            </p>
          )}
        </section>

        {/* 90-Day Action Plan */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-2">
              {lang === 'bn' ? 'প্রথম ৯০ দিনের কর্মপরিকল্পনা' : 'First 90-Day Action Plan'}
            </h2>
            <GoldDivider />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {ROADMAP_90_DAYS.map((step, i) => (
              <div
                key={i}
                className="bg-white border border-[#0F5A3C]/12 rounded-lg p-5 flex flex-col"
              >
                <p className="text-xs font-semibold text-[#D99B1C] mb-1 tabular-nums">
                  {step.days[lang]}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#093825] mb-3">
                  {step.phase[lang]}
                </h3>
                <ul className="space-y-2 text-xs text-[#52615B] leading-relaxed">
                  {step.points[lang].map((pt, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-[#0F5A3C] mt-0.5">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Committee Verification Ledger (Browser-Local Submissions) */}
        <section className="bg-white border border-[#0F5A3C]/12 rounded-lg overflow-hidden">
          <div className="px-6 py-5 bg-[#EAF2EE] border-b border-[#0F5A3C]/12 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#093825]">
                {lang === 'bn' ? 'সাম্প্রতিক অংশগ্রহণ রেকর্ড (ডেমো যাচাই)' : 'Recent Local Submissions (Demo Ledger)'}
              </h2>
              <p className="text-xs text-[#52615B] mt-0.5">
                {lang === 'bn'
                  ? 'এই ব্রাউজারে জমা দেওয়া লিল্লাহ রেকর্ডগুলো এখানে দেখা যায় ও যাচাই (Pending → Verified) করা যায়।'
                  : 'Contributions submitted in this browser appear here with an interactive committee verification step.'}
              </p>
            </div>
            <ShieldCheck className="w-6 h-6 text-[#0F5A3C] shrink-0" />
          </div>

          {contributions.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#52615B]">
              {lang === 'bn'
                ? 'এখনও কোনো নতুন অংশগ্রহণ রেকর্ড জমা হয়নি। “সহযোগিতা করুন” বাটনে ক্লিক করে একটি নমুনা রেকর্ড যোগ করে দেখতে পারেন।'
                : 'No local submissions yet. Use “Participate” to submit a sample Lillah record and test verification.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-[#FBF9F5] border-b border-[#0F5A3C]/10 text-xs text-[#52615B]">
                    <th className="py-3 px-5 font-medium">{lang === 'bn' ? 'রসিদ নং' : 'Receipt'}</th>
                    <th className="py-3 px-5 font-medium">{lang === 'bn' ? 'তহবিল' : 'Fund'}</th>
                    <th className="py-3 px-5 font-medium">{lang === 'bn' ? 'অংশগ্রহণকারী' : 'Contributor'}</th>
                    <th className="py-3 px-5 font-medium text-right">{lang === 'bn' ? 'পরিমাণ' : 'Amount'}</th>
                    <th className="py-3 px-5 font-medium">{lang === 'bn' ? 'অবস্থা' : 'Status'}</th>
                    <th className="py-3 px-5 font-medium text-right">{lang === 'bn' ? 'পদক্ষেপ' : 'Action'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0F5A3C]/8">
                  {contributions.map((rec) => (
                    <tr key={rec.id} className="hover:bg-[#FBF9F5]">
                      <td className="py-3.5 px-5 font-mono text-xs text-[#093825] tabular-nums">
                        {rec.receiptNo}
                      </td>
                      <td className="py-3.5 px-5 text-[#1A2420]">{getFundLabel(rec.fundId)}</td>
                      <td className="py-3.5 px-5 text-[#52615B]">
                        {rec.isAnonymous
                          ? lang === 'bn'
                            ? 'নাম প্রকাশে অনিচ্ছুক'
                            : 'Anonymous'
                          : rec.contributorName}
                      </td>
                      <td className="py-3.5 px-5 text-right font-medium text-[#093825] tabular-nums">
                        {rec.currency === 'BDT'
                          ? formatBDT(rec.amount, lang)
                          : `${rec.currency} ${rec.amount.toLocaleString()}`}
                      </td>
                      <td className="py-3.5 px-5">
                        {rec.status === 'VERIFIED' ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5A3C]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {lang === 'bn' ? 'যাচাইকৃত' : 'Verified'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A6720C]">
                            <Clock className="w-3.5 h-3.5" />
                            {lang === 'bn' ? 'যাচাই অপেক্ষমাণ' : 'Pending'}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        {rec.status === 'PENDING' ? (
                          <button
                            type="button"
                            onClick={() => onVerifyContribution(rec.id)}
                            className="px-3 py-1 text-xs font-semibold text-white bg-[#093825] hover:bg-[#0F5A3C] rounded cursor-pointer"
                          >
                            {lang === 'bn' ? 'যাচাই করুন' : 'Verify'}
                          </button>
                        ) : (
                          <span className="text-xs text-[#52615B]">
                            {lang === 'bn' ? 'সম্পন্ন' : 'Done'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Admin Notice Board Manager */}
        <section className="bg-white border border-[#0F5A3C]/12 rounded-lg p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-2">
            <Megaphone className="w-5 h-5 text-[#0F5A3C]" />
            <h2 className="font-display text-xl font-semibold text-[#093825]">
              {lang === 'bn' ? 'নোটিশ বোর্ড পরিচালনা (অ্যাডমিন)' : 'Manage Notice Board (Admin)'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#52615B] mb-5">
            {lang === 'bn'
              ? 'এখান থেকে নোটিশ হালনাগাদ ও প্রকাশ করলে হোমপেজের নোটিশ বোর্ড বক্সে ঠিক সেই নোটিশটিই দেখা যাবে।'
              : 'Whatever you publish here is immediately displayed inside the single Notice Board box on the Home page.'}
          </p>

          {noticeSaved && (
            <div className="mb-4 p-3 rounded-md bg-[#EAF2EE] border border-[#0F5A3C]/20 flex items-center gap-2 text-sm text-[#093825]">
              <CheckCircle2 className="w-4 h-4 text-[#0F5A3C]" />
              <span>
                {lang === 'bn'
                  ? 'নোটিশটি সফলভাবে প্রকাশিত হয়েছে!'
                  : 'Notice published to the Home page!'}
              </span>
            </div>
          )}

          <form onSubmit={handlePublishNotice} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'তারিখ' : 'Date'}
                </span>
                <input
                  type="text"
                  value={nDate}
                  onChange={(e) => setNDate(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'নোটিশের শিরোনাম *' : 'Notice Title *'}
                </span>
                <input
                  type="text"
                  required
                  value={nTitle}
                  onChange={(e) => setNTitle(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
            </div>
            <label className="block">
              <span className="block text-sm font-medium text-[#35443E] mb-1">
                {lang === 'bn' ? 'বিস্তারিত বিবরণ *' : 'Details *'}
              </span>
              <textarea
                rows={3}
                required
                value={nBody}
                onChange={(e) => setNBody(e.target.value)}
                className="w-full p-3 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
              />
            </label>
            <label className="block">
              <span className="block text-sm font-medium text-[#35443E] mb-1">
                {lang === 'bn' ? 'বিশেষ পয়েন্টসমূহ (ঐচ্ছিক, প্রতি লাইনে একটি)' : 'Highlights (optional, one per line)'}
              </span>
              <textarea
                rows={2}
                value={nHighlights}
                onChange={(e) => setNHighlights(e.target.value)}
                className="w-full p-3 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
              />
            </label>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'নোটিশ প্রকাশ করুন' : 'Publish Notice'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
