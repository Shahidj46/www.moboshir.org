import { useState, useEffect } from 'react';
import { X, CheckCircle2, Printer, Upload, ShieldCheck } from 'lucide-react';
import {
  ContributionRecord,
  CurrencyCode,
  FundCategory,
  Lang,
  PaymentMethod,
} from '../types';
import {
  ASSETS,
  DEVELOPMENT_PROJECTS,
  INSTITUTION,
  LILLAH_FUNDS,
  formatBDT,
} from '../data/madrasaData';

interface ContributionModalProps {
  isOpen: boolean;
  lang: Lang;
  initialFund?: FundCategory;
  initialProjectId?: string;
  onClose: () => void;
  onSubmit: (record: ContributionRecord) => void;
}

const METHODS: { id: PaymentMethod; label: { bn: string; en: string }; info: { bn: string; en: string } }[] = [
  {
    id: 'BKASH',
    label: { bn: 'bKash', en: 'bKash' },
    info: {
      bn: 'অফিসিয়াল কমিটির bKash নম্বর চূড়ান্ত হলে এখানে হালনাগাদ করা হবে।',
      en: 'Official committee bKash number will appear here once finalized.',
    },
  },
  {
    id: 'NAGAD',
    label: { bn: 'Nagad', en: 'Nagad' },
    info: {
      bn: 'অফিসিয়াল কমিটির Nagad নম্বর চূড়ান্ত হলে এখানে হালনাগাদ করা হবে।',
      en: 'Official committee Nagad number will appear here once finalized.',
    },
  },
  {
    id: 'BD_BANK',
    label: { bn: 'বাংলাদেশ ব্যাংক', en: 'BD Bank' },
    info: {
      bn: 'মাদ্রাসার নামে পৃথক ব্যাংক হিসাব (ব্যাংক, শাখা ও অ্যাকাউন্ট নম্বর কমিটি কর্তৃক সংযুক্ত হবে)।',
      en: 'Dedicated institutional bank account details will be published upon committee confirmation.',
    },
  },
  {
    id: 'UK_BANK',
    label: { bn: 'UK ব্যাংক', en: 'UK Bank' },
    info: {
      bn: 'যুক্তরাজ্য ও প্রবাসী শুভানুধ্যায়ীদের জন্য পৃথক ট্রান্সফার নির্দেশনা। (নিবন্ধন ছাড়া Gift Aid প্রযোজ্য নয়।)',
      en: 'Dedicated UK/diaspora transfer guidance. (Gift Aid is not claimed without eligible registration.)',
    },
  },
];

const QUICK_AMOUNTS: Record<CurrencyCode, number[]> = {
  BDT: [500, 1000, 3000, 5000, 10000],
  GBP: [10, 25, 50, 100],
  USD: [15, 30, 50, 100],
};

export function ContributionModal({
  isOpen,
  lang,
  initialFund = 'lillah-sponsor',
  initialProjectId,
  onClose,
  onSubmit,
}: ContributionModalProps) {
  const [fundId, setFundId] = useState<FundCategory>(initialFund);
  const [projectId, setProjectId] = useState<string>(initialProjectId || '');
  const [currency, setCurrency] = useState<CurrencyCode>('BDT');
  const [amount, setAmount] = useState<number>(3000);
  const [method, setMethod] = useState<PaymentMethod>('BKASH');
  const [trxId, setTrxId] = useState('');
  const [contributorName, setContributorName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('Bangladesh');
  const [note, setNote] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [proofPreview, setProofPreview] = useState<string | undefined>(undefined);
  const [receipt, setReceipt] = useState<ContributionRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setFundId(initialFund);
      setProjectId(initialProjectId || '');
      const selected = LILLAH_FUNDS.find((f) => f.id === initialFund);
      if (selected && currency === 'BDT') {
        setAmount(selected.suggestedAmount);
      }
      setReceipt(null);
    }
  }, [isOpen, initialFund, initialProjectId]);

  if (!isOpen) return null;

  const selectedFund = LILLAH_FUNDS.find((f) => f.id === fundId);
  const selectedMethod = METHODS.find((m) => m.id === method)!;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      // Keep localStorage light by skipping oversized base64 images
      setProofPreview(undefined);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProofPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;

    const record: ContributionRecord = {
      id: `ctb-${Date.now()}`,
      receiptNo: `SMAM-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`,
      fundId,
      projectId: projectId || undefined,
      contributorName:
        isAnonymous
          ? lang === 'bn'
            ? 'নাম প্রকাশে অনিচ্ছুক'
            : 'Anonymous'
          : contributorName.trim() || (lang === 'bn' ? 'শুভানুধ্যায়ী' : 'Well-wisher'),
      phone: phone.trim(),
      email: email.trim(),
      country: country.trim(),
      amount,
      currency,
      method,
      trxId: trxId.trim() || `DEMO-${String(Date.now()).slice(-5)}`,
      note: note.trim(),
      isAnonymous,
      proofPreview,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    onSubmit(record);
    setReceipt(record);
  };

  const resetAndClose = () => {
    setTrxId('');
    setNote('');
    setProofPreview(undefined);
    setReceipt(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contribute-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FBF9F5] text-[#1A2420] rounded-lg shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#093825] text-white px-6 py-5 flex items-center justify-between gap-4 border-b border-[#D99B1C]/40 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={ASSETS.logo}
              alt=""
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-contain shrink-0 ring-1 ring-[#EAB335]/60"
            />
            <div className="min-w-0">
              <h2
                id="contribute-modal-title"
                className="font-display text-lg sm:text-xl font-semibold text-white truncate"
              >
                {lang === 'bn'
                  ? 'লিল্লাহ ও সদকায়ে জারিয়াহ অংশগ্রহণ'
                  : 'Lillah & Sadaqah Jariyah Participation'}
              </h2>
              <p className="text-xs text-[#EAB335] truncate">
                {INSTITUTION.shortName[lang]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors shrink-0 cursor-pointer no-print"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {receipt ? (
            <div className="space-y-5">
              <div className="bg-[#EAF2EE] border border-[#0F5A3C]/20 rounded-lg p-5 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#0F5A3C] mx-auto mb-2" />
                <h3 className="font-display text-xl font-semibold text-[#093825] mb-1">
                  {lang === 'bn'
                    ? 'জাযাকাল্লাহ খাইর! আপনার নিবেদন সংরক্ষিত হয়েছে'
                    : 'JazakAllah Khair! Participation Recorded'}
                </h3>
                <p className="text-sm text-[#52615B]">
                  {lang === 'bn'
                    ? 'কমিটি ব্যাংক/ট্রানজেকশন স্টেটমেন্ট যাচাইয়ের পর এটি “যাচাইকৃত” হিসেবে হালনাগাদ করবে।'
                    : 'Status is Pending until verified against the official statement by the committee.'}
                </p>
              </div>

              <div className="bg-white border border-[#0F5A3C]/15 rounded-lg p-6 space-y-3 text-sm">
                <div className="flex justify-between pb-2 border-b border-[#0F5A3C]/10">
                  <span className="text-[#52615B]">{lang === 'bn' ? 'রসিদ নম্বর' : 'Receipt No.'}</span>
                  <span className="font-mono font-semibold text-[#093825] tabular-nums">{receipt.receiptNo}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#0F5A3C]/10">
                  <span className="text-[#52615B]">{lang === 'bn' ? 'তহবিল' : 'Fund'}</span>
                  <span className="font-medium text-[#1A2420] text-right">{selectedFund?.title[lang]}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#0F5A3C]/10">
                  <span className="text-[#52615B]">{lang === 'bn' ? 'অংশগ্রহণকারী' : 'Contributor'}</span>
                  <span className="text-[#1A2420]">{receipt.contributorName}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#0F5A3C]/10">
                  <span className="text-[#52615B]">{lang === 'bn' ? 'পরিমাণ' : 'Amount'}</span>
                  <span className="font-semibold text-[#093825] tabular-nums">
                    {receipt.currency === 'BDT'
                      ? formatBDT(receipt.amount, lang)
                      : `${receipt.currency} ${receipt.amount.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#0F5A3C]/10">
                  <span className="text-[#52615B]">{lang === 'bn' ? 'মাধ্যম / TrxID' : 'Method / TrxID'}</span>
                  <span className="font-mono text-xs text-[#35443E]">{receipt.method} · {receipt.trxId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#52615B]">{lang === 'bn' ? 'অবস্থা' : 'Status'}</span>
                  <span className="font-medium text-[#A6720C]">
                    {lang === 'bn' ? 'যাচাই অপেক্ষমাণ (Pending)' : 'Pending Verification'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#093825] border border-[#093825]/30 rounded-md hover:bg-[#EAF2EE] cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'রসিদ প্রিন্ট' : 'Print Receipt'}</span>
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#093825] hover:bg-[#0F5A3C] rounded-md cursor-pointer"
                >
                  {lang === 'bn' ? 'সম্পন্ন' : 'Done'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Fund Select */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-sm font-medium text-[#35443E] mb-1">
                    {lang === 'bn' ? 'তহবিল নির্বাচন করুন' : 'Select Fund'}
                  </span>
                  <select
                    value={fundId}
                    onChange={(e) => {
                      const next = e.target.value as FundCategory;
                      setFundId(next);
                      const f = LILLAH_FUNDS.find((item) => item.id === next);
                      if (f && currency === 'BDT') setAmount(f.suggestedAmount);
                    }}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                  >
                    {LILLAH_FUNDS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.title[lang]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="block text-sm font-medium text-[#35443E] mb-1">
                    {lang === 'bn' ? 'নির্দিষ্ট প্রকল্প (ঐচ্ছিক)' : 'Specific Project (Optional)'}
                  </span>
                  <select
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                  >
                    <option value="">
                      {lang === 'bn' ? 'সাধারণ অগ্রাধিকার অনুযায়ী' : 'General priority'}
                    </option>
                    {DEVELOPMENT_PROJECTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title[lang]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {selectedFund?.isSeparateAccount && (
                <div className="p-3.5 rounded-md bg-[#EAF2EE] border border-[#0F5A3C]/20 flex items-start gap-2.5 text-xs text-[#093825]">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#0F5A3C]" />
                  <span>
                    {lang === 'bn'
                      ? 'যাকাত তহবিল সাধারণ লিল্লাহ হিসাব থেকে সম্পূর্ণ আলাদা সংরক্ষিত হয় এবং শরীয়াহসম্মত খাতেই ব্যয় করা হয়।'
                      : 'Zakat funds are strictly ring-fenced from general Lillah accounts and disbursed solely to eligible Shariah categories.'}
                  </span>
                </div>
              )}

              {/* Currency & Quick Amount */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#35443E]">
                    {lang === 'bn' ? 'পরিমাণ নির্ধারণ করুন' : 'Choose Amount'}
                  </span>
                  <div className="inline-flex rounded-md border border-[#0F5A3C]/20 overflow-hidden bg-white text-xs">
                    {(['BDT', 'GBP', 'USD'] as CurrencyCode[]).map((cur) => (
                      <button
                        key={cur}
                        type="button"
                        onClick={() => {
                          setCurrency(cur);
                          setAmount(QUICK_AMOUNTS[cur][1]);
                        }}
                        className={`px-2.5 py-1 font-medium cursor-pointer ${
                          currency === cur
                            ? 'bg-[#093825] text-white'
                            : 'text-[#35443E] hover:bg-[#EAF2EE]'
                        }`}
                      >
                        {cur}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {QUICK_AMOUNTS[currency].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors tabular-nums cursor-pointer ${
                        amount === val
                          ? 'bg-[#093825] text-white border-[#093825]'
                          : 'bg-white text-[#35443E] border-[#0F5A3C]/20 hover:border-[#093825]'
                      }`}
                    >
                      {currency === 'BDT' ? formatBDT(val, lang) : `${currency} ${val}`}
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  min={1}
                  required
                  value={amount || ''}
                  onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
                  placeholder={lang === 'bn' ? 'অন্য পরিমাণ লিখুন' : 'Enter custom amount'}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C] tabular-nums"
                />
              </div>

              {/* Payment Method Tabs */}
              <div>
                <span className="block text-sm font-medium text-[#35443E] mb-2">
                  {lang === 'bn' ? 'পাঠানোর মাধ্যম' : 'Transfer Method'}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                  {METHODS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id)}
                      className={`py-2 px-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        method === m.id
                          ? 'bg-[#EAB335] text-[#093825] border-[#D99B1C] font-semibold'
                          : 'bg-white text-[#35443E] border-[#0F5A3C]/20 hover:border-[#093825]'
                      }`}
                    >
                      {m.label[lang]}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#52615B] bg-white border border-[#0F5A3C]/12 rounded-md p-3">
                  {selectedMethod.info[lang]}
                </p>
              </div>

              {/* Contributor Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-sm font-medium text-[#35443E] mb-1">
                    {lang === 'bn' ? 'আপনার নাম' : 'Your Name'}
                  </span>
                  <input
                    type="text"
                    disabled={isAnonymous}
                    value={contributorName}
                    onChange={(e) => setContributorName(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C] disabled:bg-[#EFEAE0]"
                  />
                </label>
                <label className="block">
                  <span className="block text-sm font-medium text-[#35443E] mb-1">
                    {lang === 'bn' ? 'ট্রানজেকশন আইডি (TrxID)' : 'Transaction Reference (TrxID)'}
                  </span>
                  <input
                    type="text"
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder="e.g. TXN123456"
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C] font-mono"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block">
                  <span className="block text-sm font-medium text-[#35443E] mb-1">
                    {lang === 'bn' ? 'ফোন নম্বর' : 'Phone'}
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                  />
                </label>
                <label className="block">
                  <span className="block text-sm font-medium text-[#35443E] mb-1">
                    {lang === 'bn' ? 'ইমেইল (রসিদের জন্য)' : 'Email (for receipt)'}
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                  />
                </label>
                <label className="block">
                  <span className="block text-sm font-medium text-[#35443E] mb-1">
                    {lang === 'bn' ? 'দেশ' : 'Country'}
                  </span>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                  />
                </label>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-sm text-[#35443E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="w-4 h-4 accent-[#093825]"
                  />
                  <span>{lang === 'bn' ? 'নাম গোপন রাখুন' : 'Keep my name anonymous'}</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#093825] border border-[#0F5A3C]/25 bg-white px-3.5 py-2 rounded-md hover:bg-[#EAF2EE] cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {proofPreview
                      ? lang === 'bn'
                        ? 'প্রমাণ সংযুক্ত হয়েছে'
                        : 'Screenshot attached'
                      : lang === 'bn'
                        ? 'পেমেন্ট স্ক্রিনশট (ঐচ্ছিক)'
                        : 'Upload proof (optional)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'মন্তব্য / দোয়ার অনুরোধ (ঐচ্ছিক)' : 'Note / Dua request (optional)'}
                </span>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full p-3 text-sm bg-white border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>

              <button
                type="submit"
                className="w-full py-3 px-6 text-sm sm:text-base font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'নিবেদন জমা দিন ও রসিদ নিন' : 'Submit & Generate Receipt'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
