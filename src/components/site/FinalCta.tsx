import React from 'react';
import { Link } from 'react-router-dom';
import { FINAL_CTA } from '../../data/site';
import { recentUpdates } from '../../data/changelog';
import { PrimaryDownloadLink } from '../DownloadButton';

// B12：整块只有一个主动作。
const FinalCta: React.FC = () => (
  <div>
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-[34em]">
        <h2 className="serif text-d2 text-ink">{FINAL_CTA.title}</h2>
        <p className="mt-3.5 text-b text-ink-2">{FINAL_CTA.sub}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <PrimaryDownloadLink className="w-full sm:w-auto" />
        <Link to="/self-host" className="btn btn-ghost w-full sm:w-auto">
          怎么装
        </Link>
      </div>
    </div>

    <div data-reveal className="mt-12 border-t border-line pt-6">
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="text-tag text-ink-3">{FINAL_CTA.changelogNote}</p>
        <Link to="/changelog" className="text-tag text-brand hover:text-brand-dark">
          全部更新
        </Link>
      </div>
      <ul className="grid gap-2 md:grid-cols-3">
        {recentUpdates.map((update) => (
          <li key={update.version} className="flex items-baseline gap-2 text-s text-ink-3">
            <span className="font-mono text-tag text-ink-4">{update.version}</span>
            <span className="text-ink-2">{update.features[0].content}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default FinalCta;
