import React from 'react';
import { Link } from 'react-router-dom';
import { changelog, changelogIntro, ERA_LABEL } from '../data/changelog';
import { PrimaryDownloadLink } from '../components/DownloadButton';

const typeLabel: Record<'new' | 'fix' | 'optimize', string> = {
  new: 'New',
  fix: 'Fix',
  optimize: 'Opt',
};

// 只换底色与字色，不再用 1px 描边胶囊
const typeClass: Record<'new' | 'fix' | 'optimize', string> = {
  new: 'bg-ok/10 text-ok',
  fix: 'bg-amber/10 text-amber-deep',
  optimize: 'bg-brand-soft text-brand',
};

const ChangelogPage: React.FC = () => {
  return (
    <div className="bg-paper pb-24 pt-[120px]">
      <div className="shell">
        <header className="max-w-[720px]">
          <p className="text-tag tracking-[0.16em] text-ink-3">更新日志</p>
          <h1 className="serif mt-3 text-page text-ink">{changelogIntro.title}</h1>
          <p className="mt-4 text-b text-ink-2">{changelogIntro.lede}</p>
        </header>

        <div className="relative mt-14 space-y-10 before:absolute before:bottom-0 before:left-[7px] before:top-2 before:w-px before:bg-line md:before:left-[135px]">
          {changelog.map((update) => (
            <article
              key={update.version}
              data-reveal
              className="relative flex flex-col gap-4 md:flex-row md:gap-8"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand md:left-[128px]"
              />
              <div className="reveal pl-8 md:w-[112px] md:flex-shrink-0 md:pl-0 md:text-right">
                <p className="font-mono text-s font-medium text-ink">{update.version}</p>
                <p className="mt-0.5 text-xs text-ink-3">{update.date}</p>
                <span className={`pill mt-2 ${update.era === 'assistant' ? '' : 'text-ink-3'}`}>
                  <span className="pill-dot" aria-hidden="true" />
                  {ERA_LABEL[update.era]}
                </span>
              </div>

              <div className="reveal flex-1 rounded-card bg-white p-6 shadow-sh1">
                <ul className="grid gap-3">
                  {update.features.map((feature) => (
                    <li key={feature.content} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 shrink-0 rounded-tag px-2 py-0.5 text-xs font-medium ${typeClass[feature.type]}`}
                      >
                        {typeLabel[feature.type]}
                      </span>
                      <span className="text-b text-ink-2">{feature.content}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="mt-16 flex flex-col gap-4 rounded-card bg-paper-2 p-6 sm:flex-row sm:items-center"
        >
          <PrimaryDownloadLink className="w-full sm:w-auto" />
          <Link to="/self-host" className="btn btn-ghost w-full sm:w-auto">
            怎么装
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ChangelogPage;
