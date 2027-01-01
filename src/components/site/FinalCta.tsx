import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FINAL_CTA } from '../../data/site';
import { changelog } from '../../data/changelog';
import { PrimaryDownloadLink } from '../DownloadButton';

// B12 收口：主张 → 两栏对照 → 按钮 → 一行脚注。整块只有一个主动作。
const latest = changelog[0];

const FinalCta: React.FC = () => (
  <>
    <h2 className="final-title text-d2 text-ink">{FINAL_CTA.title}</h2>

    <div className="final-compare">
      {FINAL_CTA.columns.map((column) => (
        <div key={column.id} className="final-col">
          <p className="final-label">
            <span className="final-dot" aria-hidden="true" />
            {column.label}
          </p>
          <h3 className="final-col-title">{column.title}</h3>
          <p className="final-col-body">{column.body}</p>
        </div>
      ))}
    </div>

    <div className="final-actions">
      <PrimaryDownloadLink className="final-primary" label={FINAL_CTA.primaryCta} />
      <Link to="/self-host" className="final-link">
        {FINAL_CTA.secondaryCta}
        <ArrowRight size={16} />
      </Link>
    </div>

    <p className="final-note">
      {FINAL_CTA.changelogNote} · 最近 {latest.version} · {latest.date}
    </p>
  </>
);

export default FinalCta;
