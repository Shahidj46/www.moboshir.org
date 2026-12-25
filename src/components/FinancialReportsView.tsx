import { Check, CheckCircle2, Clock, Printer, ShieldCheck } from 'lucide-react';
import { ContributionRecord, Lang } from '../types';
import {
  GOVERNANCE_COMMITMENTS,
  LILLAH_FUNDS,
  PHASE_ONE_BUDGET,
  formatBDT,
} from '../data/madrasaData';
import { GoldDivider } from './GeometricDecor';

interface FinancialReportsViewProps {
  lang: Lang;
  contributions: ContributionRecord[];
  onVerifyContribution: (id: string) => void;
}

export function FinancialReportsView({
  lang,
  contributions,
  onVerifyContribution,
}: FinancialReportsViewProps) {
  const phaseOneTotal = PHASE_ONE_BUDGET.reduce((sum, r) => sum + r.amount, 0);

  const getFundLabel = (id: string) => {
    const found = LILLAH_FUNDS.find((f) => f.id === id);
    return found ? found.title[lang] : id;
  };

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      {/* Header Band */}
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2">
            {lang === 'bn' ? 'স্বচ্ছতা ও নিরীক্ষা' : 'Transparency & Audits'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-white mb-3">
            {lang === 'bn' ? 'আর্থিক প্রতিবেদন ও বাজেট' : 'Financial Reports'}
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {lang === 'bn'
              ? 'প্রথম পর্যায়ের উন্নয়ন বাজেট, আয়-ব্যয় যাচাই খাতা এবং স্বচ্ছ পরিচালনার নীতিমালা।'
              : 'Phase-1 preliminary development budget, verifiable contribution ledger, and accountability commitments.'}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-14">
        {/* Phase-1 Budget Table */}
        <section className="bg-white border border-[#0F5A3C]/12 rounded-xl overflow-hidden shadow-[0_10px_28px_-20px_rgba(9,56,37,0.2)]">
          <div className="px-6 py-5 bg-[#093825] text-white flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold">
                {lang === 'bn'
                  ? 'প্রথম পর্যায়ের উন্নয়ন বাজেট প্রতিবেদন'
                  : 'Phase-1 Development Budget Report'}
              </h2>
              <p className="text-xs text-[#EAB335] mt-1 tabular-nums">
                {lang === 'bn'
                  ? `মোট পরিকল্পিত বাজেট: ${formatBDT(phaseOneTotal, lang)}`
                  : `Total Planned Budget: ${formatBDT(phaseOneTotal, lang)}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'প্রিন্ট করুন' : 'Print Report'}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[#0F5A3C]/8">
                {PHASE_ONE_BUDGET.map((row, i) => {
                  const share = Math.round((row.amount / phaseOneTotal) * 100);
                  return (
                    <tr key={i} className="hover:bg-[#FBF9F5]">
                      <td className="py-3.5 px-6 text-[#1A2420] font-medium">
                        {row.item[lang]}
                      </td>
                      <td className="py-3.5 px-4 text-right text-xs text-[#52615B] tabular-nums whitespace-nowrap">
                        {share}%
                      </td>
                      <td className="py-3.5 px-6 text-right font-semibold text-[#093825] tabular-nums whitespace-nowrap">
                        {formatBDT(row.amount, lang)}
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-[#EAF2EE] font-semibold text-[#093825]">
                  <td className="py-4 px-6">{lang === 'bn' ? 'মোট' : 'Total'}</td>
                  <td className="py-4 px-4 text-right text-xs tabular-nums">100%</td>
                  <td className="py-4 px-6 text-right tabular-nums whitespace-nowrap">
                    {formatBDT(phaseOneTotal, lang)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="px-6 py-3.5 text-xs text-[#52615B] bg-[#FBF9F5] border-t border-[#0F5A3C]/8">
            {lang === 'bn'
              ? 'এটি প্রাথমিক পরিকল্পনামূলক প্রতিবেদন; কাজ শুরুর আগে স্থানীয় বাজারদর যাচাই করে চূড়ান্ত হিসাব প্রকাশ করা হবে।'
              : 'Preliminary planning estimate; audited receipts and market quotations will be published upon execution.'}
          </p>
        </section>

        {/* Governance Commitments */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-2">
              {lang === 'bn' ? 'স্বচ্ছতা ও জবাবদিহিতার অঙ্গীকার' : 'Accountability Standards'}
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

        {/* Verification Ledger */}
        <section className="bg-white border border-[#0F5A3C]/12 rounded-xl overflow-hidden shadow-[0_10px_28px_-20px_rgba(9,56,37,0.2)]">
          <div className="px-6 py-5 bg-[#EAF2EE] border-b border-[#0F5A3C]/12 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#093825]">
                {lang === 'bn'
                  ? 'অংশগ্রহণ ও রসিদ যাচাই খাতা (ডেমো)'
                  : 'Contribution & Receipt Ledger (Demo)'}
              </h2>
              <p className="text-xs text-[#52615B] mt-0.5">
                {lang === 'bn'
                  ? 'এই ব্রাউজারে জমা দেওয়া লিল্লাহ রেকর্ডগুলো এখানে তালিকাভুক্ত ও যাচাইযোগ্য।'
                  : 'Contributions recorded in this browser appear here for committee verification.'}
              </p>
            </div>
            <ShieldCheck className="w-6 h-6 text-[#0F5A3C] shrink-0" />
          </div>

          {contributions.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#52615B]">
              {lang === 'bn'
                ? 'এখনও কোনো নতুন অংশগ্রহণ রেকর্ড জমা হয়নি।'
                : 'No local contribution records yet.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-[#FBF9F5] border-b border-[#0F5A3C]/10 text-xs text-[#52615B]">
                    <th className="py-3 px-5 font-medium">{lang === 'bn' ? 'রসিদ নং' : 'Receipt'}</th>
                    <th className="py-3 px-5 font-medium">{lang === 'bn' ? 'তহবিল' : 'Fund'}</th>
                    <th className="py-3 px-5 font-medium">
                      {lang === 'bn' ? 'অংশগ্রহণকারী' : 'Contributor'}
                    </th>
                    <th className="py-3 px-5 font-medium text-right">
                      {lang === 'bn' ? 'পরিমাণ' : 'Amount'}
                    </th>
                    <th className="py-3 px-5 font-medium">{lang === 'bn' ? 'অবস্থা' : 'Status'}</th>
                    <th className="py-3 px-5 font-medium text-right">
                      {lang === 'bn' ? 'পদক্ষেপ' : 'Action'}
                    </th>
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
                            {lang === 'bn' ? 'অপেক্ষমাণ' : 'Pending'}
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
      </div>
    </div>
  );
}
