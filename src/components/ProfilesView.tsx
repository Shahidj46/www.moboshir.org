import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  GraduationCap,
  Home,
  Mail,
  Phone,
  Search,
  ShieldCheck,
  Users,
  X,
  Award,
  Clock,
} from 'lucide-react';
import { Lang, PageId, StudentDivision, StudentProfile, TeacherProfile } from '../types';
import {
  ASSETS,
  DEMO_STUDENT_PROFILES,
  DEMO_TEACHER_PROFILES,
  INSTITUTION,
  formatNumber,
} from '../data/madrasaData';
import { GoldDivider } from './GeometricDecor';

interface ProfilesViewProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onOpenContribute: (fundId?: string) => void;
}

type DivisionFilter = 'all' | StudentDivision | 'residential';

export function ProfilesView({ lang, onNavigate, onOpenContribute }: ProfilesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<DivisionFilter>('all');
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherProfile | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);

  const counts = useMemo(() => {
    const hifz = DEMO_STUDENT_PROFILES.filter((s) => s.division === 'hifz').length;
    const nazera = DEMO_STUDENT_PROFILES.filter((s) => s.division === 'nazera').length;
    const noorani = DEMO_STUDENT_PROFILES.filter((s) => s.division === 'noorani').length;
    const residential = DEMO_STUDENT_PROFILES.filter((s) => s.isResidential).length;
    return {
      all: DEMO_STUDENT_PROFILES.length,
      hifz,
      nazera,
      noorani,
      residential,
    };
  }, []);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_STUDENT_PROFILES.filter((student) => {
      if (filter === 'residential' && !student.isResidential) return false;
      if (filter !== 'all' && filter !== 'residential' && student.division !== filter) {
        return false;
      }
      if (!q) return true;
      return (
        student.name.bn.toLowerCase().includes(q) ||
        student.name.en.toLowerCase().includes(q) ||
        student.rollNo.toLowerCase().includes(q) ||
        student.divisionLabel.bn.toLowerCase().includes(q) ||
        student.divisionLabel.en.toLowerCase().includes(q)
      );
    });
  }, [filter, searchQuery]);

  const filterTabs: { id: DivisionFilter; label: string; count: number }[] = [
    { id: 'all', label: lang === 'bn' ? 'সকল' : 'All', count: counts.all },
    { id: 'hifz', label: lang === 'bn' ? 'হিফজুল কোরআন' : 'Hifz', count: counts.hifz },
    { id: 'nazera', label: lang === 'bn' ? 'নাজেরা' : 'Nazera', count: counts.nazera },
    { id: 'noorani', label: lang === 'bn' ? 'নূরানী' : 'Noorani', count: counts.noorani },
    {
      id: 'residential',
      label: lang === 'bn' ? 'লিল্লাহ আবাসিক' : 'Residential',
      count: counts.residential,
    },
  ];

  return (
    <div className="pt-20 md:pt-24 bg-[#FBF9F5] min-h-screen">
      {/* Page Header Band */}
      <section className="bg-[#093825] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D99B1C]/40">
        <div className="max-w-6xl mx-auto">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#EAB335] hover:text-white transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bn' ? 'হোম পেজে ফিরে যান' : 'Back to Home'}</span>
          </button>

          <div className="text-center max-w-3xl mx-auto">
            <img
              src={ASSETS.logo}
              alt={INSTITUTION.name[lang]}
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 rounded-full object-contain ring-2 ring-[#EAB335]/60 bg-[#093825]"
            />
            <p className="text-xs sm:text-sm text-[#EAB335] font-medium mb-2">
              {lang === 'bn' ? 'ডেমো প্রোফাইল ডিরেক্টরি' : 'Demo Profile Directory'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold leading-tight text-white mb-3">
              {lang === 'bn' ? 'শিক্ষক ও শিক্ষার্থী পরিচিতি' : 'Teachers & Students Directory'}
            </h1>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {lang === 'bn'
                ? 'মাদ্রাসার ২ জন নিবেদিতপ্রাণ শিক্ষক এবং ২১ জন শিক্ষার্থীর নমুনা প্রোফাইল তালিকা।'
                : 'Sample directory showcasing our 2 dedicated teachers and 21 enrolled students.'}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Privacy / Demo Notice */}
        <div className="bg-[#EAF2EE] border border-[#0F5A3C]/20 rounded-xl p-4 sm:p-5 flex items-start gap-3 text-sm text-[#243830]">
          <ShieldCheck className="w-5 h-5 text-[#0F5A3C] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {lang === 'bn'
              ? 'দ্রষ্টব্য: এই পৃষ্ঠার সকল নাম ও তথ্য কেবল প্রদর্শনের জন্য ডেমো হিসেবে সংযুক্ত। শিশুদের মর্যাদা ও গোপনীয়তা রক্ষার্থে অভিভাবকের লিখিত সম্মতি ও কমিটির অনুমোদন ছাড়া কোনো প্রকৃত ব্যক্তিগত তথ্য প্রকাশ করা হয় না।'
              : 'Note: All names and details on this page are demo placeholders for preview purposes. No real student personal data is published without written guardian consent and committee approval.'}
          </p>
        </div>

        {/* Teachers Section */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#D99B1C] mb-1.5 inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>{lang === 'bn' ? 'শিক্ষকমণ্ডলী (২ জন)' : 'Faculty (2 Teachers)'}</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-3">
              {lang === 'bn' ? 'সম্মানিত শিক্ষকদের প্রোফাইল' : 'Teacher Profiles'}
            </h2>
            <GoldDivider />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {DEMO_TEACHER_PROFILES.map((teacher) => (
              <button
                key={teacher.id}
                type="button"
                onClick={() => setSelectedTeacher(teacher)}
                className="group text-left bg-white border border-[#0F5A3C]/12 hover:border-[#D99B1C]/80 rounded-xl p-6 sm:p-8 shadow-[0_12px_30px_-20px_rgba(9,56,37,0.22)] hover:shadow-[0_20px_38px_-18px_rgba(9,56,37,0.34)] hover:-translate-y-1 transition-all duration-200 cursor-pointer relative overflow-hidden"
              >
                <span
                  className="absolute top-0 inset-x-0 h-[3px] bg-[#0F5A3C] group-hover:bg-[#D99B1C] transition-colors duration-200"
                  aria-hidden="true"
                />
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#093825] group-hover:bg-[#EAB335] text-white group-hover:text-[#093825] ring-2 ring-[#EAB335]/60 flex items-center justify-center font-display text-2xl sm:text-3xl font-bold shrink-0 transition-colors duration-200">
                    {teacher.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-[#0F5A3C] bg-[#EAF2EE] px-2.5 py-0.5 rounded-full tabular-nums">
                        {teacher.code}
                      </span>
                      <span className="text-xs text-[#52615B] tabular-nums">
                        {lang === 'bn'
                          ? `যোগদান: ${teacher.joinedYear.bn}`
                          : `Joined: ${teacher.joinedYear.en}`}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#093825] group-hover:text-[#0F5A3C] mb-1">
                      {teacher.name[lang]}
                    </h3>
                    <p className="text-sm font-medium text-[#A6720C] mb-3">
                      {teacher.role[lang]}
                    </p>
                    <p className="text-sm text-[#52615B] leading-relaxed mb-4">
                      {teacher.bio[lang]}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {teacher.subjects[lang].map((subj, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-medium text-[#35443E] bg-[#F5F1E8] border border-[#0F5A3C]/10 px-2.5 py-1 rounded-md"
                        >
                          {subj}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#0F5A3C]/10 text-xs text-[#52615B]">
                      <span className="inline-flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#D99B1C]" />
                        {teacher.experience[lang]}
                      </span>
                      <span className="font-semibold text-[#093825] group-hover:text-[#A6720C] transition-colors">
                        {lang === 'bn' ? 'বিস্তারিত দেখুন →' : 'View Profile →'}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Students Section */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#D99B1C] mb-1.5 inline-flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `শিক্ষার্থী তালিকা (${formatNumber(counts.all, lang)} জন)`
                  : `Students Directory (${counts.all} Enrolled)`}
              </span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#093825] mb-3">
              {lang === 'bn' ? 'শিক্ষার্থীদের ডেমো প্রোফাইল' : 'Student Profiles'}
            </h2>
            <GoldDivider />
          </div>

          {/* Search & Filter Toolbar */}
          <div className="bg-white border border-[#0F5A3C]/12 rounded-xl p-4 sm:p-5 shadow-[0_8px_24px_-18px_rgba(9,56,37,0.2)] mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {filterTabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#093825] text-[#EAB335]'
                        : 'bg-[#F5F1E8] text-[#35443E] hover:bg-[#EAF2EE] hover:text-[#093825]'
                    }`}
                  >
                    {tab.label} ({formatNumber(tab.count, lang)})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#52615B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'bn' ? 'নাম বা রোল দিয়ে খুঁজুন...' : 'Search by name or roll...'
                }
                className="w-full h-10 pl-10 pr-4 text-sm bg-[#FBF9F5] border border-[#0F5A3C]/18 rounded-lg focus:outline-none focus:border-[#0F5A3C]"
              />
            </div>
          </div>

          {/* Student Cards Grid */}
          {filteredStudents.length === 0 ? (
            <div className="bg-white border border-[#0F5A3C]/12 rounded-xl py-14 px-6 text-center text-[#52615B]">
              <BookOpen className="w-8 h-8 text-[#0F5A3C]/40 mx-auto mb-3" />
              <p className="text-sm sm:text-base">
                {lang === 'bn'
                  ? 'এই অনুসন্ধানে কোনো শিক্ষার্থী প্রোফাইল পাওয়া যায়নি।'
                  : 'No student profiles match your current filter.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredStudents.map((student) => (
                <button
                  key={student.id}
                  type="button"
                  onClick={() => setSelectedStudent(student)}
                  className="group text-left bg-white border border-[#0F5A3C]/12 hover:border-[#D99B1C]/80 rounded-xl p-5 sm:p-6 shadow-[0_10px_28px_-20px_rgba(9,56,37,0.2)] hover:shadow-[0_18px_36px_-18px_rgba(9,56,37,0.32)] hover:-translate-y-1 transition-all duration-200 cursor-pointer relative overflow-hidden"
                >
                  <span
                    className="absolute top-0 inset-x-0 h-[3px] bg-[#0F5A3C] group-hover:bg-[#D99B1C] transition-colors duration-200"
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-[#EAF2EE] group-hover:bg-[#093825] text-[#093825] group-hover:text-[#EAB335] border border-[#0F5A3C]/15 flex items-center justify-center font-display text-lg font-bold shrink-0 transition-colors duration-200">
                        {student.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#52615B] tabular-nums mb-0.5">
                          {student.rollNo}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#093825] truncate">
                          {student.name[lang]}
                        </h3>
                      </div>
                    </div>
                    {student.isResidential && (
                      <span
                        title={lang === 'bn' ? 'আবাসিক / লিল্লাহ বোর্ডিং' : 'Residential Boarding'}
                        className="w-7 h-7 rounded-full bg-[#FBF4E4] text-[#A6720C] flex items-center justify-center shrink-0"
                      >
                        <Home className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="font-medium text-[#0F5A3C] bg-[#EAF2EE] px-2.5 py-0.5 rounded-full">
                      {student.divisionLabel[lang]}
                    </span>
                    <span className="text-[#52615B] tabular-nums">
                      {lang === 'bn'
                        ? `বয়স: ${formatNumber(student.age, lang)} বছর`
                        : `Age: ${student.age} yrs`}
                    </span>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs text-[#35443E] mb-1.5 tabular-nums">
                      <span>{student.progressLabel[lang]}</span>
                      <span className="font-semibold text-[#093825]">
                        {formatNumber(student.progressPct, lang)}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-[#F1ECE2] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0F5A3C] group-hover:bg-[#D99B1C] rounded-full transition-all duration-300"
                        style={{ width: `${student.progressPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#0F5A3C]/10 text-xs text-[#52615B] tabular-nums">
                    <span>
                      {lang === 'bn'
                        ? `উপস্থিতি: ${formatNumber(student.attendancePct, lang)}%`
                        : `Attendance: ${student.attendancePct}%`}
                    </span>
                    <span className="font-semibold text-[#093825] group-hover:text-[#A6720C] transition-colors">
                      {lang === 'bn' ? 'প্রোফাইল →' : 'Details →'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#093825] text-white rounded-xl p-8 sm:p-10 text-center border border-[#D99B1C]/40">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-3">
            {lang === 'bn'
              ? 'একজন শিক্ষার্থীর লিল্লাহ শিক্ষায় শরিক হোন'
              : 'Support a Student’s Sacred Education'}
          </h3>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto mb-6 leading-relaxed">
            {lang === 'bn'
              ? 'আপনার নিয়মিত সহযোগিতা একজন শিক্ষার্থীর কোরআন হিফজ, নিরাপদ আবাসন ও পুষ্টিকর খাবারের নিশ্চয়তা দেয়।'
              : 'Your ongoing sponsorship helps sustain Hifz learning, safe boarding, and nutritious daily meals.'}
          </p>
          <button
            type="button"
            onClick={() => onOpenContribute('lillah-sponsor')}
            className="px-7 py-3 text-sm sm:text-base font-semibold text-[#093825] bg-[#EAB335] hover:bg-[#D99B1C] rounded-md transition-colors cursor-pointer"
          >
            {lang === 'bn' ? 'লিল্লাহ উদ্যোগে অংশ নিন' : 'Join Lillah Initiative'}
          </button>
        </section>
      </div>

      {/* Teacher Detail Modal */}
      {selectedTeacher && (
        <div
          className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedTeacher(null)}
        >
          <div
            className="w-full max-w-xl bg-[#FBF9F5] text-[#1A2420] rounded-xl overflow-hidden shadow-2xl border border-[#D99B1C]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#093825] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-[#D99B1C]/40">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#EAB335] text-[#093825] flex items-center justify-center font-display text-2xl font-bold shrink-0">
                  {selectedTeacher.initials}
                </div>
                <div>
                  <p className="text-xs text-[#EAB335] font-semibold mb-0.5">
                    {selectedTeacher.code} ·{' '}
                    {lang === 'bn' ? 'ডেমো প্রোফাইল' : 'Demo Profile'}
                  </p>
                  <h3 className="font-display text-xl font-semibold">
                    {selectedTeacher.name[lang]}
                  </h3>
                  <p className="text-sm text-white/80">{selectedTeacher.role[lang]}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTeacher(null)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-5 text-sm">
              <p className="text-[#35443E] leading-relaxed">{selectedTeacher.bio[lang]}</p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border border-[#0F5A3C]/12 rounded-lg p-4">
                <div>
                  <dt className="text-xs text-[#52615B] mb-1">
                    {lang === 'bn' ? 'শিক্ষাগত যোগ্যতা' : 'Qualification'}
                  </dt>
                  <dd className="font-medium text-[#093825]">
                    {selectedTeacher.qualification[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#52615B] mb-1">
                    {lang === 'bn' ? 'অভিজ্ঞতা' : 'Experience'}
                  </dt>
                  <dd className="font-medium text-[#093825]">
                    {selectedTeacher.experience[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#52615B] mb-1 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#0F5A3C]" />
                    {lang === 'bn' ? 'পাঠদানের সময়' : 'Schedule'}
                  </dt>
                  <dd className="font-medium text-[#093825]">
                    {selectedTeacher.schedule[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#52615B] mb-1 inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#0F5A3C]" />
                    {lang === 'bn' ? 'যোগদানের বছর' : 'Joined Year'}
                  </dt>
                  <dd className="font-medium text-[#093825] tabular-nums">
                    {selectedTeacher.joinedYear[lang]}
                  </dd>
                </div>
              </dl>
              <div>
                <p className="text-xs font-semibold text-[#52615B] mb-2">
                  {lang === 'bn' ? 'পাঠদানের বিষয়সমূহ' : 'Subjects Taught'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedTeacher.subjects[lang].map((subj, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium text-[#093825] bg-[#EAF2EE] px-3 py-1 rounded-md"
                    >
                      {subj}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-[#0F5A3C]/12 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#52615B]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#0F5A3C]" />
                  {selectedTeacher.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#0F5A3C]" />
                  {selectedTeacher.phone}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="w-full max-w-lg bg-[#FBF9F5] text-[#1A2420] rounded-xl overflow-hidden shadow-2xl border border-[#D99B1C]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#093825] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-[#D99B1C]/40">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#EAB335] text-[#093825] flex items-center justify-center font-display text-2xl font-bold shrink-0">
                  {selectedStudent.initials}
                </div>
                <div>
                  <p className="text-xs text-[#EAB335] font-semibold tabular-nums mb-0.5">
                    {selectedStudent.rollNo} ·{' '}
                    {lang === 'bn' ? 'ডেমো প্রোফাইল' : 'Demo Profile'}
                  </p>
                  <h3 className="font-display text-xl font-semibold">
                    {selectedStudent.name[lang]}
                  </h3>
                  <p className="text-sm text-white/80">
                    {selectedStudent.divisionLabel[lang]}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-5 text-sm">
              <div className="bg-white border border-[#0F5A3C]/12 rounded-lg p-4">
                <div className="flex items-center justify-between text-xs mb-2 tabular-nums">
                  <span className="font-semibold text-[#093825]">
                    {selectedStudent.progressLabel[lang]}
                  </span>
                  <span className="font-bold text-[#A6720C]">
                    {formatNumber(selectedStudent.progressPct, lang)}%
                  </span>
                </div>
                <div className="h-2.5 w-full bg-[#F1ECE2] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0F5A3C] rounded-full"
                    style={{ width: `${selectedStudent.progressPct}%` }}
                  />
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-4 bg-white border border-[#0F5A3C]/12 rounded-lg p-4 tabular-nums">
                <div>
                  <dt className="text-xs text-[#52615B] mb-1">
                    {lang === 'bn' ? 'বয়স' : 'Age'}
                  </dt>
                  <dd className="font-medium text-[#093825]">
                    {lang === 'bn'
                      ? `${formatNumber(selectedStudent.age, lang)} বছর`
                      : `${selectedStudent.age} years`}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#52615B] mb-1">
                    {lang === 'bn' ? 'ভর্তির বছর' : 'Admission Year'}
                  </dt>
                  <dd className="font-medium text-[#093825]">
                    {selectedStudent.admissionYear[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#52615B] mb-1">
                    {lang === 'bn' ? 'উপস্থিতি' : 'Attendance'}
                  </dt>
                  <dd className="font-medium text-[#093825]">
                    {formatNumber(selectedStudent.attendancePct, lang)}%
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#52615B] mb-1">
                    {lang === 'bn' ? 'আবাসন অবস্থা' : 'Residency'}
                  </dt>
                  <dd className="font-medium text-[#093825]">
                    {selectedStudent.isResidential
                      ? lang === 'bn'
                        ? 'আবাসিক (লিল্লাহ)'
                        : 'Residential (Lillah)'
                      : lang === 'bn'
                        ? 'অনাবাসিক'
                        : 'Day Scholar'}
                  </dd>
                </div>
                <div className="col-span-2 pt-2 border-t border-[#0F5A3C]/10">
                  <dt className="text-xs text-[#52615B] mb-1">
                    {lang === 'bn' ? 'তত্ত্বাবধায়ক শিক্ষক' : 'Supervisor'}
                  </dt>
                  <dd className="font-medium text-[#093825]">
                    {selectedStudent.mentor[lang]}
                  </dd>
                </div>
              </dl>

              <p className="text-[#35443E] leading-relaxed bg-[#EAF2EE]/70 rounded-lg p-3.5 text-xs sm:text-sm">
                {selectedStudent.statusNote[lang]}
              </p>

              <div className="flex items-center gap-2 text-xs text-[#52615B]">
                <ShieldCheck className="w-4 h-4 text-[#0F5A3C] shrink-0" />
                <span>{selectedStudent.guardianLabel[lang]}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
