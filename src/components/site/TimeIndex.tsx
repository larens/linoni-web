import React from 'react';
import { scenarios } from '../../data/scenarios';

type TimeIndexProps = {
  activeId?: string | null;
};

// B2：六列刻度。当前项除琥珀色外还有 3px 粗线与 aria-current，不靠颜色单独传信息。
const TimeIndex: React.FC<TimeIndexProps> = ({ activeId }) => {
  const handleClick = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(`scenario-${id}`);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#scenario-${id}`);
  };

  return (
    <nav className="rail" aria-label="一天的时刻">
      {scenarios.map((scenario) => (
        <a
          key={scenario.id}
          href={`#scenario-${scenario.id}`}
          onClick={handleClick(scenario.id)}
          data-reveal
          className="rail-item"
          aria-current={activeId === scenario.id ? 'true' : undefined}
        >
          <span className="rail-time block font-mono text-tag tracking-[0.08em] text-ink-4">
            {scenario.time}
          </span>
          <span className="rail-label">{scenario.line}</span>
        </a>
      ))}
    </nav>
  );
};

export default TimeIndex;
