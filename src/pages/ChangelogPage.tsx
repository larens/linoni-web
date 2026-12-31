import React from 'react';
import { Link } from 'react-router-dom';
import { changelog, changelogIntro, ERA_LABEL } from '../data/changelog';
import { PrimaryDownloadLink } from '../components/DownloadButton';

const typeLabel: Record<'new' | 'fix' | 'optimize', string> = {
  new: 'New',
  fix: 'Fix',
  optimize: 'Opt',
};

const typeClass: Record<'new' | 'fix' | 'optimize', string> = {
  new: 'bg-[#EAF6F0] text-[#1D7A4D] border-[#CDE7DA]',
  fix: 'bg-[#FDECEB] text-[#A52A1F] border-[#F6CDC9]',
  optimize: 'bg-brand-soft text-brand border-[#CFE1F8]',
};

const ChangelogPage: React.FC = () => {
  return (
    <div className="bg-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-shell px-6">
        <header className="max-w-[720px]">
          <p className="text-[12px] uppercase tracking-[0.16em] text-ink-3">更新日志</p>
          <h1 className="mt-3 text-[30px] font-bold leading-snug tracking-tight text-ink md:text-[40px]">
            {changelogIntro.title}
          </h1>
          <p className="mt-4 text-[16px] leading-8 text-ink-2">{changelogIntro.lede}</p>
        </header>

        <div className="relative mt-12 space-y-10 before:absolute before:bottom-0 before:left-[7px] before:top-2 before:w-px before:bg-line md:before:left-[135px]">
          {changelog.map((update) => (
            <article key={update.version} className="relative flex flex-col gap-4 md:flex-row md:gap-8">
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand md:left-[128px]"
              />
              <div className="pl-8 md:w-[112px] md:flex-shrink-0 md:pl-0 md:text-right">
                <p className="font-mono text-[14px] font-semibold text-ink">{update.version}</p>
                <p className="mt-0.5 text-[12px] text-ink-3">{update.date}</p>
                <span
                  className={`mt-2 inline-block rounded border px-1.5 py-0.5 text-[10px] ${
                    update.era === 'assistant'
                      ? 'border-[#CFE1F8] bg-brand-soft text-brand'
                      : 'border-line bg-canvas text-ink-3'
                  }`}
                >
                  {ERA_LABEL[update.era]}
                </span>
              </div>

              <div className="flex-1 rounded-2xl border border-line p-5">
                <ul className="space-y-2.5">
                  {update.features.map((feature) => (
                    <li key={feature.content} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${typeClass[feature.type]}`}
                      >
                        {typeLabel[feature.type]}
                      </span>
                      <span className="text-[14px] leading-7 text-ink-2">{feature.content}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 rounded-2xl border border-line bg-canvas p-6 sm:flex-row sm:items-center">
          <PrimaryDownloadLink className="w-full sm:w-auto" />
          <Link
            to="/self-host"
            className="inline-flex items-center justify-center rounded-full border border-line bg-white px-6 py-3 text-[15px] font-medium text-ink-2"
          >
            怎么装
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ChangelogPage;
