import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STEP_LABELS, getNextScenario, getScenario, scenarios } from '../data/scenarios';
import ScenarioMedia from '../components/site/ScenarioMedia';
import { PrimaryDownloadLink } from '../components/DownloadButton';

const NUMERALS = ['01', '02', '03'];

// 场景详情：与首页同一套组件，只换数据；界面卡放大到 360。
const ScenarioDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const scenario = getScenario(id);

  if (!scenario) {
    return <Navigate to="/404" replace />;
  }

  const next = getNextScenario(scenario.id);

  return (
    <article className="bg-paper pb-24 pt-[120px]">
      <div className="shell">
        <nav className="mb-8 flex items-center gap-2 text-s text-ink-3" aria-label="面包屑">
          <Link to="/scenarios" className="hover:text-ink">
            助理的一天
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink-2">{scenario.time}</span>
        </nav>

        <header className="max-w-[720px]">
          <div className="flex items-center gap-3">
            <span className="pill">
              <span className="pill-dot" aria-hidden="true" />
              {scenario.time}
            </span>
            <span className="text-tag text-ink-3">{scenario.line}</span>
          </div>
          <h1 className="serif mt-4 text-page text-ink">{scenario.detail.headline}</h1>
          <p className="mt-4 text-b text-ink-2">{scenario.detail.lede}</p>
        </header>

        <div className="mt-14 grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.86fr)] md:gap-20">
          <div>
            <blockquote className="scene-quote serif">「{scenario.goal}」</blockquote>

            <ol className="steps">
              {scenario.steps.map((step, index) => (
                <li key={step}>
                  <span className="lab">
                    {NUMERALS[index]} · {STEP_LABELS[index]}
                  </span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>

            <p className="mt-[30px] border-t border-line pt-[18px] text-tag leading-[1.7] text-ink-3">
              {scenario.boundary}
            </p>

            <div className="mt-8 grid gap-4">
              {scenario.detail.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-b text-ink-2">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="md:sticky md:top-24 md:self-start">
            <ScenarioMedia scenario={scenario} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <PrimaryDownloadLink className="w-full sm:w-auto" />
            <Link to="/how-it-works" className="btn btn-ghost w-full sm:w-auto">
              它怎么做到的
            </Link>
          </div>
          {next ? (
            <Link to={`/scenarios/${next.id}`} className="cta-link">
              下一个场景：{next.time}
              <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to={`/scenarios/${scenarios[0].id}`} className="cta-link">
              回到第一个场景：{scenarios[0].time}
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ScenarioDetailPage;
