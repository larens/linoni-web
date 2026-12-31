import React from 'react';
import { scenarios } from '../../data/scenarios';

type TimeIndexProps = {
  activeId?: string | null;
};

const TimeIndex: React.FC<TimeIndexProps> = ({ activeId }) => {
  const handleClick = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(`scenario-${id}`);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#scenario-${id}`);
  };

  return (
    <div className="-mx-6 overflow-x-auto px-6 pb-2">
      <ul className="flex min-w-[720px] gap-3 md:min-w-0">
        {scenarios.map((scenario) => {
          const isActive = activeId === scenario.id;
          return (
            <li key={scenario.id} className="flex-1">
              <a
                href={`#scenario-${scenario.id}`}
                onClick={handleClick(scenario.id)}
                className={`flex h-full flex-col gap-1 rounded-xl border px-4 py-3 transition-colors ${
                  isActive
                    ? 'border-brand bg-brand-soft'
                    : 'border-line bg-white hover:border-ink-3/40'
                }`}
              >
                <span
                  className={`font-mono text-[12px] ${isActive ? 'text-brand' : 'text-ink-3'}`}
                >
                  {scenario.time}
                </span>
                <span className="text-[13px] leading-5 text-ink-2">{scenario.line}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TimeIndex;
