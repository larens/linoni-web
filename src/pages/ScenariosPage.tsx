import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { scenarios } from '../data/scenarios';
import { PrimaryDownloadLink } from '../components/DownloadButton';
import { FigMark } from '../components/site/FigureCaption';

const ScenariosPage: React.FC = () => (
  <div className="bg-paper pb-24 pt-[120px]">
    <div className="shell">
      <header className="max-w-[720px]">
        <p className="text-tag tracking-[0.16em] text-ink-3">助理的一天</p>
        <h1 className="mt-3 text-page text-ink">它在一天里的六个位置</h1>
        <p className="mt-4 text-b text-ink-2">
          不是六个功能，是同一条时间线上的六个时刻。往下就是它替你接住的一天。
        </p>
      </header>

      {/* 六宫格：缩略图直接复用场景摄影（同源 4:5 裁剪） */}
      <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((scenario) => (
          <li key={scenario.id}>
            <Link to={`/scenarios/${scenario.id}`} className="group block">
              <figure className="shot is-in" style={{ ['--shot-bg' as string]: scenario.photo.bg }}>
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${scenario.photo.webp900} 800w, ${scenario.photo.webp1200} 1200w`}
                    sizes="(max-width: 980px) 100vw, 30vw"
                  />
                  <img
                    src={scenario.photo.jpg900}
                    srcSet={`${scenario.photo.jpg900} 800w, ${scenario.photo.jpg1200} 1200w`}
                    sizes="(max-width: 980px) 100vw, 30vw"
                    alt={scenario.photo.alt}
                    width={1200}
                    height={1500}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <FigMark caption={scenario.photo.caption} showDesc={false} />
              </figure>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-tag text-amber">{scenario.time}</span>
                <span className="text-tag text-ink-3">{scenario.line}</span>
              </div>
              <h2 className="mt-1.5 text-b font-medium text-ink transition-colors group-hover:text-brand">
                {scenario.title}
              </h2>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[34em] text-b text-ink-2">
          看完这一天，你就知道它替你接住了什么。这一天的数据，都在你自己那台电脑上。
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <PrimaryDownloadLink className="w-full sm:w-auto" />
          <Link to="/self-host" className="btn btn-ghost w-full sm:w-auto">
            看怎么装
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default ScenariosPage;
