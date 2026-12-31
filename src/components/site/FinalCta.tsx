import React from 'react';
import { Link } from 'react-router-dom';
import { FINAL_CTA } from '../../data/site';
import { recentUpdates } from '../../data/changelog';
import { PrimaryDownloadLink } from '../DownloadButton';

const FinalCta: React.FC = () => {
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:gap-16">
      <div>
        <h2 className="text-[26px] font-bold leading-snug tracking-tight text-ink md:text-[32px]">
          {FINAL_CTA.title}
        </h2>
        <p className="mt-4 text-[15px] leading-7 text-ink-2">{FINAL_CTA.sub}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <PrimaryDownloadLink className="w-full sm:w-auto" />
          <Link
            to="/self-host"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2 transition-colors hover:border-ink-3/50 hover:text-ink"
          >
            怎么装
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-line p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[13px] font-medium text-ink">{FINAL_CTA.changelogNote}</p>
          <Link to="/changelog" className="text-[12px] text-brand hover:text-brand-dark">
            全部更新
          </Link>
        </div>
        <ul className="space-y-2">
          {recentUpdates.map((update) => (
            <li key={update.version} className="flex items-baseline gap-2 text-[13px] leading-6">
              <span className="font-mono text-[12px] text-ink-3">{update.version}</span>
              <span className="text-ink-2">{update.features[0].content}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FinalCta;
