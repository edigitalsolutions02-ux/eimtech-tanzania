/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import {
  Language,
  NewsItem,
  NoticeItem,
  ServiceCardItem,
  getArticleSlug,
} from './data/tcraData';
import {
  PAGE_HASH_MAP,
  PAGE_META,
  PageRoute,
  parseLocationFromHash,
} from './data/pagesData';
import { CmsProvider, useCms } from './context/CmsContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import {
  ConsumerToolsModal,
  NoticeModal,
  ServiceModal,
} from './components/InteractiveModals';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LicensingPage } from './pages/LicensingPage';
import { LawsPage } from './pages/LawsPage';
import { ResearchPage } from './pages/ResearchPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPanelPage } from './pages/AdminPanelPage';

function findArticleBySlug(items: NewsItem[], slug: string | null): NewsItem | null {
  if (!slug) return null;
  const target = slug.toLowerCase();
  return (
    items.find(
      (item) =>
        getArticleSlug(item).toLowerCase() === target ||
        item.id.toLowerCase() === target
    ) ?? null
  );
}

function AppShell() {
  const { content } = useCms();

  const [lang, setLang] = useState<Language>('sw');
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState<PageRoute>(() =>
    typeof window !== 'undefined'
      ? parseLocationFromHash(window.location.hash).page
      : 'home'
  );
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(() =>
    typeof window !== 'undefined'
      ? parseLocationFromHash(window.location.hash).articleSlug ?? null
      : null
  );
  const [selectedService, setSelectedService] = useState<ServiceCardItem | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);
  const [activeTool, setActiveTool] = useState<'imei' | 'license' | 'report' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeArticle = findArticleBySlug(content.news, selectedArticleSlug);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseLocationFromHash(window.location.hash);
      setActivePage(parsed.page);
      setSelectedArticleSlug(parsed.articleSlug ?? null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (activePage === 'news' && activeArticle) {
      document.title = `${activeArticle.title[lang]} | ${content.site.companyName}`;
    } else {
      document.title = PAGE_META[activePage].title[lang];
    }
  }, [lang, activePage, activeArticle, content.site.companyName]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const handleToggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      setToastMessage(
        lang === 'sw'
          ? next
            ? 'Hali ya giza imewashwa.'
            : 'Hali ya mwanga imewashwa.'
          : next
          ? 'Dark mode enabled.'
          : 'Light mode enabled.'
      );
      return next;
    });
  }, [lang]);

  const handleNavigate = useCallback((page: PageRoute) => {
    setActivePage(page);
    setSelectedArticleSlug(null);
    const targetHash = PAGE_HASH_MAP[page];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectNews = useCallback((article: NewsItem) => {
    const slug = getArticleSlug(article);
    setActivePage('news');
    setSelectedArticleSlug(slug);
    const targetHash = `#/habari/${slug}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Full-screen dedicated CMS Admin Panel view
  if (activePage === 'admin') {
    return (
      <>
        <AdminPanelPage lang={lang} onNavigate={handleNavigate} onNotify={showToast} />
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-[10000] px-5 py-3.5 bg-[#0B3E87] text-white text-[15px] font-medium rounded-md shadow-lg border border-white/15"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <AboutPage lang={lang} onNavigate={handleNavigate} />;
      case 'licensing':
        return (
          <LicensingPage
            lang={lang}
            onNavigate={handleNavigate}
            onSelectService={(service) => setSelectedService(service)}
          />
        );
      case 'laws':
        return (
          <LawsPage
            lang={lang}
            onNavigate={handleNavigate}
            onNotify={showToast}
          />
        );
      case 'research':
        return (
          <ResearchPage
            lang={lang}
            onNavigate={handleNavigate}
            onNotify={showToast}
          />
        );
      case 'news':
        if (activeArticle) {
          return (
            <NewsDetailPage
              article={activeArticle}
              lang={lang}
              onNavigate={handleNavigate}
              onSelectNews={handleSelectNews}
              onSelectNotice={(notice) => setSelectedNotice(notice)}
              onNotify={showToast}
            />
          );
        }
        return (
          <NewsPage
            lang={lang}
            onNavigate={handleNavigate}
            onSelectNews={handleSelectNews}
            onSelectNotice={(notice) => setSelectedNotice(notice)}
          />
        );
      case 'contact':
        return (
          <ContactPage
            lang={lang}
            onNavigate={handleNavigate}
            onNotify={showToast}
          />
        );
      case 'home':
      default:
        return (
          <HomePage
            lang={lang}
            onNavigate={handleNavigate}
            onSelectService={(service) => setSelectedService(service)}
            onSelectNews={handleSelectNews}
            onOpenTool={(tool) => setActiveTool(tool)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0b192c] text-slate-900 dark:text-slate-100">
      <Header
        lang={lang}
        activePage={activePage}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        onLanguageChange={setLang}
        onNavigate={handleNavigate}
        onOpenTool={(tool) => setActiveTool(tool)}
      />

      <main className="flex-1 animate-fade-in" key={selectedArticleSlug ? `news-${selectedArticleSlug}` : activePage}>
        {renderPage()}
      </main>

      <Footer
        lang={lang}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        onLanguageChange={setLang}
        onNavigate={handleNavigate}
        onOpenTool={(tool) => setActiveTool(tool)}
        onNotify={showToast}
      />

      {selectedService && (
        <ServiceModal
          service={selectedService}
          lang={lang}
          onClose={() => setSelectedService(null)}
          onNotify={showToast}
        />
      )}

      {selectedNotice && (
        <NoticeModal
          notice={selectedNotice}
          lang={lang}
          onClose={() => setSelectedNotice(null)}
          onNotify={showToast}
        />
      )}

      {activeTool && (
        <ConsumerToolsModal
          initialTab={activeTool}
          lang={lang}
          onClose={() => setActiveTool(null)}
          onNotify={showToast}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-5 py-3.5 bg-[#0B3E87] text-white text-[15px] font-medium rounded-md shadow-lg border border-white/15 animate-fade-in"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CmsProvider>
      <AppShell />
    </CmsProvider>
  );
}
