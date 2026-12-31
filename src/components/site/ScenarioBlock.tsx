import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STEP_LABELS, type Scenario } from '../../data/scenarios';
import ScreenshotFigure from './ScreenshotFigure';

const NUMERALS = ['①', '②', '③'];

type ScenarioBlockProps = {
  scenario: Scenario;
  className?: string;
};

const ScenarioBlock: React.FC<ScenarioBlockProps> = ({ scenario, className = '' }) => {
  const shotOnRight = scenario.order % 2 === 1;

  return (
    <section
      id={`scenario-${scenario.id}`}
      data-scenario={scenario.id}
      className={`scroll-mt-24 border-t border-line py-14 first:border-t-0 md:py-20 ${className}`}
    >
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] md:gap-14">
        <div className={shotOnRight ? '' : 'md:order-2'}>
          <div className="mb-3 flex items-center gap-3">
            <span className="rounded bg-brand-soft px-2 py-0.5 font-mono text-[12px] text-brand">
              {scenario.time}
            </span>
            <span className="text-[13px] text-ink-3">{scenario.line}</span>
          </div>

          <h3 className="text-[24px] font-bold leading-snug tracking-tight text-ink md:text-[28px]">
            {scenario.title}
          </h3>

          <blockquote className="mt-5 border-l-2 border-brand pl-4 text-[15px] leading-7 text-ink-2">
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
        </div>

        <div className={shotOnRight ? 'md:order-2' : 'md:order-1'}>
          <ScreenshotFigure shot={scenario.shot} />
        </div>
      </div>

      <div className="mt-8 md:mt-10">
        <Link
          to={`/scenarios/${scenario.id}`}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand hover:text-brand-dark"
        >
          {scenario.cta}
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
};

export default ScenarioBlock;
