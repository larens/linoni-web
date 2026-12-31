import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DEPLOY } from '../../data/site';
import { USAGE_TIERS } from '../../data/downloads';

const DeployBlock: React.FC = () => {
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:gap-16">
      <div>
        <h2 className="text-[26px] font-bold leading-snug tracking-tight text-ink md:text-[32px]">
          {DEPLOY.title}
        </h2>

        {/* 三步：细线连接的数字列表，不用图标卡片 */}
        <ol className="mt-7 space-y-0">
          {DEPLOY.steps.map((step, index) => (
            <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
              {index < DEPLOY.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[13px] top-7 h-full w-px bg-line"
                />
              )}
              <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-white font-mono text-[12px] text-ink-2">
                {index + 1}
              </span>
              <div>
                <p className="text-[15px] font-medium leading-7 text-ink">{step.title}</p>
                <p className="mt-0.5 text-[13px] leading-6 text-ink-3">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {USAGE_TIERS.map((tier) => (
            <div key={tier.id} className="rounded-xl border border-line p-4">
              <p className="text-[14px] font-medium text-ink">{tier.name}</p>
              <p className="mt-1 text-[13px] leading-6 text-ink-2">{tier.summary}</p>
              <p className="mt-2 text-[12px] leading-5 text-ink-3">{tier.detail}</p>
            </div>
          ))}
        </div>

        {/* 劝退句：单独一行，正文灰，不做小字脚注 */}
        <p className="mt-6 border-l-2 border-line pl-4 text-[15px] leading-7 text-ink-2">
          {DEPLOY.discourage}
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/self-host"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#2A2D34]"
          >
            {DEPLOY.primaryCta}
            <ArrowRight size={15} />
          </Link>
          <Link
            to="/download"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2 transition-colors hover:border-ink-3/50 hover:text-ink"
          >
            {DEPLOY.secondaryCta}
          </Link>
        </div>
      </div>

      <div className="self-start rounded-2xl border border-line bg-canvas p-5">
        <p className="text-[13px] font-medium text-ink">{DEPLOY.aiHint.title}</p>
        <p className="mt-2 text-[13px] leading-6 text-ink-2">
          可以让豆包、CodeBuddy、WorkBuddy 陪你装：它们能带你一步步做、帮你读报错，但替你授权和确认的还是你。
        </p>
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-[13px] font-medium text-ink">装之前先对一下</p>
          <ul className="mt-2 space-y-1.5 text-[13px] leading-6 text-ink-2">
            <li>· 家里有一台能长期开着的电脑</li>
            <li>· 手机是 Android 8.0 以上</li>
            <li>· 只在同一个 Wi-Fi 里用，不需要额外买什么</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DeployBlock;
