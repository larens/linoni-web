import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STEP_LABELS, type Scenario } from '../../data/scenarios';
import ScenarioMedia from './ScenarioMedia';

const NUMERALS = ['01', '02', '03'];

// 每个时刻一盏光：色温只影响光晕、刻度与引述竖线，页面底色仍是同一张纸
const MOODS: Record<
  Scenario['id'],
  { glow: string; dot: string; rule: string; veil: string; gx: string }
> = {
  morning: {
    glow: 'rgba(255,209,150,0.62)',
    dot: '#C97B33',
    rule: '#C97B33',
    veil: 'rgba(255,243,221,0.30)',
    gx: '80%',
  },
  plan: {
    glow: 'rgba(220,227,233,0.58)',
    dot: '#7C8896',
    rule: '#7C8896',
    veil: 'rgba(240,241,238,0.26)',
    gx: '18%',
  },
  approve: {
    glow: 'rgba(228,222,210,0.55)',
    dot: '#8A7B63',
    rule: '#8A7B63',
    veil: 'rgba(243,240,234,0.26)',
    gx: '80%',
  },
  waiting: {
    glow: 'rgba(220,227,233,0.5)',
    dot: '#7C8896',
    rule: '#7C8896',
    veil: 'rgba(240,241,238,0.24)',
    gx: '18%',
  },
  checkin: {
    glow: 'rgba(233,180,134,0.55)',
    dot: '#A9703C',
    rule: '#A9703C',
    veil: 'rgba(255,238,222,0.26)',
    gx: '80%',
  },
  review: {
    glow: 'rgba(158,182,214,0.34)',
    dot: '#4C6B96',
    rule: '#4C6B96',
    veil: 'rgba(18,26,40,0.36)',
    gx: '18%',
  },
};

type ScenarioBlockProps = {
  scenario: Scenario;
  className?: string;
};

const ScenarioBlock: React.FC<ScenarioBlockProps> = ({ scenario, className = '' }) => {
  // 奇偶镜像：偶数块照片到左边，让六块不是一条竖线排下来
  const flip = scenario.order % 2 === 0;
  const mood = MOODS[scenario.id];

  return (
    <section
      id={`scenario-${scenario.id}`}
      data-scenario={scenario.id}
      data-reveal
      className={`scene ${flip ? 'flip' : ''} ${className}`}
      style={
        {
          '--glow': mood.glow,
          '--dot': mood.dot,
          '--rule': mood.rule,
          '--veil': mood.veil,
          '--gx': mood.gx,
        } as React.CSSProperties
      }
    >
      <div className="shell scene-inner">
        <div className="scene-copy">
          <div className="reveal mb-5 flex items-center gap-3">
            <span className="pill">
              <span className="pill-dot" aria-hidden="true" />
              {scenario.time}
            </span>
            <span className="text-tag text-ink-3">{scenario.line}</span>
          </div>

          <h3 className="serif reveal text-h3 text-ink">{scenario.title}</h3>

          <blockquote className="scene-quote serif reveal">「{scenario.goal}」</blockquote>

          <ol className="steps reveal">
            {scenario.steps.map((step, index) => (
              <li key={step}>
                <span className="lab">
                  {NUMERALS[index]} · {STEP_LABELS[index]}
                </span>
                <p>{step}</p>
              </li>
            ))}
          </ol>

          <p className="reveal mt-[30px] border-t border-line pt-[18px] text-tag leading-[1.7] text-ink-3">
            {scenario.boundary}
          </p>

          <Link to={`/scenarios/${scenario.id}`} className="cta-link mt-[26px]">
            {scenario.cta}
            <ArrowRight size={16} />
          </Link>
        </div>

        <ScenarioMedia scenario={scenario} />
      </div>
    </section>
  );
};

export default ScenarioBlock;
