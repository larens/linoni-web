import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DEPLOY } from '../../data/site';
import { USAGE_TIERS } from '../../data/downloads';

// B11：三步横排，不再用图标卡片；两档用法与 /download 共用同一份措辞。
const DeployBlock: React.FC = () => (
  <div>
    <div className="max-w-[760px]">
      <h2 className="serif text-d2 text-ink">{DEPLOY.title}</h2>
    </div>

    <ol data-reveal className="stagger mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
      {DEPLOY.steps.map((step, index) => (
        <li key={step.title} className="border-t border-line pt-5">
          <span className="font-mono text-tag tracking-[0.08em] text-amber">
            0{index + 1}
          </span>
          <p className="mt-2 text-b font-medium text-ink">{step.title}</p>
          <p className="mt-1.5 text-s text-ink-3">{step.body}</p>
        </li>
      ))}
    </ol>

    <div data-reveal className="mt-10 grid gap-4 sm:grid-cols-2">
      {USAGE_TIERS.map((tier) => (
        <div key={tier.id} className="rounded-card bg-paper-2 p-6">
          <p className="text-b font-medium text-ink">{tier.name}</p>
          <p className="mt-1 text-s text-ink-2">{tier.summary}</p>
          <p className="mt-2 text-tag leading-[1.7] text-ink-3">{tier.detail}</p>
        </div>
      ))}
    </div>

    <div data-reveal className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-start md:gap-12">
      <p className="border-l-2 border-line pl-4 text-b text-ink-2">{DEPLOY.discourage}</p>

      <div>
        <p className="text-s font-medium text-ink">{DEPLOY.aiHint.title}</p>
        <p className="mt-1.5 text-tag leading-[1.7] text-ink-3">
          可以让豆包、CodeBuddy、WorkBuddy 陪你装：它们能带你一步步做、帮你读报错，但替你授权和确认的还是你。
        </p>
      </div>
    </div>

    <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
      <Link to="/self-host" className="btn btn-primary w-full sm:w-auto">
        {DEPLOY.primaryCta}
        <ArrowRight size={16} />
      </Link>
      <Link to="/download" className="btn btn-ghost w-full sm:w-auto">
        {DEPLOY.secondaryCta}
      </Link>
    </div>
  </div>
);

export default DeployBlock;
