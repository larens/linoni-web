import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ScenariosPage from './pages/ScenariosPage';
import ScenarioDetailPage from './pages/ScenarioDetailPage';
import HowItWorksPage from './pages/HowItWorksPage';
import SelfHostPage from './pages/SelfHostPage';
import DownloadPage from './pages/DownloadPage';
import ChangelogPage from './pages/ChangelogPage';
import DocsPage from './pages/DocsPage';
import NotFound from './pages/NotFound';
import { ScenarioStatusContext } from './components/site/scenarioStatus';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

const App: React.FC = () => {
  const [activeTime, setActiveTime] = useState<string | null>(null);

  return (
    <ScenarioStatusContext.Provider value={{ activeTime, setActiveTime }}>
      <Router>
        <ScrollManager />
        <div className="flex min-h-screen flex-col bg-white">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/scenarios" element={<ScenariosPage />} />
              <Route path="/scenarios/:id" element={<ScenarioDetailPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/self-host" element={<SelfHostPage />} />
              <Route path="/download" element={<DownloadPage />} />
              <Route path="/changelog" element={<ChangelogPage />} />
              <Route path="/docs" element={<DocsPage />} />
              {/* 旧路径：/updates 与 /help 分别落到新页面 */}
              <Route path="/updates" element={<Navigate to="/changelog" replace />} />
              <Route path="/help" element={<Navigate to="/docs" replace />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ScenarioStatusContext.Provider>
  );
};

export default App;
