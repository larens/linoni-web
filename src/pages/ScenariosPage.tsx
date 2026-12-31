import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { scenarios } from '../data/scenarios';
import { PrimaryDownloadLink } from '../components/DownloadButton';
import ProductPicture from '../components/site/ProductPicture';

const thumbFor = (shot: (typeof scenarios)[number]['shot']) =>
  shot.kind === 'image' ? shot.src : null;

const ScenariosPage: React.FC = () => {
  return (
    <div className="bg-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-shell px-6">
        <header className="max-w-[720px]">
          <p className="text-[12px] uppercase tracking-[0.16em] text-ink-3">助理的一天</p>
          <h1 className="mt-3 text-[30px] font-bold leading-snug tracking-tight text-ink md:text-[40px]">
            它在一天里的六个位置
          </h1>
          <p className="mt-4 text-[16px] leading-8 text-ink-2">
            不是六个功能，是同一条时间线上的六个时刻。往下就是它替你接住的一天。
          </p>
        </header>

        <ol className="mt-14 border-l border-line pl-6 md:pl-10">
          {scenarios.map((scenario) => {
            const thumb = thumbFor(scenario.shot);
            return (
              <li key={scenario.id} className="relative pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand md:-left-[47px]"
                />
                <Link
                  to={`/scenarios/${scenario.id}`}
                  className="group grid gap-4 rounded-2xl border border-line p-5 transition-colors hover:border-ink-3/40 md:grid-cols-[minmax(0,1fr)_120px] md:items-center"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="rounded bg-brand-soft px-2 py-0.5 font-mono text-[12px] text-brand">
                        {scenario.time}
                      </span>
                      <span className="text-[13px] text-ink-3">{scenario.line}</span>
                    </div>
                    <h2 className="mt-2 text-[19px] font-semibold leading-snug text-ink">
                      {scenario.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-[14px] leading-7 text-ink-2">
                      「{scenario.goal}」
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand">
                      进入场景
                      <ArrowRight size={14} />
                    </span>
                  </div>
                  {thumb ? (
                    <div className="hidden h-[150px] overflow-hidden rounded-lg border border-line bg-canvas md:block">
                      <ProductPicture
                        src={thumb}
                        alt=""
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="hidden h-[150px] items-center justify-center rounded-lg border border-dashed border-line bg-canvas text-center text-[12px] leading-5 text-ink-3 md:flex">
                      界面示意
                      <br />
                      在详情里
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 rounded-2xl border border-line bg-canvas p-6">
          <p className="text-[16px] leading-8 text-ink">
            看完这一天，你就知道它替你接住了什么。这一天的数据，都在你自己那台电脑上。
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <PrimaryDownloadLink className="w-full sm:w-auto" />
            <Link
              to="/self-host"
              className="inline-flex items-center justify-center rounded-full border border-line bg-white px-6 py-3 text-[15px] font-medium text-ink-2 transition-colors hover:border-ink-3/50 hover:text-ink"
            >
              看怎么装
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenariosPage;
