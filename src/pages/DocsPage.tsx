import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  Zap,
  ListChecks,
  Server,
  HelpCircle,
  FileText,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { helpDocs, getDocsByCategory, type HelpDoc } from '../data/helpDocs';
import { RELEASE } from '../data/downloads';

const categoryCards = [
  {
    category: '开始使用',
    docId: 'start-install',
    icon: Zap,
    desc: '下载、安装、第一次连接，以及登录后从哪里开始。',
  },
  {
    category: '任务与审批',
    docId: 'chat-plan',
    icon: ListChecks,
    desc: '计划卡、审批卡、后台执行与中止。',
  },
  {
    category: '部署',
    docId: 'server-requirements',
    icon: Server,
    desc: '那台机器需要满足什么；已有 nginx 时要注意什么。',
  },
  {
    category: '常见问题',
    docId: 'troubleshoot-connect',
    icon: HelpCircle,
    desc: '连不上、证书、端口、子路径，以及 iOS 与健康数据。',
  },
];

const DocsPage: React.FC = () => {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const docsByCategory = getDocsByCategory();
  const selectedDoc = selectedDocId ? helpDocs.find((doc) => doc.id === selectedDocId) : null;

  const filteredDocs = searchQuery
    ? helpDocs.filter(
        (doc) =>
          doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.content.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : [];

  const handleDocClick = (id: string) => {
    setSelectedDocId(id);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSidebar = () => (
    <div className="hidden w-56 flex-shrink-0 lg:block">
      <div className="sticky top-24">
        <p className="mb-3 flex items-center gap-2 text-[13px] font-medium text-ink">
          <BookOpen size={15} /> 文档目录
        </p>
        <ul className="space-y-3">
          {Object.entries(docsByCategory).map(([category, docs]) => (
            <li key={category}>
              <p className="mb-1 px-2 text-[11px] uppercase tracking-wide text-ink-3">{category}</p>
              <ul className="space-y-0.5">
                {docs.map((doc) => (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => handleDocClick(doc.id)}
                      className={`w-full rounded px-2 py-1.5 text-left text-[13px] transition-colors hover:bg-canvas ${
                        selectedDocId === doc.id ? 'text-brand' : 'text-ink-2'
                      }`}
                    >
                      {doc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line pt-4">
          <ul className="space-y-1 text-[13px]">
            <li>
              <Link to="/changelog" className="block rounded px-2 py-1.5 text-ink-2 hover:bg-canvas">
                更新日志
              </Link>
            </li>
            <li>
              <Link to="/self-host" className="block rounded px-2 py-1.5 text-ink-2 hover:bg-canvas">
                私有部署
              </Link>
            </li>
            <li>
              <a
                href={RELEASE.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded px-2 py-1.5 text-ink-2 hover:bg-canvas"
              >
                GitHub 仓库
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div>
      <h1 className="text-[28px] font-bold tracking-tight text-ink md:text-[34px]">帮助中心</h1>
      <p className="mt-3 max-w-[620px] text-[15px] leading-7 text-ink-2">
        安装、连接、审批与记忆的说明都在这里。找不到答案时，去 GitHub 提一个 issue。
      </p>

      <div className="relative mt-7 max-w-xl">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
          <Search size={16} className="text-ink-3" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="搜索文档（例如：地址怎么填）"
          className="w-full rounded-xl border border-line bg-canvas py-3 pl-9 pr-3 text-[14px] text-ink placeholder:text-ink-3 focus:border-brand focus:bg-white focus:outline-none"
        />
      </div>

      {searchQuery && (
        <div className="mt-3 max-w-xl overflow-hidden rounded-xl border border-line bg-white">
          {filteredDocs.length > 0 ? (
            <ul>
              {filteredDocs.map((doc) => (
                <li key={doc.id}>
                  <button
                    type="button"
                    onClick={() => handleDocClick(doc.id)}
                    className="w-full border-b border-line px-4 py-3 text-left last:border-b-0 hover:bg-canvas"
                  >
                    <span className="block text-[12px] text-brand">{doc.category}</span>
                    <span className="block text-[14px] font-medium text-ink">{doc.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-6 text-center text-[13px] text-ink-3">没有找到相关文档</p>
          )}
        </div>
      )}

      <div className="mt-10 grid gap-3 md:grid-cols-2">
        {categoryCards.map((card) => (
          <button
            key={card.category}
            type="button"
            onClick={() => handleDocClick(card.docId)}
            className="rounded-2xl border border-line p-5 text-left transition-colors hover:border-ink-3/40"
          >
            <span className="flex items-center gap-2 text-[14px] font-medium text-ink">
              <card.icon size={16} className="text-brand" />
              {card.category}
            </span>
            <span className="mt-2 block text-[13px] leading-6 text-ink-2">{card.desc}</span>
          </button>
        ))}
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <h2 className="flex items-center gap-2 text-[15px] font-medium text-ink">
          <BookOpen size={16} className="text-brand" /> 热门文档
        </h2>
        <div className="mt-3 grid gap-x-10 gap-y-1 md:grid-cols-2">
          {helpDocs.slice(0, 6).map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => handleDocClick(doc.id)}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-[14px] text-ink-2 hover:bg-canvas"
            >
              <span className="flex items-center gap-2">
                <FileText size={14} className="text-ink-3" />
                {doc.title}
              </span>
              <span className="text-ink-3">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderDocContent = (doc: HelpDoc) => (
    <div>
      <div className="mb-6 flex items-center gap-2 text-[13px] text-ink-3">
        <button
          type="button"
          onClick={() => setSelectedDocId(null)}
          className="hover:text-ink"
        >
          帮助中心
        </button>
        <ChevronRight size={13} />
        <span className="text-ink-2">{doc.category}</span>
      </div>

      <div className="prose prose-sm max-w-none prose-headings:font-semibold prose-headings:text-ink prose-p:text-ink-2 prose-li:text-ink-2 prose-a:text-brand md:prose-base">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{doc.content}</ReactMarkdown>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-line pt-6 text-[13px] text-ink-3">
        <span>内容与当前版本 v{RELEASE.version} 对齐</span>
        <a
          href={`${RELEASE.repo}/issues`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand hover:text-brand-dark"
        >
          反馈问题
        </a>
      </div>
    </div>
  );

  return (
    <div className="bg-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-shell px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-14">
          {renderSidebar()}
          <main className="min-w-0 flex-1">
            {selectedDoc ? renderDocContent(selectedDoc) : renderDashboard()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default DocsPage;
