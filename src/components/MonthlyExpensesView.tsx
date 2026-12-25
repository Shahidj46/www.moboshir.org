import { ArrowRight, Calculator, HeartHandshake, Users } from 'lucide-react';
import { Lang, MonthlyExpenseInputs, PageId } from '../types';
import { MONTHLY_MODEL, formatBDT, formatNumber } from '../data/madrasaData';
import { GoldDivider } from './GeometricDecor';

interface MonthlyExpensesViewProps {
  lang: Lang;
  expenses: MonthlyExpenseInputs;
  onUpdateExpenses: (next: MonthlyExpenseInputs) => void;
  onNavigate: (page: PageId) => void;
  onOpenContribute: (fundId?: string) => void;
}

const EXPENSE_FIELDS: { key: keyof MonthlyExpenseInputs; bn: string; en: string }[] = [
  { key: 'meals', bn: 'খাবার (২১ জন শিক্ষার্থী)', en: 'Meals (21 students)' },
  { key: 'salaries', bn: 'শিক্ষক ও কর্মচারীর বেতন (২ জন শিক্ষক)', en: 'Teacher salaries (2 teachers)' },
  { key: 'utilities', bn: 'বিদ্যুৎ, পানি ও গ্যাস', en: 'Electricity, water & gas' },
  { key: 'health', bn: 'চিকিৎসা ও স্বাস্থ্যব্যবস্থা', en: 'Healthcare & first aid' },
  { key: 'supplies', bn: 'শিক্ষা উপকরণ', en: 'Books & learning tools' },
  { key: 'maintenance', bn: 'রক্ষণাবেক্ষণ ও জরুরি খরচ', en: 'Maintenance & contingencies' },
];

export function MonthlyExpensesView({
  lang,
  expenses,
  onUpdateExpenses,
  onNavigate,
  onOpenContribute,
}: MonthlyExpensesViewProps) {
  const estimatedExpenseTotal =
    expenses.meals +
    expenses.salaries +
    expenses.utilities +
    expenses.health +
    expenses.supplies +
    expenses.maintenance;

  const monthlyModelTotal = MONTHLY_MODEL.reduce((sum, r) => sum + r.total, 0);
  const monthlyModelCount = MONTHLY_MODEL.reduce((sum, r) => sum + r.count, 0);
  const perStudent = estimatedExpenseTotal > 0 ? Math.round(estimatedExpenseTotal / 21) : 0;

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      {/* Header Band */}
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2">
            {lang === 'bn' ? 'স্বচ্ছ পরিচালনা হিসাব' : 'Transparent Operations'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-white mb-3">
            {lang === 'bn' ? 'মাসিক খরচের বিবরণ ও হিসাব ছক' : 'Monthly Expenses'}
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {lang === 'bn'
              ? '২১ জন শিক্ষার্থী ও ২ জন শিক্ষকের নিয়মিত পরিচালনা ব্যয় এবং স্থায়ী মাসিক অর্থায়নের লক্ষ্যভিত্তিক মডেল।'
              : 'Regular operating costs for 21 students and 2 teachers, paired with our sustainable monthly community funding model.'}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-14">
        {/* Quick Summary Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white border border-[#0F5A3C]/12 rounded-xl p-6 text-center shadow-[0_8px_24px_-18px_rgba(9,56,37,0.2)]">
            <Calculator className="w-6 h-6 text-[#0F5A3C] mx-auto mb-2" />
            <p className="text-xs text-[#52615B] mb-1">
              {lang === 'bn' ? 'হিসাবকৃত মোট মাসিক ব্যয়' : 'Worksheet Monthly Total'}
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#093825] tabular-nums">
              {formatBDT(estimatedExpenseTotal, lang)}
            </p>
          </div>
          <div className="bg-white border border-[#0F5A3C]/12 rounded-xl p-6 text-center shadow-[0_8px_24px_-18px_rgba(9,56,37,0.2)]">
            <Users className="w-6 h-6 text-[#0F5A3C] mx-auto mb-2" />
            <p className="text-xs text-[#52615B] mb-1">
              {lang === 'bn' ? 'প্রতি শিক্ষার্থীর মাসিক গড় ব্যয়' : 'Avg. Cost per Student'}
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#093825] tabular-nums">
              {perStudent > 0 ? formatBDT(perStudent, lang) : lang === 'bn' ? '৳০' : 'BDT 0'}
            </p>
          </div>
          <div className="bg-white border border-[#0F5A3C]/12 rounded-xl p-6 text-center shadow-[0_8px_24px_-18px_rgba(9,56,37,0.2)]">
            <HeartHandshake className="w-6 h-6 text-[#D99B1C] mx-auto mb-2" />
            <p className="text-xs text-[#52615B] mb-1">
              {lang === 'bn' ? 'লক্ষ্যভিত্তিক মাসিক আয়' : 'Target Monthly Model'}
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#093825] tabular-nums">
              {formatBDT(monthlyModelTotal, lang)}
            </p>
          </div>
        </section>

        {/* Editable Monthly Expense Worksheet */}
        <section className="bg-white border border-[#0F5A3C]/12 rounded-xl p-6 sm:p-9 shadow-[0_10px_28px_-20px_rgba(9,56,37,0.2)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#093825]">
                {lang === 'bn'
                  ? 'মাসিক খরচের হিসাব ছক (সম্পাদনাযোগ্য)'
                  : 'Editable Monthly Expense Worksheet'}
              </h2>
              <p className="text-sm text-[#52615B] mt-1">
                {lang === 'bn'
                  ? 'কমিটি কর্তৃক প্রকৃত ব্যয় বসালেই মোট মাসিক খরচ এবং প্রয়োজনীয় স্পনসর সংখ্যা স্বয়ংক্রিয়ভাবে হিসাব হবে (ব্রাউজারে সংরক্ষিত থাকে)।'
                  : 'Enter actual monthly operating figures to calculate total cost and sponsors needed (saved locally in your browser).'}
              </p>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <p className="text-xs text-[#52615B]">
                {lang === 'bn' ? 'মোট হিসাবকৃত খরচ' : 'Estimated Total'}
              </p>
              <p className="font-display text-2xl font-bold text-[#093825] tabular-nums">
                {formatBDT(estimatedExpenseTotal, lang)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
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
            <div className="mt-6 bg-[#EAF2EE] border-l-4 border-[#093825] px-5 py-4 rounded-r-md text-sm text-[#1A2420] tabular-nums">
              {lang === 'bn'
                ? `৳৩,০০০/মাস হারে প্রয়োজনীয় শিক্ষার্থী-অংশীদার: প্রায় ${formatNumber(
                    Math.ceil(estimatedExpenseTotal / 3000),
                    lang
                  )} জন।`
                : `At BDT 3,000/month per sponsor, approx. ${Math.ceil(
                    estimatedExpenseTotal / 3000
                  )} regular supporters cover monthly costs.`}
            </div>
          )}
        </section>

        {/* Monthly Sustainability Model */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-2">
              {lang === 'bn'
                ? 'স্থায়ী মাসিক অর্থায়নের উদাহরণ'
                : 'Illustrative Monthly Sustainability Model'}
            </h2>
            <GoldDivider />
          </div>

          <div className="bg-white border border-[#0F5A3C]/12 rounded-xl overflow-hidden shadow-[0_10px_28px_-20px_rgba(9,56,37,0.2)]">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#093825] text-white text-xs">
                    <th className="py-3.5 px-5 text-left font-medium">
                      {lang === 'bn' ? 'অংশীদারের ধরন' : 'Supporter Group'}
                    </th>
                    <th className="py-3.5 px-4 text-right font-medium">
                      {lang === 'bn' ? 'সংখ্যা' : 'Count'}
                    </th>
                    <th className="py-3.5 px-4 text-right font-medium">
                      {lang === 'bn' ? 'প্রতি জন' : 'Per Person'}
                    </th>
                    <th className="py-3.5 px-5 text-right font-medium">
                      {lang === 'bn' ? 'মাসিক মোট' : 'Monthly Total'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0F5A3C]/8">
                  {MONTHLY_MODEL.map((row, i) => (
                    <tr key={i} className="hover:bg-[#FBF9F5]">
                      <td className="py-3.5 px-5 text-[#1A2420] font-medium">{row.group[lang]}</td>
                      <td className="py-3.5 px-4 text-right text-[#52615B] tabular-nums">
                        {formatNumber(row.count, lang)}
                      </td>
                      <td className="py-3.5 px-4 text-right text-[#52615B] tabular-nums">
                        {formatBDT(row.perPerson, lang)}
                      </td>
                      <td className="py-3.5 px-5 text-right font-semibold text-[#093825] tabular-nums">
                        {formatBDT(row.total, lang)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#EAF2EE] font-semibold text-[#093825]">
                    <td className="py-4 px-5">{lang === 'bn' ? 'মোট' : 'Total'}</td>
                    <td className="py-4 px-4 text-right tabular-nums">
                      {formatNumber(monthlyModelCount, lang)}
                    </td>
                    <td className="py-4 px-4 text-right text-[#52615B]">—</td>
                    <td className="py-4 px-5 text-right tabular-nums">
                      {formatBDT(monthlyModelTotal, lang)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenContribute('monthly-meal')}
              className="px-7 py-3 text-sm font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'মাসিক অংশগ্রহণে যুক্ত হোন' : 'Join Monthly Support'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#093825] border border-[#093825]/30 hover:border-[#093825] rounded-md transition-colors cursor-pointer"
            >
              <span>{lang === 'bn' ? 'আর্থিক প্রতিবেদন দেখুন' : 'View Financial Reports'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
