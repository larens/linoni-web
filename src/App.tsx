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
import RevealManager from './components/site/RevealManager';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // 分享链接里可能出现 #1 这类非法 id；getElementById 不做选择器解析，再包一层 try/catch 兜住畸形转义
    const scrollToHash = () => {
      if (hash.length < 2) return false;
      let id = hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // 保留未解码的原始值，继续尝试查找
      }
      const target = document.getElementById(id);
      if (!target) return false;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    };

    try {
      if (scrollToHash()) return;
    } catch {
      // 锚点定位失败时退回到页面顶部，不阻断渲染
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

// 页面切换：淡入 + 8px 上浮（不支持 View Transitions 的浏览器就是一次普通换页）
const AppShell: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="page-fade flex-1" key={pathname}>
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
  );
};

const App: React.FC = () => {
  const [activeTime, setActiveTime] = useState<string | null>(null);

  return (
    <ScenarioStatusContext.Provider value={{ activeTime, setActiveTime }}>
      <Router>
        <ScrollManager />
        <RevealManager />
        <AppShell />
      </Router>
    </ScenarioStatusContext.Provider>
  );
};

export default App;
