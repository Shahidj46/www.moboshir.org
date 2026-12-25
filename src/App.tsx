import { useState, useEffect, useMemo } from 'react';
import {
  ContributionRecord,
  FundCategory,
  Lang,
  MessageRecord,
  MonthlyExpenseInputs,
  NewsletterRecord,
  NoticeRecord,
  PageId,
} from './types';
import { INSTITUTION, NOTICE_ITEMS } from './data/madrasaData';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ProjectsView } from './components/ProjectsView';
import { TransparencyView } from './components/TransparencyView';
import { GalleryView } from './components/GalleryView';
import { ContactView } from './components/ContactView';
import { ProfilesView } from './components/ProfilesView';
import { SponsorStudentView } from './components/SponsorStudentView';
import { MonthlyExpensesView } from './components/MonthlyExpensesView';
import { FinancialReportsView } from './components/FinancialReportsView';
import { Footer } from './components/Footer';
import { ContributionModal } from './components/ContributionModal';
import { BackToTopButton } from './components/BackToTopButton';

const STORAGE_KEYS = {
  lang: 'smam_lang_v1',
  contributions: 'smam_contributions_v1',
  messages: 'smam_messages_v1',
  newsletter: 'smam_newsletter_v1',
  expenses: 'smam_expenses_v1',
  notice: 'smam_admin_notice_v1',
};

const DEFAULT_NOTICE: NoticeRecord = {
  id: 'admin-notice-default',
  date: NOTICE_ITEMS[1].date.bn,
  title: NOTICE_ITEMS[1].title.bn,
  body: NOTICE_ITEMS[1].body.bn,
  highlights: NOTICE_ITEMS[1].highlights.bn,
  updatedAt: new Date().toISOString(),
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = loadJSON<string>(STORAGE_KEYS.lang, 'bn');
    return saved === 'en' ? 'en' : 'bn';
  });
  const [activePage, setActivePage] = useState<PageId>('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalFund, setModalFund] = useState<FundCategory>('lillah-sponsor');
  const [modalProjectId, setModalProjectId] = useState<string | undefined>(undefined);

  const [contributions, setContributions] = useState<ContributionRecord[]>(() =>
    loadJSON<ContributionRecord[]>(STORAGE_KEYS.contributions, [])
  );
  const [messages, setMessages] = useState<MessageRecord[]>(() =>
    loadJSON<MessageRecord[]>(STORAGE_KEYS.messages, [])
  );
  const [subscribers, setSubscribers] = useState<NewsletterRecord[]>(() =>
    loadJSON<NewsletterRecord[]>(STORAGE_KEYS.newsletter, [])
  );
  const [expenses, setExpenses] = useState<MonthlyExpenseInputs>(() =>
    loadJSON<MonthlyExpenseInputs>(STORAGE_KEYS.expenses, {
      meals: 0,
      salaries: 0,
      utilities: 0,
      health: 0,
      supplies: 0,
      maintenance: 0,
    })
  );
  const [activeNotice, setActiveNotice] = useState<NoticeRecord>(() =>
    loadJSON<NoticeRecord>(STORAGE_KEYS.notice, DEFAULT_NOTICE)
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.contributions, JSON.stringify(contributions));
    } catch {
      // ignore quota errors
    }
  }, [contributions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(subscribers));
    } catch {
      // ignore
    }
  }, [subscribers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.expenses, JSON.stringify(expenses));
    } catch {
      // ignore
    }
  }, [expenses]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notice, JSON.stringify(activeNotice));
    } catch {
      // ignore
    }
  }, [activeNotice]);

  const handleSaveNotice = (next: NoticeRecord) => {
    setActiveNotice(next);
  };

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLang = () => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));

  const handleOpenContribute = (fundId?: string, projectId?: string) => {
    setModalFund((fundId as FundCategory) || 'lillah-sponsor');
    setModalProjectId(projectId);
    setModalOpen(true);
  };

  const handleAddContribution = (rec: ContributionRecord) => {
    setContributions((prev) => [rec, ...prev]);
  };

  const handleVerifyContribution = (id: string) => {
    setContributions((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, status: 'VERIFIED' } : rec))
    );
  };

  const handleAddMessage = (msg: MessageRecord) => {
    setMessages((prev) => [msg, ...prev]);
  };

  const handleSubscribe = (sub: NewsletterRecord) => {
    setSubscribers((prev) => [sub, ...prev.filter((s) => s.email !== sub.email)]);
  };

  // Verified local BDT contributions increment progress bars accurately
  const { totalCollected, projectExtra } = useMemo(() => {
    const extra: Record<string, number> = {};
    let verifiedAdded = 0;

    for (const c of contributions) {
      if (c.status !== 'VERIFIED') continue;
      const bdtVal =
        c.currency === 'BDT'
          ? c.amount
          : c.currency === 'GBP'
            ? c.amount * 150
            : c.amount * 120;
      verifiedAdded += bdtVal;
      if (c.projectId) {
        extra[c.projectId] = (extra[c.projectId] || 0) + bdtVal;
      }
    }

    return {
      totalCollected: INSTITUTION.stats.phaseOneCollectedBase + verifiedAdded,
      projectExtra: extra,
    };
  }, [contributions]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1A2420]">
      <Navbar
        lang={lang}
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenContribute={() => handleOpenContribute('lillah-sponsor')}
        onToggleLang={handleToggleLang}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            lang={lang}
            onToggleLang={handleToggleLang}
            totalCollected={totalCollected}
            activeNotice={activeNotice}
            onSaveNotice={handleSaveNotice}
            onNavigate={handleNavigate}
            onOpenContribute={handleOpenContribute}
            onSubmitMessage={handleAddMessage}
          />
        )}
        {activePage === 'about' && (
          <AboutView
            lang={lang}
            onToggleLang={handleToggleLang}
            onNavigate={handleNavigate}
            onOpenContribute={handleOpenContribute}
          />
        )}
        {activePage === 'projects' && (
          <ProjectsView
            lang={lang}
            onToggleLang={handleToggleLang}
            projectExtra={projectExtra}
            onOpenContribute={handleOpenContribute}
          />
        )}
        {activePage === 'transparency' && (
          <TransparencyView
            lang={lang}
            onToggleLang={handleToggleLang}
            expenses={expenses}
            onUpdateExpenses={setExpenses}
            contributions={contributions}
            onVerifyContribution={handleVerifyContribution}
            activeNotice={activeNotice}
            onSaveNotice={handleSaveNotice}
          />
        )}
        {activePage === 'gallery' && (
          <GalleryView lang={lang} onToggleLang={handleToggleLang} />
        )}
        {activePage === 'contact' && (
          <ContactView
            lang={lang}
            onToggleLang={handleToggleLang}
            onSubmitMessage={handleAddMessage}
          />
        )}
        {activePage === 'profiles' && (
          <ProfilesView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenContribute={handleOpenContribute}
          />
        )}
        {activePage === 'sponsor' && (
          <SponsorStudentView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenContribute={handleOpenContribute}
          />
        )}
        {activePage === 'expenses' && (
          <MonthlyExpensesView
            lang={lang}
            expenses={expenses}
            onUpdateExpenses={setExpenses}
            onNavigate={handleNavigate}
            onOpenContribute={handleOpenContribute}
          />
        )}
        {activePage === 'reports' && (
          <FinancialReportsView
            lang={lang}
            contributions={contributions}
            onVerifyContribution={handleVerifyContribution}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onToggleLang={handleToggleLang}
        onNavigate={handleNavigate}
        onSubscribe={handleSubscribe}
      />

      <ContributionModal
        isOpen={modalOpen}
        lang={lang}
        initialFund={modalFund}
        initialProjectId={modalProjectId}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddContribution}
      />

      <BackToTopButton lang={lang} />
    </div>
  );
}
