export type Lang = 'bn' | 'en';

export type PageId =
  | 'home'
  | 'about'
  | 'projects'
  | 'sponsor'
  | 'expenses'
  | 'reports'
  | 'transparency'
  | 'gallery'
  | 'contact'
  | 'profiles';

export type FundCategory =
  | 'lillah-sponsor'
  | 'monthly-meal'
  | 'education-materials'
  | 'campus-upgrade'
  | 'general-sadaqah'
  | 'zakat';

export type PaymentMethod = 'BKASH' | 'NAGAD' | 'BD_BANK' | 'UK_BANK';

export type CurrencyCode = 'BDT' | 'GBP' | 'USD';

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  greeting: LocalizedText;
  headline: LocalizedText;
  reference: LocalizedText;
  subtitle: LocalizedText;
}

export interface ServicePillar {
  id: string;
  icon: 'crescent' | 'graduation' | 'heart';
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  highlights: { bn: string[]; en: string[] };
  target: number;
  collected: number;
  image?: string;
}

export interface FundItem {
  id: FundCategory;
  title: LocalizedText;
  amountLabel: LocalizedText;
  suggestedAmount: number;
  frequency: LocalizedText;
  description: LocalizedText;
  isSeparateAccount?: boolean;
}

export interface DailyProgram {
  id: string;
  time: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  image: string;
}

export interface PillarOfIslam {
  id: 'kalima' | 'namaz' | 'zakat' | 'roza' | 'hajj';
  title: LocalizedText;
  arabic: string;
  summary: LocalizedText;
}

export interface GalleryItem {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  category: 'campus' | 'study' | 'architecture';
  image: string;
  tall?: boolean;
}

export interface NewsItem {
  id: string;
  title: LocalizedText;
  date: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText;
  image: string;
}

export interface ContributionRecord {
  id: string;
  receiptNo: string;
  fundId: FundCategory;
  projectId?: string;
  contributorName: string;
  phone: string;
  email: string;
  country: string;
  amount: number;
  currency: CurrencyCode;
  method: PaymentMethod;
  trxId: string;
  note: string;
  isAnonymous: boolean;
  proofPreview?: string;
  status: 'PENDING' | 'VERIFIED';
  createdAt: string;
}

export interface MessageRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  body: string;
  createdAt: string;
}

export interface NewsletterRecord {
  name: string;
  email: string;
  subscribedAt: string;
}

export interface MonthlyExpenseInputs {
  meals: number;
  salaries: number;
  utilities: number;
  health: number;
  supplies: number;
  maintenance: number;
}

export interface NoticeRecord {
  id: string;
  date: string;
  title: string;
  body: string;
  highlights: string[];
  updatedAt: string;
}

export interface TeacherProfile {
  id: string;
  code: string;
  initials: string;
  name: LocalizedText;
  role: LocalizedText;
  qualification: LocalizedText;
  experience: LocalizedText;
  joinedYear: LocalizedText;
  schedule: LocalizedText;
  subjects: { bn: string[]; en: string[] };
  bio: LocalizedText;
  email: string;
  phone: string;
}

export type StudentDivision = 'hifz' | 'noorani' | 'nazera';

export interface StudentProfile {
  id: string;
  rollNo: string;
  initials: string;
  name: LocalizedText;
  division: StudentDivision;
  divisionLabel: LocalizedText;
  age: number;
  admissionYear: LocalizedText;
  isResidential: boolean;
  progressLabel: LocalizedText;
  progressPct: number;
  attendancePct: number;
  mentor: LocalizedText;
  statusNote: LocalizedText;
  guardianLabel: LocalizedText;
}
