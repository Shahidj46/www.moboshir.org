import {
  DailyProgram,
  FundItem,
  GalleryItem,
  HeroSlide,
  NewsItem,
  PillarOfIslam,
  ProjectItem,
  ServicePillar,
  StudentProfile,
  TeacherProfile,
} from '../types';

export const ASSETS = {
  logo: '/assets/aistudio/Logo_F_9b6e7be5.png',
  heroArchway: '/src/assets/images/hero_mosque_archway_1798136767432.jpg',
  heroTwilight: '/src/assets/images/hero_twilight_mosque_1798136766740.jpg',
  quranBanner: '/src/assets/images/quran_rehal_banner_1798136768218.jpg',
  morningHifz: '/src/assets/images/program_morning_hifz_1798136770266.jpg',
  eveningStudy: '/src/assets/images/program_evening_study_1798136770258.jpg',
  courtyardMosque: '/src/assets/images/gallery_courtyard_mosque_1798136769236.jpg',
  // Real attached photographs of Alhaj Syed Moboshir Ali Multipurpose Islamic Madrasa
  madrasaFront: '/assets/aistudio/image_b13344c2.png',
  madrasaFrontAngle: '/assets/aistudio/madrasa_front_angle.jpg',
  madrasaRoomWater: '/assets/aistudio/madrasa_room_water.jpg',
  madrasaWallWiring: '/assets/aistudio/madrasa_wall_wiring.jpg',
  madrasaTopView: '/assets/aistudio/madrasa_top_view.jpg',
};

export const INSTITUTION = {
  name: {
    bn: 'আলহাজ্ব সৈয়দ মবশ্বির আলী বহুমূখী ইসলামী মাদ্রাসা',
    en: 'Alhaj Syed Moboshir Ali Multipurpose Islamic Madrasa',
  },
  shortName: {
    bn: 'আলহাজ্ব সৈয়দ মবশ্বির আলী বহুমূখী ইসলামী মাদ্রাসা',
    en: 'Alhaj Syed Moboshir Ali Madrasa',
  },
  tagline: {
    bn: 'একটি শিশুর হিফজ শিক্ষা, একটি সুন্দর ভবিষ্যতের পথে।',
    en: 'Nurturing Generations Through Quran, Education & Care',
  },
  location: {
    bn: 'শেখের গাঁও, মৌলভীবাজার, সিলেট বিভাগ, বাংলাদেশ',
    en: 'Shekher Gaon, Moulvibazar, Sylhet, Bangladesh',
  },
  founded: {
    bn: '১লা বৈশাখ ১৪০১ বাংলা · ১৫ এপ্রিল ১৯৯৪ ইংরেজি',
    en: '15 April 1994 (1 Boishakh 1401 BS)',
  },
  stats: {
    students: { bn: '২১ জন', en: '21' },
    teachers: { bn: '২ জন', en: '2' },
    foundedYear: { bn: '১৯৯৪', en: '1994' },
    phaseOneGoal: 1000000,
    phaseOneCollectedBase: 200000,
  },
  contact: {
    phonePlaceholder: {
      bn: '+৮৮০ ১৭XX-XXXXXX (কমিটি কর্তৃক হালনাগাদযোগ্য)',
      en: '+880 17XX-XXXXXX (Pending committee update)',
    },
    email: 'info@syedmoboshiralimadrasa.org',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: ASSETS.heroArchway,
    greeting: {
      bn: 'আসসালামু আলাইকুম',
      en: 'Assalamu Alaikum',
    },
    headline: {
      bn: 'সম্পদকে আল্লাহর পথে ব্যয় করুন এবং বরকত লাভ করুন',
      en: 'Invest in Beneficial Knowledge and Reap Endless Blessings',
    },
    reference: {
      bn: '(হাদিস: সহিহ মুসলিম ২৫৮৮)',
      en: '(Hadith: Sahih Muslim 2588)',
    },
    subtitle: {
      bn: 'কল্যাণমূলক ও লিল্লাহ উদ্যোগে আপনার অংশগ্রহণ দুনিয়া ও আখিরাতে স্থায়ী সদকায়ে জারিয়াহ হয়ে থাকে।',
      en: 'Your dignified participation in Lillah education sustains Quranic learning as a lasting Sadaqah Jariyah.',
    },
  },
  {
    id: 'slide-2',
    image: ASSETS.heroTwilight,
    greeting: {
      bn: 'আলহাজ্ব সৈয়দ মবশ্বির আলী বহুমূখী ইসলামী মাদ্রাসা',
      en: 'Alhaj Syed Moboshir Ali Multipurpose Islamic Madrasa',
    },
    headline: {
      bn: 'তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি, যে কোরআন শিখে এবং শেখায়',
      en: 'The Best Among You Are Those Who Learn and Teach the Quran',
    },
    reference: {
      bn: '(হাদিস: সহিহ বুখারি ৫০২৭)',
      en: '(Hadith: Sahih Bukhari 5027)',
    },
    subtitle: {
      bn: '১৯৯৪ সাল থেকে শেখের গাঁও, মৌলভীবাজারে হিফজুল কোরআন, নৈতিক চরিত্র ও আধুনিক শিক্ষার আলোকবর্তিকা।',
      en: 'Serving Shekher Gaon, Moulvibazar since 1994 with Hifz-ul-Quran, moral grounding, and holistic education.',
    },
  },
  {
    id: 'slide-3',
    image: ASSETS.quranBanner,
    greeting: {
      bn: 'একটি স্থায়ী সদকায়ে জারিয়াহ',
      en: 'A Lasting Legacy of Goodness',
    },
    headline: {
      bn: 'একটি শিশুর হিফজ শিক্ষা, একটি আলোকিত ভবিষ্যতের পথে',
      en: 'One Child’s Quranic Journey Toward a Brighter Future',
    },
    reference: {
      bn: '(লিল্লাহ ও শিক্ষা সহযোগিতা উদ্যোগ)',
      en: '(Lillah Boarding & Education Initiative)',
    },
    subtitle: {
      bn: 'নিরাপদ আবাসন, পুষ্টিকর খাদ্য ও মানসম্মত পাঠদান নিশ্চিত করতে দেশ-বিদেশের শুভানুধ্যায়ীদের নিয়ে আমাদের যৌথ পথচলা।',
      en: 'Building safe residence, nutritious meals, and dignified classrooms together with well-wishers in Bangladesh and abroad.',
    },
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'noorani',
    icon: 'crescent',
    title: {
      bn: 'নূরানী ও নাজেরা শিক্ষা',
      en: 'Noorani & Nazera Education',
    },
    description: {
      bn: 'শিশুদের প্রাথমিক কোরআন শিক্ষা, বিশুদ্ধ উচ্চারণ (তাজবিদ), আরবি-বাংলা-ইংরেজি ভিত্তি ও নৈতিক চরিত্র গঠন।',
      en: 'Foundational Quran recitation with accurate Tajweed, alongside Bangla, English, Math, and early moral upbringing.',
    },
  },
  {
    id: 'hifz',
    icon: 'graduation',
    title: {
      bn: 'হিফজুল কোরআন বিভাগ',
      en: 'Hifz-ul-Quran Department',
    },
    description: {
      bn: 'অভিজ্ঞ হাফেজ শিক্ষকদের নিবিড় তত্ত্বাবধানে সম্পূর্ণ কোরআন হিফজ, নিয়মিত সবক, আমুখতা ও দাওর অনুশীলন।',
      en: 'Structured Quran memorization guided by dedicated Huffaz teachers with daily revision (Sabak & Dawr) in a calm setting.',
    },
  },
  {
    id: 'lillah',
    icon: 'heart',
    title: {
      bn: 'লিল্লাহ বোর্ডিং ও শিক্ষার্থী সেবা',
      en: 'Lillah Boarding & Student Care',
    },
    description: {
      bn: 'লিল্লাহ তহবিলের মাধ্যমে শিক্ষার্থীদের জন্য নিরাপদ আবাসন, প্রতিদিন পুষ্টিকর খাবার, প্রাথমিক স্বাস্থ্যসেবা ও মর্যাদাপূর্ণ পরিবেশ।',
      en: 'Through our Lillah boarding program, students receive dignified residence, wholesome meals, health care, and steady guidance.',
    },
  },
];

export const DEVELOPMENT_PROJECTS: ProjectItem[] = [
  {
    id: 'classroom-renovation',
    title: {
      bn: '১. আধুনিক হিফজ শ্রেণিকক্ষ সংস্কার',
      en: '1. Modern Hifz Classroom Upgrade',
    },
    description: {
      bn: 'ছাদ ও দেয়ালের জরুরি সংস্কার, রং, পর্যাপ্ত আলো-বাতাস, ফ্যান, বসার কার্পেট, কোরআন শরিফের তাক ও পরিচ্ছন্ন মেঝে নিশ্চিতকরণ।',
      en: 'Essential roofing, paint, ventilation, seating carpets, Quran bookshelves, study desks, and bright natural lighting.',
    },
    highlights: {
      bn: ['ছাদ ও দেয়াল সংস্কার ও রং', 'পড়ার ডেস্ক ও কোরআন সেলফ', 'কার্পেট, হোয়াইটবোর্ড ও দেয়ালঘড়ি'],
      en: ['Roofing, damp protection & paint', 'Desks & Quran shelves', 'Prayer carpets, whiteboard & clock'],
    },
    target: 100000,
    collected: 30000,
    image: ASSETS.morningHifz,
  },
  {
    id: 'dormitory-improvement',
    title: {
      bn: '২. উন্নত আবাসন ও ডরমিটরি উন্নয়ন',
      en: '2. Safe Residential Dormitory',
    },
    description: {
      bn: 'বিদ্যমান কক্ষটি স্বাস্থ্যসম্মত ডরমিটরিতে রূপান্তর করে শিক্ষার্থীদের জন্য নিরাপদ ও আরামদায়ক থাকার ব্যবস্থা তৈরি।',
      en: 'Transforming the existing residential hall into a clean, well-ventilated, secure dormitory for boarding students.',
    },
    highlights: {
      bn: ['নিরাপদ ছাদ ও বিদ্যুৎ ব্যবস্থা', 'পর্যাপ্ত বাতাস ও আলো চলাচল', 'পরিচ্ছন্ন ও সুশৃঙ্খল বাসস্থান'],
      en: ['Weatherproof ceiling & safe wiring', 'Cross-ventilation & lighting', 'Orderly & hygienic living layout'],
    },
    target: 200000,
    collected: 45000,
    image: ASSETS.courtyardMosque,
  },
  {
    id: 'beds-furniture',
    title: {
      bn: '৩. বিছানা ও আসবাবপত্র প্রকল্প',
      en: '3. Bedding & Furniture Project',
    },
    description: {
      bn: 'প্রতিটি শিক্ষার্থীর জন্য আলাদা বিছানা, তোশক, বালিশ, মশারি এবং ব্যক্তিগত জিনিসপত্র রাখার আলমারির ব্যবস্থা।',
      en: 'Providing every student with individual bedding, mattress, pillow, mosquito net, and personal storage wardrobe.',
    },
    highlights: {
      bn: ['পৃথক বিছানা, তোশক ও মশারি', 'ব্যক্তিগত কাপড়ের আলমারি', 'শিক্ষকের জন্য ২টি গদি ও ডেস্ক'],
      en: ['Individual bed, mattress & net', 'Personal clothing lockers', 'Teacher seating cushions & desks'],
    },
    target: 150000,
    collected: 50000,
    image: ASSETS.eveningStudy,
  },
  {
    id: 'kitchen-water',
    title: {
      bn: '৪. রান্নাঘর, টয়লেট ও বিশুদ্ধ পানি',
      en: '4. Kitchen, Sanitation & Pure Water',
    },
    description: {
      bn: 'নিরাপদ রান্নাঘর, পরিচ্ছন্ন খাবার ঘর, স্বাস্থ্যসম্মত টয়লেট-গোসলখানা ও বিশুদ্ধ পানীয় জলের স্থায়ী ব্যবস্থা।',
      en: 'Hygienic kitchen & dining space, clean washrooms, and reliable safe drinking water access across the campus.',
    },
    highlights: {
      bn: ['নিরাপদ রান্নাঘর ও ডাইনিং (৳১,০০,০০০)', 'স্বাস্থ্যসম্মত টয়লেট ও পানি (৳১,৫০,০০০)', 'নিয়মিত পুষ্টিকর খাদ্য মান নিয়ন্ত্রণ'],
      en: ['Clean kitchen & dining (BDT 100k)', 'Washrooms & pure water (BDT 150k)', 'Daily hygiene & nutrition standards'],
    },
    target: 250000,
    collected: 35000,
    image: ASSETS.heroArchway,
  },
  {
    id: 'modern-education',
    title: {
      bn: '৫. আধুনিক শিক্ষা উপকরণ ও জরুরি তহবিল',
      en: '5. Learning Resources & Operations Reserve',
    },
    description: {
      bn: 'হিফজের পাশাপাশি বাংলা, ইংরেজি, গণিত, প্রাথমিক কম্পিউটার শিক্ষা, ওয়েবসাইট ও স্বচ্ছ হিসাব ব্যবস্থা এবং জরুরি স্বাস্থ্য-নিরাপত্তা তহবিল।',
      en: 'General subjects (Bangla, English, Math), basic computing, digital transparency platform, first aid, and emergency reserve.',
    },
    highlights: {
      bn: ['শিক্ষা উপকরণ ও কম্পিউটার (৳১,০০,০০০)', 'ওয়েবসাইট ও প্রচারণা (৳৫০,০০০)', 'জরুরি ও স্বাস্থ্যব্যবস্থা (৳১,৫০,০০০)'],
      en: ['Books & computer basics (BDT 100k)', 'Website & outreach (BDT 50k)', 'Health & contingency (BDT 150k)'],
    },
    target: 300000,
    collected: 40000,
    image: ASSETS.quranBanner,
  },
];

export const LILLAH_FUNDS: FundItem[] = [
  {
    id: 'lillah-sponsor',
    title: {
      bn: 'শিক্ষার্থীর শিক্ষা-দায়িত্ব (লিল্লাহ)',
      en: 'Student Education Partnership (Lillah)',
    },
    amountLabel: { bn: '৳৩,০০০ / মাস', en: 'BDT 3,000 / mo' },
    suggestedAmount: 3000,
    frequency: { bn: 'মাসিক অংশীদারিত্ব', en: 'Monthly partnership' },
    description: {
      bn: 'একজন শিক্ষার্থীর মাসিক হিফজ শিক্ষা, পুষ্টিকর খাবার ও আবাসন ব্যয়ে অংশ নিয়ে এই স্থায়ী কল্যাণের অংশীদার হোন।',
      en: 'Partner in one student’s monthly Quranic education, wholesome meals, and dignified boarding.',
    },
  },
  {
    id: 'monthly-meal',
    title: {
      bn: 'মাসিক মেহমানদারি ও খাদ্য তহবিল',
      en: 'Monthly Meal & Nutrition Fund',
    },
    amountLabel: { bn: '৳১,০০০ / মাস', en: 'BDT 1,000 / mo' },
    suggestedAmount: 1000,
    frequency: { bn: 'মাসিক / এককালীন', en: 'Monthly or one-time' },
    description: {
      bn: 'শিক্ষার্থীদের প্রতিদিন তিন বেলা পুষ্টিকর ও স্বাস্থ্যসম্মত খাবার নিশ্চিত করতে নিয়মিত লিল্লাহ সহযোগিতা।',
      en: 'Sustain three nutritious, balanced daily meals for students residing on campus.',
    },
  },
  {
    id: 'education-materials',
    title: {
      bn: 'কোরআন ও শিক্ষা উপকরণ তহবিল',
      en: 'Quran & Learning Materials Fund',
    },
    amountLabel: { bn: '৳৫০০ / মাস', en: 'BDT 500 / mo' },
    suggestedAmount: 500,
    frequency: { bn: 'মাসিক / এককালীন', en: 'Monthly or one-time' },
    description: {
      bn: 'পবিত্র কোরআন শরিফ, বই, খাতা, কলম, রেহাল এবং বাংলা-ইংরেজি-গণিত শিক্ষার প্রয়োজনীয় উপকরণ সরবরাহে।',
      en: 'Provide Holy Quran copies, rehals, textbooks, notebooks, and general study tools.',
    },
  },
  {
    id: 'campus-upgrade',
    title: {
      bn: 'ভবন, ছাদ ও আবাসন উন্নয়ন',
      en: 'Campus & Facility Improvement',
    },
    amountLabel: { bn: 'এককালীন', en: 'One-time' },
    suggestedAmount: 5000,
    frequency: { bn: 'সদকায়ে জারিয়াহ', en: 'Sadaqah Jariyah' },
    description: {
      bn: 'শ্রেণিকক্ষের ছাদ সংস্কার, কার্পেট, ডেস্ক, সেলফ, বিছানা, টয়লেট ও বিশুদ্ধ পানির স্থায়ী অবকাঠামো উন্নয়নে।',
      en: 'Support lasting classroom roofing, carpets, Quran shelves, beds, washrooms, and clean water.',
    },
  },
  {
    id: 'general-sadaqah',
    title: {
      bn: 'সাধারণ লিল্লাহ ও সদকায়ে জারিয়াহ',
      en: 'General Lillah & Sadaqah Jariyah',
    },
    amountLabel: { bn: 'যেকোনো পরিমাণ', en: 'Any amount' },
    suggestedAmount: 1000,
    frequency: { bn: 'যেকোনো সময়', en: 'Flexible' },
    description: {
      bn: 'আপনার সামর্থ্য অনুযায়ী যেকোনো পরিমাণ লিল্লাহ সহযোগিতা প্রতিষ্ঠানের নিয়মিত পরিচালনা ও কল্যাণে ব্যবহৃত হয়।',
      en: 'Flexible contribution directed to urgent academic, teacher welfare, and campus priorities.',
    },
  },
  {
    id: 'zakat',
    title: {
      bn: 'যাকাত তহবিল (পৃথক হিসাব)',
      en: 'Zakat Fund (Dedicated Account)',
    },
    amountLabel: { bn: 'পৃথক হিসাব', en: 'Ring-fenced' },
    suggestedAmount: 5000,
    frequency: { bn: 'শরীয়াহসম্মত খাতে ব্যয়িত', en: 'Shariah-compliant use' },
    description: {
      bn: 'যাকাতের অর্থ সাধারণ লিল্লাহ তহবিল থেকে সম্পূর্ণ আলাদা রাখা হয় এবং আলেম-ওলামার পরামর্শ অনুযায়ী কেবল যাকাতযোগ্য খাতেই ব্যয় করা হয়।',
      en: 'Kept strictly separate from general funds and disbursed exclusively to eligible needs under scholarly guidance.',
      },
    isSeparateAccount: true,
  },
];

export const URGENT_NEEDS = [
  { bn: 'বসার জন্য মানসম্মত কার্পেট', en: 'Quality classroom seating carpets', qty: { bn: 'প্রয়োজন অনুযায়ী', en: 'As needed' } },
  { bn: 'পড়ার ও শিক্ষকের ডেস্ক', en: 'Study & teacher desks', qty: { bn: '২টি', en: '2 units' } },
  { bn: 'কোরআন শরিফ রাখার স্টিল বা কাঠের সেলফ', en: 'Steel or wooden Quran shelves', qty: { bn: 'প্রয়োজন অনুযায়ী', en: 'As needed' } },
  { bn: 'শিক্ষকের বসার জন্য গদি', en: 'Teacher seating cushions', qty: { bn: '২টি', en: '2 units' } },
  { bn: 'দেয়াল সংস্কার ও রং (Paint)', en: 'Wall restoration & paint', qty: { bn: 'প্রয়োজন অনুযায়ী', en: 'As needed' } },
];

export const DAILY_PROGRAMS: DailyProgram[] = [
  {
    id: 'morning',
    time: {
      bn: 'সকাল ৫:৩০ থেকে সকাল ১০:০০ পর্যন্ত',
      en: '5:30 AM to 10:00 AM',
    },
    title: {
      bn: 'কোরআন হিফজ ও তাজবিদ আসর',
      en: 'Morning Hifz & Tajweed Session',
    },
    subtitle: {
      bn: 'ফজরের পর নতুন সবক, বিশুদ্ধ উচ্চারণ অনুশীলন ও নূরানী পাঠদান।',
      en: 'Post-Fajr new memorization lessons, Tajweed refinement, and foundational Noorani study.',
    },
    image: ASSETS.morningHifz,
  },
  {
    id: 'evening',
    time: {
      bn: 'বিকেল ৫:৩০ থেকে রাত ৯:৩০ পর্যন্ত',
      en: '5:30 PM to 9:30 PM',
    },
    title: {
      bn: 'দাওর, নৈতিক শিক্ষা ও সাধারণ পাঠ',
      en: 'Revision, Ethics & Evening Study',
    },
    subtitle: {
      bn: 'মাগরিবের পর পুরোনো পাঠ পুনরাবৃত্তি, বাংলা-ইংরেজি-গণিত ও আদব-আখলাক চর্চা।',
      en: 'Post-Maghrib Quran revision, Bangla-English-Math fundamentals, and character nurturing.',
    },
    image: ASSETS.eveningStudy,
  },
];

export const FIVE_PILLARS: PillarOfIslam[] = [
  {
    id: 'kalima',
    title: { bn: 'কালিমা', en: 'Shahadah' },
    arabic: 'الشهادة',
    summary: {
      bn: 'একত্ববাদের সাক্ষ্য — আল্লাহ ছাড়া কোনো উপাস্য নেই এবং হযরত মুহাম্মদ (সা.) তাঁর রাসূল।',
      en: 'The declaration of faith affirming the oneness of Allah and the prophethood of Muhammad (PBUH).',
    },
  },
  {
    id: 'namaz',
    title: { bn: 'নামাজ', en: 'Salah' },
    arabic: 'الصلاة',
    summary: {
      bn: 'দিনে পাঁচ ওয়াক্ত সালাত আদায় — যা মুমিনের আত্মিক প্রশান্তি ও শৃঙ্খলার ভিত্তি।',
      en: 'Five daily prayers nurturing spiritual discipline, gratitude, and direct connection with Allah.',
    },
  },
  {
    id: 'zakat',
    title: { bn: 'যাকাত', en: 'Zakah' },
    arabic: 'الزكاة',
    summary: {
      bn: 'সামর্থ্যবানদের সম্পদের নির্ধারিত অংশ কল্যাণ ও অধিকারী মানুষের জন্য ব্যয় করা।',
      en: 'Purifying wealth through an annual prescribed share dedicated to dignified community uplift.',
    },
  },
  {
    id: 'roza',
    title: { bn: 'রোজা', en: 'Sawm' },
    arabic: 'الصوم',
    summary: {
      bn: 'পবিত্র রমজান মাসে সিয়াম সাধনা — সংযম, সহমর্মিতা ও তাকওয়া অর্জনের মাধ্যম।',
      en: 'Fasting in Ramadan to cultivate self-restraint, empathy, and heightened awareness of Allah.',
    },
  },
  {
    id: 'hajj',
    title: { bn: 'হজ', en: 'Hajj' },
    arabic: 'الحج',
    summary: {
      bn: 'সামর্থ্যবানদের জন্য জীবনে একবার পবিত্র কাবা শরিফ জিয়ারত ও হজ পালন।',
      en: 'The sacred pilgrimage to Makkah once in a lifetime for those physically and financially able.',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'real-1',
    title: { bn: 'মাদ্রাসার সম্মুখ দিক ও সাইনবোর্ড', en: 'Madrasa Front Facade & Signboard' },
    caption: {
      bn: 'আলহাজ্ব সৈয়দ মবশ্বির আলী বহুমূখী ইসলামী মাদ্রাসা — শেখের গাঁও, মৌলভীবাজার (স্থাপিত: ১৫ এপ্রিল ১৯৯৪)।',
      en: 'Front facade of Alhaj Syed Moboshir Ali Multipurpose Islamic Madrasa, Shekher Gaon, Moulvibazar (Est. 15 April 1994).',
    },
    category: 'campus',
    image: ASSETS.madrasaFront,
    tall: true,
  },
  {
    id: 'real-2',
    title: { bn: 'মাদ্রাসার সম্মুখ দৃশ্য (পার্শ্ব কোণ)', en: 'Front Exterior (Side Angle)' },
    caption: {
      bn: 'প্রতিষ্ঠানের বর্তমান মূল ভবনের প্রবেশদ্বার ও স্থাপনার অংশ।',
      en: 'Side view of the existing madrasa entrance and main signboard.',
    },
    category: 'campus',
    image: ASSETS.madrasaFrontAngle,
  },
  {
    id: 'real-3',
    title: { bn: 'কক্ষের ভেতরে বৃষ্টির পানি জমা', en: 'Rainwater Inside Unroofed Hall' },
    caption: {
      bn: 'ছাদ না থাকায় বৃষ্টির পানি জমে থাকে — প্রথম পর্যায়ে ছাদ ও মেঝে সংস্কার অগ্রাধিকার।',
      en: 'Rainwater collects inside the unroofed hall, underscoring roofing as our Phase-1 priority.',
    },
    category: 'campus',
    image: ASSETS.madrasaRoomWater,
  },
  {
    id: 'real-4',
    title: { bn: 'ওপর থেকে কক্ষের দৃশ্য', en: 'Overhead View of Existing Hall' },
    caption: {
      bn: 'বিদ্যমান কক্ষটি সংস্কার করে নিরাপদ ও স্বাস্থ্যসম্মত হিফজ শ্রেণিকক্ষ ও ডরমিটরি গড়ার পরিকল্পনা।',
      en: 'Overhead view of the hall slated for safe roofing and classroom restoration.',
    },
    category: 'campus',
    image: ASSETS.madrasaTopView,
    tall: true,
  },
  {
    id: 'real-5',
    title: { bn: 'দেয়াল, জানালা ও বিদ্যুৎ সংযোগ', en: 'Walls, Windows & Electrical Line' },
    caption: {
      bn: 'দেয়ালের দাগ দূর করে রং, নিরাপদ বিদ্যুৎ সংযোগ ও জানালা সংস্কারের পরিকল্পনা রয়েছে।',
      en: 'Interior walls, windows, and wiring scheduled for repainting and safety upgrades.',
    },
    category: 'campus',
    image: ASSETS.madrasaWallWiring,
  },
  {
    id: 'gal-2',
    title: { bn: 'আদর্শ হিফজ শ্রেণিকক্ষের পরিকল্পনা', en: 'Envisioned Hifz Classroom' },
    caption: {
      bn: 'সকালের স্নিগ্ধ আলোয় রেহালে পবিত্র কোরআন তিলাওয়াত ও হিফজ চর্চার লক্ষ্যমাত্রা।',
      en: 'The bright, serene Hifz classroom environment planned through Phase-1 upgrades.',
    },
    category: 'study',
    image: ASSETS.morningHifz,
  },
  {
    id: 'gal-3',
    title: { bn: 'সান্ধ্যকালীন অধ্যয়ন ও লাইব্রেরি', en: 'Evening Study & Library Vision' },
    caption: {
      bn: 'কোরআন ও হাদিসের পাশাপাশি বাংলা, ইংরেজি, গণিত ও নৈতিক গ্রন্থের সমাহার।',
      en: 'Pairing Islamic classics with modern Bangla, English, and mathematics study.',
    },
    category: 'study',
    image: ASSETS.eveningStudy,
  },
  {
    id: 'gal-1',
    title: { bn: 'ইবাদতের আঙিনা ও স্থাপত্য', en: 'Mosque Courtyard & Architecture' },
    caption: {
      bn: 'শান্ত, পরিচ্ছন্ন ও আলোকিত পরিবেশে ইবাদত ও কোরআন চর্চার আদর্শ প্রেরণা।',
      en: 'Timeless architectural harmony inspiring quiet reflection and study.',
    },
    category: 'architecture',
    image: ASSETS.courtyardMosque,
  },
  {
    id: 'gal-4',
    title: { bn: 'প্রাচীন মসজিদের খিলান ও নকশা', en: 'Heritage Arches & Warm Light' },
    caption: {
      bn: 'ইসলামী ঐতিহ্যের সৌন্দর্য ও জ্ঞানচর্চার শান্ত আবহ।',
      en: 'Classic sunlit colonnades evoking centuries of sacred scholarship.',
    },
    category: 'architecture',
    image: ASSETS.heroArchway,
  },
];

export const STATS_ITEMS = [
  {
    id: 'students',
    icon: 'book' as const,
    value: { bn: '২১', en: '21' },
    label: { bn: 'শিক্ষার্থী', en: 'Students' },
  },
  {
    id: 'teachers',
    icon: 'teacher' as const,
    value: { bn: '২', en: '2' },
    label: { bn: 'অভিজ্ঞ শিক্ষক', en: 'Dedicated Teachers' },
  },
  {
    id: 'experience',
    icon: 'award' as const,
    value: { bn: '৩০+', en: '30+' },
    label: { bn: 'বছরের ঐতিহ্য (১৯৯৪ থেকে)', en: 'Years of Heritage' },
  },
  {
    id: 'committee',
    icon: 'committee' as const,
    value: { bn: '৩–৫', en: '3–5' },
    label: { bn: 'পরিচালনা ও তত্ত্বাবধায়ক', en: 'Committee Members' },
  },
];

export const NOTICE_ITEMS = [
  {
    id: 'notice-1',
    date: { bn: '২০ ডিসেম্বর, ২০২৬', en: '20 December 2026' },
    title: {
      bn: 'নিয়মিত কোরআন হিফজ ও নূরানী পাঠদান কার্যক্রম',
      en: 'Ongoing Hifz & Noorani Academic Sessions',
    },
    body: {
      bn: 'বর্তমানে ২১ জন শিক্ষার্থী ও ২ জন নিবেদিতপ্রাণ শিক্ষকের তত্ত্বাবধানে সকাল ও সান্ধ্যকালীন হিফজ, তাজবিদ ও প্রাথমিক সাধারণ শিক্ষা সুশৃঙ্খলভাবে পরিচালিত হচ্ছে।',
      en: 'Daily morning and evening classes in Hifz-ul-Quran, Tajweed, and foundational literacy continue smoothly for 21 students under 2 dedicated teachers.',
    },
    highlights: { bn: [] as string[], en: [] as string[] },
  },
  {
    id: 'notice-2',
    date: { bn: '১৫ ডিসেম্বর, ২০২৬', en: '15 December 2026' },
    title: {
      bn: 'প্রথম পর্যায়ের ছাদ ও শ্রেণিকক্ষ সংস্কার উদ্যোগ — অংশগ্রহণের আহ্বান',
      en: 'Phase-1 Roofing & Classroom Upgrade Initiative',
    },
    body: {
      bn: 'আসসালামু আলাইকুম ওয়ারাহমাতুল্লাহ। প্রতিষ্ঠানের বিদ্যমান দুটি বড় কক্ষকে নিরাপদ ও স্বাস্থ্যসম্মত শ্রেণিকক্ষ এবং ডরমিটরিতে রূপান্তরের লক্ষ্যে প্রাথমিক কর্মপরিকল্পনা গ্রহণ করা হয়েছে।',
      en: 'Assalamu Alaikum. A practical Phase-1 restoration plan has been finalized to upgrade our two existing halls into a secure classroom and hygienic dormitory.',
    },
    highlights: {
      bn: [
        'ছাদ সুরক্ষা, দেয়াল সংস্কার ও রং (Paint)।',
        'বসার কার্পেট, ২টি ডেস্ক, কোরআন শরিফ রাখার সেলফ ও শিক্ষকের ২টি গদি।',
        'নিরাপদ বিদ্যুৎ, বিশুদ্ধ পানি ও উন্নত আবাসন ব্যবস্থা।',
      ],
      en: [
        'Roof protection, wall restoration, and repainting.',
        'Prayer carpets, 2 desks, Quran bookshelves, and 2 teacher cushions.',
        'Safe wiring, clean water access, and improved student bedding.',
      ],
    },
  },
  {
    id: 'notice-3',
    date: { bn: '০৫ ডিসেম্বর, ২০২৬', en: '5 December 2026' },
    title: {
      bn: 'স্বচ্ছ হিসাব ও পৃথক যাকাত তহবিল নীতিমালা',
      en: 'Financial Transparency & Separate Zakat Policy',
    },
    body: {
      bn: 'মাদ্রাসার নামে পৃথক ব্যাংক হিসাব, লিখিত রসিদ ও মাসিক আয়-ব্যয় প্রতিবেদন প্রকাশের পাশাপাশি যাকাত ও সাধারণ লিল্লাহ তহবিল সম্পূর্ণ আলাদাভাবে পরিচালনা করা হবে।',
      en: 'Every contribution receives a numbered receipt, monthly income-expense reports will be published, and Zakat funds remain strictly separate from general Lillah accounts.',
    },
    highlights: { bn: [] as string[], en: [] as string[] },
  },
];

export const TEACHERS_STUDENTS_DATA = {
  teachers: [
    {
      role: { bn: 'প্রধান হিফজ শিক্ষক (হাফেজ ও ক্বারী)', en: 'Lead Hifz Teacher (Hafiz & Qari)' },
      responsibility: {
        bn: 'নতুন সবক গ্রহণ, বিশুদ্ধ তাজবিদ, আমুখতা ও দাওর তত্ত্বাবধান এবং শিক্ষার্থীদের দৈনন্দিন শৃঙ্খলা পরিচালনা।',
        en: 'Guides daily new memorization (Sabak), Tajweed precision, revision cycles (Dawr), and student discipline.',
      },
    },
    {
      role: { bn: 'সহকারী শিক্ষক (নূরানী ও সাধারণ শিক্ষা)', en: 'Assistant Teacher (Noorani & General Studies)' },
      responsibility: {
        bn: 'নূরানী ও নাজেরা পাঠদান, বাংলা-ইংরেজি-গণিতের প্রাথমিক ভিত্তি এবং নৈতিক চরিত্র ও আদব-আখলাক গঠন।',
        en: 'Leads Noorani & Nazera classes, foundational Bangla-English-Math, and daily moral upbringing.',
      },
    },
  ],
  studentGroups: [
    {
      count: { bn: 'নূরানী ও নাজেরা শাখা', en: 'Noorani & Nazera Division' },
      detail: {
        bn: 'প্রাথমিক আরবি বর্ণমালা, সঠিক উচ্চারণ (তাজবিদ), দেখে কোরআন তিলাওয়াত ও বাংলা-ইংরেজি-গণিতের ভিত্তি।',
        en: 'Foundational Arabic literacy, proper pronunciation (Tajweed), fluent reading, and early core subjects.',
      },
    },
    {
      count: { bn: 'হিফজুল কোরআন শাখা', en: 'Hifz-ul-Quran Division' },
      detail: {
        bn: 'নিবিড় তত্ত্বাবধানে পবিত্র কোরআন মুখস্থকরণ, নিয়মিত পুনরাবৃত্তি এবং লিল্লাহ বোর্ডিংয়ের মাধ্যমে নিরাপদ আবাসন ও পুষ্টিকর খাবার।',
        en: 'Full Quran memorization with steady revision, supported by dignified Lillah residence and wholesome meals.',
      },
    },
  ],
  privacyNote: {
    bn: 'শিশুদের আত্মমর্যাদা ও ব্যক্তিগত গোপনীয়তা রক্ষার্থে অভিভাবকের লিখিত সম্মতি ছাড়া কোনো শিক্ষার্থীর নাম, ছবি বা ব্যক্তিগত তথ্য প্রকাশ করা হয় না।',
    en: 'To protect student dignity and privacy, no child’s name, photograph, or personal details are shared without written guardian consent.',
  },
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    title: {
      bn: 'প্রথম পর্যায়ের শ্রেণিকক্ষ ও আবাসন উন্নয়ন পরিকল্পনা চূড়ান্ত',
      en: 'Phase-1 Classroom & Dormitory Upgrade Plan Finalized',
    },
    date: { bn: '২০ ডিসেম্বর, ২০২৬', en: '20 December 2026' },
    summary: {
      bn: 'বিদ্যমান দুটি বড় কক্ষের সংস্কার, ছাদ সুরক্ষা ও বসার ব্যবস্থার ওপর অগ্রাধিকার দিয়ে প্রাথমিক ৳১০ লাখের কর্মপরিকল্পনা।',
      en: 'Prioritizing roof protection, paint, carpets, and comfortable boarding within the initial BDT 1,000,000 roadmap.',
    },
    body: {
      bn: 'নতুন বড় ভবন নির্মাণের আগে বিদ্যমান দুটি বড় কক্ষকে আধুনিক হিফজ শ্রেণিকক্ষ ও স্বাস্থ্যসম্মত ডরমিটরিতে রূপান্তরের সিদ্ধান্ত নেওয়া হয়েছে। এর মধ্যে কার্পেট, ২টি ডেস্ক, কোরআন শরিফ রাখার সেলফ, শিক্ষকের গদি ও দেয়াল রং করার কাজ অগ্রাধিকার পাবে।',
      en: 'Before constructing a larger new building, priority is given to upgrading the two existing spacious halls into a bright Hifz classroom and a hygienic residential dormitory—starting with roofing protection, seating carpets, desks, Quran shelves, and interior paint.',
    },
    image: ASSETS.morningHifz,
  },
  {
    id: 'news-2',
    title: {
      bn: 'স্বচ্ছ হিসাব ও মাসিক প্রতিবেদন প্রকাশের অঙ্গীকার',
      en: 'Commitment to Separate Accounting & Monthly Reporting',
    },
    date: { bn: '১২ ডিসেম্বর, ২০২৬', en: '12 December 2026' },
    summary: {
      bn: 'প্রতিটি লিল্লাহ ও যাকাত অংশগ্রহণ আলাদাভাবে সংরক্ষণ এবং প্রতি মাসে আয়-ব্যয়ের বিবরণ প্রকাশের উদ্যোগ।',
      en: 'Establishing dedicated accounts separating Zakat from general Lillah funds with transparent monthly reporting.',
    },
    body: {
      bn: 'শুভানুধ্যায়ীদের আস্থা আমাদের সবচেয়ে বড় সম্পদ। তাই প্রতিষ্ঠানের নামে পৃথক ব্যাংক হিসাব, ৩–৫ সদস্যের পরিচালনা কমিটি, প্রতিটি অংশগ্রহণের লিখিত রসিদ এবং যাকাত ও সাধারণ লিল্লাহ তহবিলের আলাদা হিসাব সংরক্ষণের নীতিমালা নেওয়া হয়েছে।',
      en: 'Trust is the cornerstone of sustainable community stewardship. Our governance roadmap introduces a dedicated institutional bank account, a 3–5 member management committee, written receipts for every contribution, and strict separation of Zakat and general Lillah accounts.',
    },
    image: ASSETS.eveningStudy,
  },
  {
    id: 'news-3',
    title: {
      bn: 'নতুন বছরে নূরানী ও হিফজ বিভাগে সুশৃঙ্খল পাঠ্যক্রম',
      en: 'Structured Academic Routine for Noorani & Hifz Students',
    },
    date: { bn: '০৫ ডিসেম্বর, ২০২৬', en: '5 December 2026' },
    summary: {
      bn: 'কোরআন হিফজের পাশাপাশি বাংলা, ইংরেজি, গণিত ও নৈতিক শিক্ষা সমন্বয়ে শিক্ষার্থীদের পূর্ণাঙ্গ বিকাশ।',
      en: 'Balancing daily Quran memorization with foundational Bangla, English, mathematics, and moral character.',
    },
    body: {
      bn: 'বর্তমানে আমাদের ২১ জন শিক্ষার্থী ও ২ জন নিবেদিতপ্রাণ শিক্ষকের মাধ্যমে নিয়মিত পাঠদান চলছে। ধাপে ধাপে হিফজের পাশাপাশি সাধারণ শিক্ষা ও প্রাথমিক কম্পিউটার জ্ঞান যুক্ত করার পরিকল্পনা রয়েছে।',
      en: 'With 21 enrolled students guided by 2 dedicated teachers, our daily schedule nurtures both heartfelt Quran memorization and essential general literacy and character.',
    },
    image: ASSETS.quranBanner,
  },
];

export const PHASE_ONE_BUDGET = [
  { item: { bn: 'শ্রেণিকক্ষ সংস্কার (ছাদ, রং, আলো-বাতাস)', en: 'Classroom renovation (roof, paint, lighting)' }, amount: 100000 },
  { item: { bn: 'ডরমিটরি উন্নয়ন', en: 'Dormitory upgrade' }, amount: 200000 },
  { item: { bn: 'বিছানা ও আসবাবপত্র', en: 'Bedding & furniture' }, amount: 150000 },
  { item: { bn: 'রান্নাঘর ও খাবারের ব্যবস্থা', en: 'Kitchen & dining setup' }, amount: 100000 },
  { item: { bn: 'টয়লেট ও বিশুদ্ধ পানির ব্যবস্থা', en: 'Sanitation & safe water' }, amount: 150000 },
  { item: { bn: 'শিক্ষা উপকরণ ও প্রাথমিক কম্পিউটার', en: 'Learning tools & basic computer' }, amount: 100000 },
  { item: { bn: 'ওয়েবসাইট ও ডিজিটাল প্রচারণা', en: 'Website & outreach' }, amount: 50000 },
  { item: { bn: 'জরুরি ও অন্যান্য খরচ', en: 'Contingency & other essentials' }, amount: 150000 },
];

export const MONTHLY_MODEL = [
  { group: { bn: 'যুক্তরাজ্য ও প্রবাসী শুভানুধ্যায়ী', en: 'UK & Diaspora Well-wishers' }, count: 10, perPerson: 3000, total: 30000 },
  { group: { bn: 'বাংলাদেশের শুভানুধ্যায়ী', en: 'Bangladesh Supporters' }, count: 20, perPerson: 1000, total: 20000 },
  { group: { bn: 'স্থানীয় ব্যবসায়ী ও অংশীদার', en: 'Local Business Partners' }, count: 5, perPerson: 2000, total: 10000 },
  { group: { bn: 'অন্যান্য নিয়মিত লিল্লাহ সদস্য', en: 'Other Monthly Lillah Members' }, count: 20, perPerson: 500, total: 10000 },
];

export const ROADMAP_90_DAYS = [
  {
    days: { bn: 'দিন ১–১৫', en: 'Days 1–15' },
    phase: { bn: 'তথ্য সংগ্রহ', en: 'Documentation' },
    points: {
      bn: ['প্রতিষ্ঠানের বর্তমান ছবি ও ভিডিও সংরক্ষণ', '২১ জন শিক্ষার্থী ও ২ জন শিক্ষকের বিস্তারিত যাচাই', 'মাসিক খাবার ও প্রয়োজনীয় খরচের হিসাব তৈরি'],
      en: ['Document current rooms & infrastructure', 'Confirm details for 21 students & 2 teachers', 'Compile actual monthly food & utility costs'],
    },
  },
  {
    days: { bn: 'দিন ১৬–৩০', en: 'Days 16–30' },
    phase: { bn: 'পরিকল্পনা ও কমিটি', en: 'Planning & Committee' },
    points: {
      bn: ['পরিবারের সদস্যদের সভা ও ৩–৫ জনের পরিচালনা কমিটি গঠন', 'প্রাথমিক বাজেট চূড়ান্তকরণ', 'পৃথক ব্যাংক হিসাব ও আইনগত বিষয় যাচাই'],
      en: ['Form 3–5 member management committee', 'Finalize Phase-1 renovation budget', 'Verify bank account & registration requirements'],
    },
  },
  {
    days: { bn: 'দিন ৩১–৪৫', en: 'Days 31–45' },
    phase: { bn: 'ডিজিটাল প্রস্তুতি', en: 'Digital Launch' },
    points: {
      bn: ['অফিসিয়াল ওয়েবসাইট ও ফেসবুক পেজ চালু', 'লিল্লাহ অংশগ্রহণ ও রসিদ প্রক্রিয়া চালু', 'পরিচিত প্রবাসী শুভানুধ্যায়ীদের কাছে পরিকল্পনা পৌঁছানো'],
      en: ['Launch official bilingual website & Facebook page', 'Activate transparent Lillah receipt process', 'Share proposal respectfully with diaspora networks'],
    },
  },
  {
    days: { bn: 'দিন ৪৬–৬০', en: 'Days 46–60' },
    phase: { bn: 'সচেতনতা ও অংশীদারিত্ব', en: 'Community Outreach' },
    points: {
      bn: ['মাসিক শিক্ষার্থী শিক্ষা-দায়িত্ব কার্যক্রম চালু', 'স্থানীয় ব্যবসায়ীদের সাথে সরাসরি যোগাযোগ', 'পরিবারের প্রবীণদের নিয়ে সংক্ষিপ্ত পরিচিতি ভিডিও'],
      en: ['Begin monthly education partnership program', 'Engage local business community', 'Record a brief 2–3 minute legacy video'],
    },
  },
  {
    days: { bn: 'দিন ৬১–৯০', en: 'Days 61–90' },
    phase: { bn: 'সংস্কার ও প্রতিবেদন', en: 'Execution & Report' },
    points: {
      bn: ['জরুরি ছাদ, রং, কার্পেট, ডেস্ক, সেলফ ও গদির কাজ শুরু', 'বিছানা, আসবাবপত্র ও বিশুদ্ধ পানির ব্যবস্থা উন্নয়ন', 'প্রথম মাসিক আয়-ব্যয় প্রতিবেদন প্রকাশ'],
      en: ['Complete urgent roofing, paint, carpets & shelves', 'Procure beds, lockers & clean water setup', 'Publish first monthly financial statement'],
    },
  },
];

export const ABOUT_CONTENT = {
  introGoal: {
    heading: {
      bn: '১. ভূমিকা ও প্রকল্পের লক্ষ্য',
      en: '1. Introduction & Project Goal',
    },
    lead: {
      bn: 'পরিবারের প্রয়াত প্রধান ব্যক্তির স্মৃতিতে তাঁর সন্তানেরা যে হিফজ মাদ্রাসাটি প্রতিষ্ঠা করেছেন, সেটি আজ শিক্ষার্থীদের আশ্রয় ও শিক্ষার কেন্দ্র। এই প্রস্তাবনার উদ্দেশ্য হলো প্রতিষ্ঠানটিকে ধাপে ধাপে একটি আধুনিক, স্বচ্ছ ও কমিউনিটি-সমর্থিত এতিম হিফজ মাদ্রাসা হিসেবে গড়ে তোলা।',
      en: 'Founded by the children of the late family patriarch in his cherished memory, this Hifz madrasa today serves as a sanctuary of shelter and sacred education for students. The aim of this initiative is to gradually build the institution into a modern, transparent, and community-supported orphan Hifz madrasa.',
    },
    coreGoalLabel: {
      bn: 'মূল লক্ষ্য:',
      en: 'Core Goal:',
    },
    coreGoalText: {
      bn: 'এতিম শিশুদের জন্য নিরাপদ আবাসন, মানসম্মত হিফজ ও সাধারণ শিক্ষা, পুষ্টিকর খাবার এবং সুস্থ পরিবেশ নিশ্চিত করা। একই সঙ্গে একটি স্থায়ী অর্থায়ন ব্যবস্থা তৈরি করা, যাতে প্রতিষ্ঠানের কার্যক্রম কোনো একজন পরিবার-সদস্যের ব্যক্তিগত আর্থিক অবস্থার ওপর নির্ভর না করে।',
      en: 'To ensure safe residence, quality Hifz and general education, nutritious meals, and a healthy environment for orphan children — while establishing a sustainable funding system so the madrasa’s operations never depend on the personal financial condition of any single family member.',
    },
    closing: {
      bn: 'অর্থাৎ দেশ-বিদেশের মানুষ নিয়মিত অল্প অল্প অনুদান দিয়ে এতিম শিক্ষার্থীদের পড়াশোনা, খাবার, থাকা ও অন্যান্য খরচে অংশ নেবেন।',
      en: 'In short, well-wishers at home and abroad will participate together through regular modest contributions to cover the education, meals, accommodation, and essential care of orphan students.',
    },
  },
  history: {
    bn: [
      'ঐতিহ্যবাহী মৌলভীবাজার জেলার শেখের গাঁও গ্রামে অবস্থিত আলহাজ্ব সৈয়দ মবশ্বির আলী বহুমূখী ইসলামী মাদ্রাসা একটি মর্যাদাপূর্ণ দ্বীনি ও কল্যাণমূলক শিক্ষা প্রতিষ্ঠান। পরিবারের প্রয়াত প্রধান ব্যক্তির স্মৃতিকে চিরস্মরণীয় করে রাখতে ও মানুষের মাঝে পবিত্র কোরআনের আলো ছড়িয়ে দিতে তাঁর সন্তানদের উদ্যোগে ১লা বৈশাখ ১৪০১ বাংলা (১৫ এপ্রিল ১৯৯৪ ইংরেজি) তারিখে প্রতিষ্ঠানটি প্রতিষ্ঠিত হয়।',
      'মসজিদে নববীর “সুফফা” থেকে শুরু হওয়া ইসলামী শিক্ষার শাশ্বত ধারা অনুসরণ করে এই প্রতিষ্ঠানটি দীর্ঘ তিন দশকেরও বেশি সময় ধরে এলাকার শিশুদের কোরআন হিফজ, বিশুদ্ধ তাজবিদ ও নৈতিক চরিত্র গঠনে নীরবে কাজ করে যাচ্ছে। বর্তমানে এখানে ২১ জন শিক্ষার্থী ও ২ জন নিবেদিতপ্রাণ শিক্ষক রয়েছেন।',
      'সময়ের সাথে তাল মিলিয়ে প্রতিষ্ঠানটিকে ধাপে ধাপে একটি আধুনিক, স্বচ্ছ এবং কমিউনিটি-সমর্থিত দ্বীনি শিক্ষাকেন্দ্রে রূপান্তর করাই আমাদের লক্ষ্য—যাতে কোনো একক পরিবার-সদস্যের ওপর নির্ভর না করে দেশ-বিদেশের শুভানুধ্যায়ীদের সম্মিলিত লিল্লাহ সহযোগিতায় এটি একটি স্থায়ী জনকল্যাণমূলক প্রতিষ্ঠানে পরিণত হয়।',
    ],
    en: [
      'Nestled in Shekher Gaon, Moulvibazar in the Sylhet division of Bangladesh, Alhaj Syed Moboshir Ali Multipurpose Islamic Madrasa is a dignified center of Quranic learning and community welfare. Founded on 15 April 1994 (1 Boishakh 1401 BS) by the children of the late family patriarch in his cherished memory, the institution has served as a sanctuary of knowledge and moral guidance for over three decades.',
      'Inspired by the timeless tradition of Suffah at Masjid an-Nabawi, our mission centers on accurate Tajweed, Hifz-ul-Quran, and upright character. Today, 21 residential students learn under the attentive care of 2 dedicated teachers across two spacious halls.',
      'Our long-term vision is to transition the madrasa into a transparent, modern, community-sustained educational trust—freeing its continuity from reliance on any single individual and welcoming respectful Lillah participation from well-wishers in Bangladesh and abroad.',
    ],
  },
  vision: {
    bn: 'কোরআন ও সহিহ সুন্নাহর আলোকে এমন একটি আলোকিত, নৈতিক ও আত্মবিশ্বাসী প্রজন্ম গড়ে তোলা—যারা বিশুদ্ধ দ্বীনি জ্ঞানের পাশাপাশি আধুনিক শিক্ষায় দক্ষ হয়ে পরিবার, সমাজ ও জাতির কল্যাণে নেতৃত্ব দেবে।',
    en: 'To cultivate an enlightened, ethical, and confident generation grounded in the Quran and authentic Sunnah—equipped with both sacred knowledge and essential modern literacy to serve humanity with integrity.',
  },
  mission: {
    bn: [
      'বিশুদ্ধ তাজবিদসহ পবিত্র কোরআন মাজীদ হিফজ ও নূরানী শিক্ষা প্রদান করা।',
      'দ্বীনি জ্ঞানের পাশাপাশি বাংলা, ইংরেজি, গণিত ও প্রাথমিক কম্পিউটার শিক্ষার যুগোপযোগী সমন্বয় ঘটানো।',
      'লিল্লাহ বোর্ডিং ব্যবস্থার মাধ্যমে শিক্ষার্থীদের নিরাপদ আবাসন, পুষ্টিকর খাদ্য ও স্বাস্থ্যসম্মত পরিবেশ নিশ্চিত করা।',
      'আত্মশুদ্ধি, ভদ্রতা, শৃঙ্খলা ও মানবিক মূল্যবোধসম্পন্ন আদর্শ চরিত্র গঠন করা।',
      'প্রতিটি লিল্লাহ ও যাকাত তহবিলের শতভাগ স্বচ্ছ হিসাব সংরক্ষণ, পৃথক ব্যাংক হিসাব ও নিয়মিত প্রতিবেদন প্রকাশ।',
      'অভিভাবকের সম্মতি ও শিশুদের মর্যাদা সুরক্ষার সর্বোচ্চ নীতিমালা কঠোরভাবে অনুসরণ করা।',
    ],
    en: [
      'Provide accurate Tajweed, Noorani foundation, and complete Hifz-ul-Quran instruction.',
      'Integrate Bangla, English, mathematics, and introductory computing alongside Islamic studies.',
      'Ensure dignified boarding, wholesome nutrition, safe housing, and attentive health care through Lillah stewardship.',
      'Nurture refined character, discipline, compassion, and responsibility in every learner.',
      'Maintain strict financial transparency with separate Zakat accounting and published monthly reports.',
      'Uphold child dignity and guardian consent protocols across all communications and media.',
    ],
  },
  features: {
    bn: [
      '১৯৯৪ সাল থেকে প্রতিষ্ঠিত ও পারিবারিক ঐতিহ্যমণ্ডিত দ্বীনি প্রতিষ্ঠান',
      'অভিজ্ঞ ও যত্নশীল হাফেজ শিক্ষকদের প্রত্যক্ষ তত্ত্বাবধানে পাঠদান',
      'বিশুদ্ধ উচ্চারণ (তাজবিদ), নিয়মিত সবক ও দাওর অনুশীলনের সুশৃঙ্খল রুটিন',
      'কোরআন হিফজের পাশাপাশি বাংলা, ইংরেজি, গণিত ও নৈতিক শিক্ষা',
      'লিল্লাহ বোর্ডিংয়ের মাধ্যমে নিরাপদ আবাসন ও প্রতিদিন পুষ্টিকর খাবার',
      'পৃথক ব্যাংক হিসাব, ৩–৫ জনের পরিচালনা কমিটি ও স্বচ্ছ আর্থিক জবাবদিহিতা',
      'যাকাত ও সাধারণ লিল্লাহ তহবিল সম্পূর্ণ আলাদাভাবে পরিচালনা',
      'শিশুদের আত্মমর্যাদা ও ব্যক্তিগত গোপনীয়তা রক্ষার কঠোর নীতিমালা',
    ],
    en: [
      'Over 30 years of continuous heritage rooted in Shekher Gaon since 1994',
      'Attentive mentorship by dedicated, experienced Huffaz teachers',
      'Structured daily routine covering Sabak, Tajweed, and revision (Dawr)',
      'Balanced curriculum integrating Bangla, English, Math, and ethics',
      'Dignified Lillah boarding with safe housing and three daily meals',
      'Dedicated institutional accounting with committee oversight and receipts',
      'Strict separation of Zakat funds from general Lillah initiatives',
      'Uncompromising commitment to child dignity and privacy protection',
    ],
  },
};

export const GOVERNANCE_COMMITMENTS = {
  bn: [
    'মাদ্রাসার নামে পৃথক ব্যাংক হিসাব পরিচালনা',
    '৩–৫ সদস্যবিশিষ্ট স্বচ্ছ পরিচালনা কমিটি',
    'প্রতিটি লিল্লাহ ও সদকা অংশগ্রহণের লিখিত রসিদ',
    'প্রতি মাসে আয়-ব্যয়ের বিস্তারিত প্রতিবেদন প্রকাশ',
    'বড় কেনাকাটার আগে একাধিক বাজার কোটেশন যাচাই',
    'বছরে একবার স্বাধীন হিসাব নিরীক্ষা (Audit)',
    'যাকাত ও সাধারণ লিল্লাহ তহবিল সম্পূর্ণ আলাদা রাখা',
    'অভিভাবকের সম্মতি ছাড়া কোনো শিশুর ছবি বা পূর্ণ পরিচয় প্রকাশ না করা',
  ],
  en: [
    'Dedicated institutional bank account in the madrasa’s name',
    'Transparent 3–5 member management committee',
    'Numbered receipt issued for every Lillah contribution',
    'Monthly published income and expenditure statements',
    'Multiple quotations obtained before major purchases',
    'Annual independent financial audit',
    'Complete separation of Zakat and general Lillah accounts',
    'Strict guardian consent & privacy policy for all students',
  ],
};

export function formatBDT(amount: number, lang: 'bn' | 'en'): string {
  if (lang === 'bn') {
    const formatted = Math.round(amount).toLocaleString('en-IN');
    const bnDigits = formatted.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
    return `৳${bnDigits}`;
  }
  return `BDT ${Math.round(amount).toLocaleString('en-US')}`;
}

export function formatNumber(num: number, lang: 'bn' | 'en'): string {
  const formatted = Math.round(num).toLocaleString('en-IN');
  return lang === 'bn'
    ? formatted.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)])
    : formatted;
}

export const DEMO_TEACHER_PROFILES: TeacherProfile[] = [
  {
    id: 'teacher-1',
    code: 'T-01',
    initials: 'হা',
    name: {
      bn: 'হাফেজ মাওলানা আব্দুল করিম (ডেমো)',
      en: 'Hafiz Maulana Abdul Karim (Demo)',
    },
    role: {
      bn: 'প্রধান হিফজ শিক্ষক (হাফেজ ও ক্বারী)',
      en: 'Lead Hifz Teacher (Hafiz & Qari)',
    },
    qualification: {
      bn: 'হাফেজুল কোরআন, দাওরায়ে হাদিস ও কিরাত সনদ',
      en: 'Hifz-ul-Quran, Dawrah-e-Hadith & Qira’at Certification',
    },
    experience: {
      bn: '১২+ বছর শিক্ষকতার অভিজ্ঞতা',
      en: '12+ Years Teaching Experience',
    },
    joinedYear: { bn: '২০১৮', en: '2018' },
    schedule: {
      bn: 'ফজর পর থেকে যোহর · আসর থেকে ইশা',
      en: 'Post-Fajr to Zuhr · Post-Asr to Isha',
    },
    subjects: {
      bn: ['হিফজুল কোরআন', 'তাজবিদ ও কিরাত', 'আমুখতা ও দাওর', 'আদব-আখলাক'],
      en: ['Hifz-ul-Quran', 'Tajweed & Qira’at', 'Amukhta & Dawr', 'Islamic Character'],
    },
    bio: {
      bn: 'নতুন সবক গ্রহণ, বিশুদ্ধ উচ্চারণ অনুশীলন এবং শিক্ষার্থীদের দৈনন্দিন হিফজ পুনরাবৃত্তি ও শৃঙ্খলা নিবিড়ভাবে তত্ত্বাবধান করেন। (এটি একটি নমুনা প্রোফাইল।)',
      en: 'Oversees daily new memorization (Sabak), Tajweed precision, structured revision cycles, and overall boarding discipline. (Sample demo profile.)',
    },
    email: 'faculty.hifz@moboshir.org',
    phone: '+880 1XXX-XXXXXX',
  },
  {
    id: 'teacher-2',
    code: 'T-02',
    initials: 'ম',
    name: {
      bn: 'মাওলানা মাহমুদুল হাসান (ডেমো)',
      en: 'Maulana Mahmudul Hasan (Demo)',
    },
    role: {
      bn: 'সহকারী শিক্ষক (নূরানী ও সাধারণ শিক্ষা)',
      en: 'Assistant Teacher (Noorani & General Studies)',
    },
    qualification: {
      bn: 'নূরানী মুয়াল্লিম প্রশিক্ষণ ও কামিল (ইসলামী শিক্ষা)',
      en: 'Noorani Muallim Training & Kamil (Islamic Studies)',
    },
    experience: {
      bn: '৭+ বছর শিক্ষকতার অভিজ্ঞতা',
      en: '7+ Years Teaching Experience',
    },
    joinedYear: { bn: '২০২১', en: '2021' },
    schedule: {
      bn: 'সকাল ৮:০০ – দুপুর ১:০০ · বিকাল ৪:০০ – মাগরিব',
      en: '8:00 AM – 1:00 PM · 4:00 PM – Maghrib',
    },
    subjects: {
      bn: ['নূরানী কায়দা ও নাজেরা', 'বাংলা ও ইংরেজি', 'প্রাথমিক গণিত', 'দোয়া ও মাসআলা'],
      en: ['Noorani Qaida & Nazera', 'Bangla & English', 'Elementary Math', 'Duas & Fiqh'],
    },
    bio: {
      bn: 'শিশুদের প্রাথমিক আরবি বর্ণমালা, দেখে কোরআন তিলাওয়াত এবং বাংলা-ইংরেজি-গণিতের মজবুত ভিত্তি গড়ে তুলতে সযত্নে পাঠদান করেন। (এটি একটি নমুনা প্রোফাইল।)',
      en: 'Guides beginners in Arabic literacy, fluent Quran reading, and foundational Bangla, English, and mathematics with patient care. (Sample demo profile.)',
    },
    email: 'faculty.noorani@moboshir.org',
    phone: '+880 1XXX-XXXXXX',
  },
];

export const DEMO_STUDENT_PROFILES: StudentProfile[] = [
  {
    id: 'std-01',
    rollNo: 'SM-101',
    initials: 'আ',
    name: { bn: 'আহমদ উল্লাহ (ডেমো)', en: 'Ahmad Ullah (Demo)' },
    division: 'hifz',
    divisionLabel: { bn: 'হিফজুল কোরআন', en: 'Hifz-ul-Quran' },
    age: 12,
    admissionYear: { bn: '২০২২', en: '2022' },
    isResidential: true,
    progressLabel: { bn: '১৮ পারা সম্পন্ন', en: '18 Juz Completed' },
    progressPct: 60,
    attendancePct: 96,
    mentor: { bn: 'প্রধান হিফজ শিক্ষক', en: 'Lead Hifz Teacher' },
    statusNote: {
      bn: 'নিয়মিত সবক ও আমুখতায় সন্তোষজনক অগ্রগতি।',
      en: 'Consistent progress in daily Sabak and revision.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-02',
    rollNo: 'SM-102',
    initials: 'তা',
    name: { bn: 'তানভীর ইসলাম (ডেমো)', en: 'Tanvir Islam (Demo)' },
    division: 'hifz',
    divisionLabel: { bn: 'হিফজুল কোরআন', en: 'Hifz-ul-Quran' },
    age: 13,
    admissionYear: { bn: '২০২১', en: '2021' },
    isResidential: true,
    progressLabel: { bn: '২৪ পারা সম্পন্ন', en: '24 Juz Completed' },
    progressPct: 80,
    attendancePct: 98,
    mentor: { bn: 'প্রধান হিফজ শিক্ষক', en: 'Lead Hifz Teacher' },
    statusNote: {
      bn: 'দাওর পর্বে উত্তীর্ণ, তিলাওয়াতে সুন্দর তাজবিদ।',
      en: 'Strong Tajweed; preparing for full Dawr revision.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-03',
    rollNo: 'SM-103',
    initials: 'রা',
    name: { bn: 'রাফিউল করিম (ডেমো)', en: 'Rafiul Karim (Demo)' },
    division: 'hifz',
    divisionLabel: { bn: 'হিফজুল কোরআন', en: 'Hifz-ul-Quran' },
    age: 11,
    admissionYear: { bn: '২০২৩', en: '2023' },
    isResidential: true,
    progressLabel: { bn: '১২ পারা সম্পন্ন', en: '12 Juz Completed' },
    progressPct: 40,
    attendancePct: 95,
    mentor: { bn: 'প্রধান হিফজ শিক্ষক', en: 'Lead Hifz Teacher' },
    statusNote: {
      bn: 'মুখস্থ করার গতি ভালো ও আচরণে বিনয়ী।',
      en: 'Steady memorization pace and respectful conduct.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-04',
    rollNo: 'SM-104',
    initials: 'সা',
    name: { bn: 'সাকিবুর রহমান (ডেমো)', en: 'Sakibur Rahman (Demo)' },
    division: 'hifz',
    divisionLabel: { bn: 'হিফজুল কোরআন', en: 'Hifz-ul-Quran' },
    age: 12,
    admissionYear: { bn: '২০২২', en: '2022' },
    isResidential: false,
    progressLabel: { bn: '১৫ পারা সম্পন্ন', en: '15 Juz Completed' },
    progressPct: 50,
    attendancePct: 92,
    mentor: { bn: 'প্রধান হিফজ শিক্ষক', en: 'Lead Hifz Teacher' },
    statusNote: {
      bn: 'নিয়মিত সকালের সেশনে উপস্থিত থাকে।',
      en: 'Attends morning Hifz sessions punctually.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-05',
    rollNo: 'SM-105',
    initials: 'না',
    name: { bn: 'নাঈম আহমেদ (ডেমো)', en: 'Nayeem Ahmed (Demo)' },
    division: 'hifz',
    divisionLabel: { bn: 'হিফজুল কোরআন', en: 'Hifz-ul-Quran' },
    age: 13,
    admissionYear: { bn: '২০২১', en: '2021' },
    isResidential: true,
    progressLabel: { bn: '২৭ পারা সম্পন্ন', en: '27 Juz Completed' },
    progressPct: 90,
    attendancePct: 99,
    mentor: { bn: 'প্রধান হিফজ শিক্ষক', en: 'Lead Hifz Teacher' },
    statusNote: {
      bn: 'হিফজ সম্পন্ন করার শেষ পর্যায়ে রয়েছে।',
      en: 'In the final phase of completing full memorization.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-06',
    rollNo: 'SM-106',
    initials: 'ফা',
    name: { bn: 'ফারহান সাদিক (ডেমো)', en: 'Farhan Sadiq (Demo)' },
    division: 'hifz',
    divisionLabel: { bn: 'হিফজুল কোরআন', en: 'Hifz-ul-Quran' },
    age: 11,
    admissionYear: { bn: '২০২৪', en: '2024' },
    isResidential: true,
    progressLabel: { bn: '৯ পারা সম্পন্ন', en: '9 Juz Completed' },
    progressPct: 30,
    attendancePct: 94,
    mentor: { bn: 'প্রধান হিফজ শিক্ষক', en: 'Lead Hifz Teacher' },
    statusNote: {
      bn: 'নতুন সবক নিয়মিত ও মনোযোগের সাথে শিখছে।',
      en: 'Attentive learner building solid revision habits.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-07',
    rollNo: 'SM-107',
    initials: 'হু',
    name: { bn: 'হুযাইফা বিন আলী (ডেমো)', en: 'Huzaifa Bin Ali (Demo)' },
    division: 'hifz',
    divisionLabel: { bn: 'হিফজুল কোরআন', en: 'Hifz-ul-Quran' },
    age: 12,
    admissionYear: { bn: '২০২৩', en: '2023' },
    isResidential: false,
    progressLabel: { bn: '১১ পারা সম্পন্ন', en: '11 Juz Completed' },
    progressPct: 37,
    attendancePct: 91,
    mentor: { bn: 'প্রধান হিফজ শিক্ষক', en: 'Lead Hifz Teacher' },
    statusNote: {
      bn: 'মাখরাজ ও উচ্চারণে দ্রুত উন্নতি হচ্ছে।',
      en: 'Showing steady improvement in pronunciation.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-08',
    rollNo: 'SM-108',
    initials: 'যু',
    name: { bn: 'যুবায়ের হোসেন (ডেমো)', en: 'Zubayer Hossain (Demo)' },
    division: 'hifz',
    divisionLabel: { bn: 'হিফজুল কোরআন', en: 'Hifz-ul-Quran' },
    age: 14,
    admissionYear: { bn: '২০২০', en: '2020' },
    isResidential: true,
    progressLabel: { bn: '২৯ পারা সম্পন্ন', en: '29 Juz Completed' },
    progressPct: 97,
    attendancePct: 97,
    mentor: { bn: 'প্রধান হিফজ শিক্ষক', en: 'Lead Hifz Teacher' },
    statusNote: {
      bn: 'খতম হিফজের প্রস্তুতি ও দাওর অনুশীলনে ব্যস্ত।',
      en: 'Revising final juz before Khatm-ul-Quran assessment.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-09',
    rollNo: 'SM-109',
    initials: 'মি',
    name: { bn: 'মিজানুর রহমান (ডেমো)', en: 'Mizanur Rahman (Demo)' },
    division: 'nazera',
    divisionLabel: { bn: 'নাজেরা শাখা', en: 'Nazera Division' },
    age: 10,
    admissionYear: { bn: '২০২৪', en: '2024' },
    isResidential: true,
    progressLabel: { bn: '২২ পারা তিলাওয়াত', en: 'Juz 22 Recitation' },
    progressPct: 73,
    attendancePct: 94,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'দেখে কোরআন তিলাওয়াত সাবলীল ও স্পষ্ট।',
      en: 'Reads the Quran fluently with clear articulation.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-10',
    rollNo: 'SM-110',
    initials: 'সা',
    name: { bn: 'সাজ্জাদুল হক (ডেমো)', en: 'Sajjadul Haque (Demo)' },
    division: 'nazera',
    divisionLabel: { bn: 'নাজেরা শাখা', en: 'Nazera Division' },
    age: 10,
    admissionYear: { bn: '২০২৪', en: '2024' },
    isResidential: false,
    progressLabel: { bn: '১৬ পারা তিলাওয়াত', en: 'Juz 16 Recitation' },
    progressPct: 53,
    attendancePct: 90,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'তাজবিদের নিয়মাবলি মনোযোগের সাথে অনুসরণ করে।',
      en: 'Applies Tajweed rules carefully during recitation.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-11',
    rollNo: 'SM-111',
    initials: 'আ',
    name: { bn: 'আবদুল্লাহ আল মামুন (ডেমো)', en: 'Abdullah Al Mamun (Demo)' },
    division: 'nazera',
    divisionLabel: { bn: 'নাজেরা শাখা', en: 'Nazera Division' },
    age: 9,
    admissionYear: { bn: '২০২৪', en: '2024' },
    isResidential: true,
    progressLabel: { bn: '১৪ পারা তিলাওয়াত', en: 'Juz 14 Recitation' },
    progressPct: 47,
    attendancePct: 95,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'বাংলা ও গণিত বিষয়েও ভালো ফলাফল করছে।',
      en: 'Performs well in both Nazera and general subjects.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-12',
    rollNo: 'SM-112',
    initials: 'ই',
    name: { bn: 'ইমরান নাজির (ডেমো)', en: 'Imran Nazir (Demo)' },
    division: 'nazera',
    divisionLabel: { bn: 'নাজেরা শাখা', en: 'Nazera Division' },
    age: 10,
    admissionYear: { bn: '২০২৩', en: '2023' },
    isResidential: false,
    progressLabel: { bn: '২৫ পারা তিলাওয়াত', en: 'Juz 25 Recitation' },
    progressPct: 83,
    attendancePct: 93,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'শীঘ্রই হিফজ বিভাগে উত্তীর্ণ হওয়ার জন্য প্রস্তুত।',
      en: 'Ready to advance into the Hifz division soon.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-13',
    rollNo: 'SM-113',
    initials: 'শা',
    name: { bn: 'শাহরিয়ার কবির (ডেমো)', en: 'Shahriar Kabir (Demo)' },
    division: 'nazera',
    divisionLabel: { bn: 'নাজেরা শাখা', en: 'Nazera Division' },
    age: 9,
    admissionYear: { bn: '২০২৫', en: '2025' },
    isResidential: true,
    progressLabel: { bn: '১০ পারা তিলাওয়াত', en: 'Juz 10 Recitation' },
    progressPct: 33,
    attendancePct: 96,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'সহপাঠীদের প্রতি আন্তরিক ও শৃঙ্খলাপরায়ণ।',
      en: 'Kind to classmates and attentive in daily routine.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-14',
    rollNo: 'SM-114',
    initials: 'জ',
    name: { bn: 'জাফর ইকবাল (ডেমো)', en: 'Jafar Iqbal (Demo)' },
    division: 'nazera',
    divisionLabel: { bn: 'নাজেরা শাখা', en: 'Nazera Division' },
    age: 10,
    admissionYear: { bn: '২০২৪', en: '2024' },
    isResidential: false,
    progressLabel: { bn: '১৯ পারা তিলাওয়াত', en: 'Juz 19 Recitation' },
    progressPct: 63,
    attendancePct: 89,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'দৈনন্দিন দোয়া ও মাসআলায় ভালো দক্ষতা রয়েছে।',
      en: 'Memorizes daily duas and etiquette diligently.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-15',
    rollNo: 'SM-115',
    initials: 'ও',
    name: { bn: 'ওমর ফারুক (ডেমো)', en: 'Omar Farooq (Demo)' },
    division: 'noorani',
    divisionLabel: { bn: 'নূরানী শাখা', en: 'Noorani Division' },
    age: 7,
    admissionYear: { bn: '২০২৫', en: '2025' },
    isResidential: false,
    progressLabel: { bn: 'কায়দা পাঠ ৭৫% সম্পন্ন', en: 'Qaida 75% Complete' },
    progressPct: 75,
    attendancePct: 92,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'আরবি হরফ চেনা ও বানান অনুশীলনে উৎসাহী।',
      en: 'Enthusiastic learner progressing quickly in Qaida.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-16',
    rollNo: 'SM-116',
    initials: 'মু',
    name: { bn: 'মুহাইমিনুল ইসলাম (ডেমো)', en: 'Muhaiminul Islam (Demo)' },
    division: 'noorani',
    divisionLabel: { bn: 'নূরানী শাখা', en: 'Noorani Division' },
    age: 8,
    admissionYear: { bn: '২০২৫', en: '2025' },
    isResidential: true,
    progressLabel: { bn: 'আমপারা শুরু করেছে', en: 'Started Ampara' },
    progressPct: 85,
    attendancePct: 97,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'ছোট সূরাসমূহ শুদ্ধ উচ্চারণে মুখস্থ করছে।',
      en: 'Memorizing short surahs with clear pronunciation.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-17',
    rollNo: 'SM-117',
    initials: 'আ',
    name: { bn: 'আরিফুল ইসলাম (ডেমো)', en: 'Ariful Islam (Demo)' },
    division: 'noorani',
    divisionLabel: { bn: 'নূরানী শাখা', en: 'Noorani Division' },
    age: 7,
    admissionYear: { bn: '২০২৫', en: '2025' },
    isResidential: false,
    progressLabel: { bn: 'কায়দা পাঠ ৬০% সম্পন্ন', en: 'Qaida 60% Complete' },
    progressPct: 60,
    attendancePct: 91,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'প্রতিদিন আনন্দের সাথে শ্রেণিকক্ষে অংশ নেয়।',
      en: 'Participates warmly in daily Noorani lessons.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-18',
    rollNo: 'SM-118',
    initials: 'মা',
    name: { bn: 'মাহফুজুর রহমান (ডেমো)', en: 'Mahfuzur Rahman (Demo)' },
    division: 'noorani',
    divisionLabel: { bn: 'নূরানী শাখা', en: 'Noorani Division' },
    age: 8,
    admissionYear: { bn: '২০২৫', en: '2025' },
    isResidential: true,
    progressLabel: { bn: 'কায়দা পাঠ ৯০% সম্পন্ন', en: 'Qaida 90% Complete' },
    progressPct: 90,
    attendancePct: 95,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'শীঘ্রই আমপারা ও নাজেরা পর্বে উত্তীর্ণ হবে।',
      en: 'Nearly ready to progress to Nazera reading.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-19',
    rollNo: 'SM-119',
    initials: 'হা',
    name: { bn: 'হাসিবুল হাসান (ডেমো)', en: 'Hasibul Hasan (Demo)' },
    division: 'noorani',
    divisionLabel: { bn: 'নূরানী শাখা', en: 'Noorani Division' },
    age: 6,
    admissionYear: { bn: '২০২৬', en: '2026' },
    isResidential: false,
    progressLabel: { bn: 'কায়দা পাঠ ৪০% সম্পন্ন', en: 'Qaida 40% Complete' },
    progressPct: 40,
    attendancePct: 93,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'নতুন ভর্তি শিক্ষার্থী; সুন্দরভাবে মানিয়ে নিচ্ছে।',
      en: 'Newly enrolled student adapting very well.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-20',
    rollNo: 'SM-120',
    initials: 'তা',
    name: { bn: 'তাহমিদ চৌধুরী (ডেমো)', en: 'Tahmid Chowdhury (Demo)' },
    division: 'noorani',
    divisionLabel: { bn: 'নূরানী শাখা', en: 'Noorani Division' },
    age: 7,
    admissionYear: { bn: '২০২৬', en: '2026' },
    isResidential: false,
    progressLabel: { bn: 'কায়দা পাঠ ৫০% সম্পন্ন', en: 'Qaida 50% Complete' },
    progressPct: 50,
    attendancePct: 90,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'হাতের লেখা ও বাংলা বর্ণমালায় ভালো অগ্রগতি।',
      en: 'Good handwriting and steady early literacy.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
  {
    id: 'std-21',
    rollNo: 'SM-121',
    initials: 'না',
    name: { bn: 'নাসিম উদ্দিন (ডেমো)', en: 'Nasim Uddin (Demo)' },
    division: 'noorani',
    divisionLabel: { bn: 'নূরানী শাখা', en: 'Noorani Division' },
    age: 8,
    admissionYear: { bn: '২০২৫', en: '2025' },
    isResidential: true,
    progressLabel: { bn: 'আমপারা শুরু করেছে', en: 'Started Ampara' },
    progressPct: 80,
    attendancePct: 96,
    mentor: { bn: 'সহকারী শিক্ষক', en: 'Assistant Teacher' },
    statusNote: {
      bn: 'নামাজের দোয়া ও কালেমা শুদ্ধভাবে শিখেছে।',
      en: 'Learned foundational duas and prayers well.',
    },
    guardianLabel: { bn: 'অভিভাবক (গোপনীয়তা সংরক্ষিত)', en: 'Guardian (Privacy Protected)' },
  },
];
