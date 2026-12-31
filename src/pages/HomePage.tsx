import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import SectionShell from '../components/site/SectionShell';
import TimeIndex from '../components/site/TimeIndex';
import ScenarioBlock from '../components/site/ScenarioBlock';
import PathCards from '../components/site/PathCards';
import ServerOwnedBlock from '../components/site/ServerOwnedBlock';
import DeployBlock from '../components/site/DeployBlock';
import FinalCta from '../components/site/FinalCta';
import { useScenarioStatus } from '../components/site/scenarioStatus';
import { scenarios } from '../data/scenarios';
import { TIMELINE_INDEX } from '../data/site';

const HomePage: React.FC = () => {
  const { setActiveTime } = useScenarioStatus();
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-scenario]');
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.getAttribute('data-scenario'));
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const active = scenarios.find((scenario) => scenario.id === activeId);
    setActiveTime(active ? active.time : null);
    return () => setActiveTime(null);
  }, [activeId, setActiveTime]);

  return (
    <>
      <Hero />

      {/* B2 一天的时间线索引 */}
      <SectionShell className="border-t border-line">
        <div className="mb-8 max-w-[680px]">
          <h2 className="text-[24px] font-bold tracking-tight text-ink md:text-[28px]">
            {TIMELINE_INDEX.title}
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-ink-2">{TIMELINE_INDEX.subtitle}</p>
        </div>
        <TimeIndex activeId={activeId} />
      </SectionShell>

      {/* B3–B8 六个时刻 */}
      <SectionShell className="border-t border-line pt-4 md:pt-6">
        {scenarios.map((scenario) => (
          <ScenarioBlock key={scenario.id} scenario={scenario} />
        ))}
      </SectionShell>

      {/* B9 它怎么做到的 */}
      <SectionShell className="border-t border-line" id="mechanism">
        <PathCards />
      </SectionShell>

      {/* B10 它就住在你家一台电脑上 */}
      <SectionShell tone="canvas" id="server-owned">
        <ServerOwnedBlock />
      </SectionShell>

      {/* B11 怎么把它装上 */}
      <SectionShell className="border-t border-line" id="deploy">
        <DeployBlock />
      </SectionShell>

      {/* B12 收口 */}
      <SectionShell tone="canvas" id="final">
        <FinalCta />
      </SectionShell>
    </>
  );
};

export default HomePage;
