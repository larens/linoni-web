import React from 'react';
import { Link } from 'react-router-dom';
import { changelog, changelogIntro } from '../data/changelog';
import { RELEASE } from '../data/downloads';
import { PrimaryDownloadLink } from '../components/DownloadButton';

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
              </div>

              <div className="reveal flex-1 rounded-card bg-white p-6 shadow-sh1">
                <p className="text-b text-ink-2">{update.summary}</p>
                {update.note && (
                  <p className="mt-3.5 border-t border-line pt-3.5 text-tag leading-[1.7] text-ink-3">
                    <span className="text-ink-4">服务端要求 · </span>
                    {update.note}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-tag text-ink-3">
          逐条的完整正文在
          <a
            href={RELEASE.releases}
            target="_blank"
            rel="noreferrer"
            className="ml-1 text-brand hover:text-brand-dark"
          >
            GitHub Releases
          </a>
          。
        </p>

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

