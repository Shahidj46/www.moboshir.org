import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { Lang, MessageRecord } from '../types';
import { INSTITUTION } from '../data/madrasaData';

interface ContactViewProps {
  lang: Lang;
  onToggleLang: () => void;
  onSubmitMessage: (msg: MessageRecord) => void;
}

export function ContactView({ lang, onToggleLang, onSubmitMessage }: ContactViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !body.trim()) return;
    onSubmitMessage({
      id: `msg-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      subject: subject.trim() || (lang === 'bn' ? 'সাধারণ জিজ্ঞাসা' : 'General inquiry'),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    });
    setName('');
    setPhone('');
    setEmail('');
    setSubject('');
    setBody('');
    setSent(true);
    window.setTimeout(() => setSent(false), 6000);
  };

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2">
            {lang === 'bn' ? 'যোগাযোগ ও নিবেদন' : 'Get in Touch'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-white mb-3">
            {lang === 'bn' ? 'আমাদের সাথে যোগাযোগ করুন' : 'Contact & Inquiry'}
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto">
            {lang === 'bn'
              ? 'ভর্তি, লিল্লাহ অংশীদারিত্ব, পরিদর্শন অথবা যেকোনো পরামর্শের জন্য আমাদের সরাসরি বার্তা পাঠান।'
              : 'Reach our committee regarding education, Lillah partnerships, campus visits, or governance questions.'}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Info column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#0F5A3C]/12 rounded-lg p-7 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#093825]">
              {lang === 'bn' ? 'ঠিকানা ও যোগাযোগ মাধ্যম' : 'Location & Details'}
            </h2>
            <div className="space-y-4 text-sm text-[#35443E]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0F5A3C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#093825]">{INSTITUTION.name[lang]}</p>
                  <p className="text-[#52615B] mt-0.5">{INSTITUTION.location[lang]}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0F5A3C] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${INSTITUTION.contact.email}`}
                  className="hover:text-[#0F5A3C] break-all"
                >
                  {INSTITUTION.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0F5A3C] shrink-0 mt-0.5" />
                <span>{INSTITUTION.contact.phonePlaceholder[lang]}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#EAF2EE] border border-[#0F5A3C]/15 rounded-lg p-6 text-sm text-[#35443E] leading-relaxed">
            <h3 className="font-display text-lg font-semibold text-[#093825] mb-2">
              {lang === 'bn' ? 'দেশ ও প্রবাস থেকে যোগাযোগ' : 'Domestic & Diaspora Guidance'}
            </h3>
            <p className="mb-3">
              {lang === 'bn'
                ? 'বাংলাদেশের শুভানুধ্যায়ীদের জন্য ব্যাংক, bKash ও Nagad এবং যুক্তরাজ্য/বিদেশের শুভানুধ্যায়ীদের জন্য উপযুক্ত ব্যাংক ট্রান্সফার পদ্ধতি চালু করা হবে।'
                : 'Separate bank transfer channels will serve Bangladesh and UK/international supporters once committee bank details are finalized.'}
            </p>
            <p className="text-xs text-[#52615B]">
              {lang === 'bn'
                ? 'আইনগত নোট: যথাযথ নিবন্ধন ও যোগ্যতা ছাড়া যুক্তরাজ্যের Gift Aid বা চ্যারিটি ট্যাক্স সুবিধা দাবি করা হয় না।'
                : 'Legal note: UK Gift Aid or charity tax relief is never claimed unless proper registration and eligibility are formally confirmed.'}
            </p>
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7 bg-white border border-[#0F5A3C]/12 rounded-lg p-7 sm:p-9 shadow-[0_8px_24px_-16px_rgba(9,56,37,0.16)]">
          <h2 className="font-display text-2xl font-semibold text-[#093825] mb-2">
            {lang === 'bn' ? 'নিবেদন ও বার্তা ফর্ম' : 'Send a Message'}
          </h2>
          <p className="text-sm text-[#52615B] mb-6">
            {lang === 'bn'
              ? 'নিচের ফর্মটি পূরণ করে আপনার বার্তা বা পরামর্শ জমা দিন।'
              : 'Submit your inquiry or suggestion below.'}
          </p>

          {sent && (
            <div className="mb-6 p-4 rounded-md bg-[#EAF2EE] border border-[#0F5A3C]/20 flex items-center gap-3 text-sm text-[#093825]">
              <CheckCircle2 className="w-5 h-5 text-[#0F5A3C] shrink-0" />
              <span>
                {lang === 'bn'
                  ? 'জাযাকাল্লাহ খাইর! আপনার বার্তাটি সংরক্ষিত হয়েছে।'
                  : 'JazakAllah Khair! Your message has been recorded.'}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'আপনার নাম *' : 'Your Name *'}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'ফোন / হোয়াটসঅ্যাপ' : 'Phone / WhatsApp'}
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'ইমেইল' : 'Email'}
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-[#35443E] mb-1">
                  {lang === 'bn' ? 'বিষয়' : 'Subject'}
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-sm font-medium text-[#35443E] mb-1">
                {lang === 'bn' ? 'আপনার বার্তা *' : 'Message *'}
              </span>
              <textarea
                rows={5}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full p-3.5 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/20 rounded-md focus:outline-none focus:border-[#0F5A3C]"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{lang === 'bn' ? 'বার্তা পাঠান' : 'Submit Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
