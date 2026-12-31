import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STEP_LABELS, getNextScenario, getScenario, scenarios } from '../data/scenarios';
import ScreenshotFigure from '../components/site/ScreenshotFigure';
import { PrimaryDownloadLink } from '../components/DownloadButton';

const NUMERALS = ['①', '②', '③'];

const ScenarioDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const scenario = getScenario(id);

  if (!scenario) {
    return <Navigate to="/404" replace />;
  }

  const next = getNextScenario(scenario.id);

  return (
    <article className="bg-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-shell px-6">
        <nav className="mb-8 flex items-center gap-2 text-[13px] text-ink-3" aria-label="面包屑">
          <Link to="/scenarios" className="hover:text-ink">
            助理的一天
          </Link>
          <span>/</span>
          <span className="text-ink-2">{scenario.time}</span>
        </nav>

        <header className="max-w-[720px]">
          <div className="flex items-center gap-3">
            <span className="rounded bg-brand-soft px-2 py-0.5 font-mono text-[12px] text-brand">
              {scenario.time}
            </span>
            <span className="text-[13px] text-ink-3">{scenario.line}</span>
          </div>
          <h1 className="mt-4 text-[30px] font-bold leading-snug tracking-tight text-ink md:text-[40px]">
            {scenario.detail.headline}
          </h1>
          <p className="mt-4 text-[16px] leading-8 text-ink-2">{scenario.detail.lede}</p>
        </header>

        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:gap-14">
          <div>
            <blockquote className="border-l-2 border-brand pl-4 text-[15px] leading-7 text-ink-2">
              「{scenario.goal}」
            </blockquote>

            <ol className="mt-6 space-y-3">
              {scenario.steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-[15px] leading-7 text-ink-2">
                  <span className="mt-0.5 shrink-0 text-[13px] font-medium text-ink-3">
                    {NUMERALS[index]} {STEP_LABELS[index]}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <p className="mt-4 text-[13px] leading-6 text-ink-3">{scenario.boundary}</p>

            <div className="mt-8 space-y-4 border-t border-line pt-6">
              {scenario.detail.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-[15px] leading-8 text-ink-2">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="md:sticky md:top-24 md:self-start">
            <ScreenshotFigure shot={scenario.shot} />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <PrimaryDownloadLink className="w-full sm:w-auto" />
            <Link
              to="/how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2 transition-colors hover:border-ink-3/50 hover:text-ink"
            >
              它怎么做到的
            </Link>
          </div>
          {next ? (
            <Link
              to={`/scenarios/${next.id}`}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand hover:text-brand-dark"
            >
              下一个场景：{next.time}
              <ArrowRight size={15} />
            </Link>
          ) : (
            <Link
              to={`/scenarios/${scenarios[0].id}`}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand hover:text-brand-dark"
            >
              回到第一个场景：{scenarios[0].time}
              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ScenarioDetailPage;
