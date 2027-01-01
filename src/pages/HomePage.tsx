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

      {/* B2 一天的时间线索引：96 / 100，下边距比上边距多 4% */}
      <SectionShell className="border-b border-line" padding="pt-24 pb-[100px]">
        <div className="max-w-[680px]">
          <h2 className="text-d2 text-ink">{TIMELINE_INDEX.title}</h2>
          <p className="mt-3.5 text-b text-ink-3">{TIMELINE_INDEX.subtitle}</p>
        </div>
        <TimeIndex activeId={activeId} />
      </SectionShell>

      {/* B3–B8 六个时刻：每个时刻一盏光，奇偶镜像 */}
      <div>
        {scenarios.map((scenario) => (
          <ScenarioBlock key={scenario.id} scenario={scenario} />
        ))}
      </div>

      {/* B9 它怎么做到的 */}
      <SectionShell id="mechanism" padding="py-24 md:py-[128px]">
        <PathCards />
      </SectionShell>

      {/* B10 它就住在你家一台电脑上：整幅暗场 */}
      <SectionShell id="server-owned" tone="night" padding="py-24 md:py-[120px]" className="night-dip" reveal>
        <ServerOwnedBlock />
      </SectionShell>

      {/* B11 怎么把它装上 */}
      <SectionShell id="deploy" padding="py-24 md:py-[120px]">
        <DeployBlock />
      </SectionShell>

      {/* B12 收口:主张 → 两栏对照 → 按钮 → 一行脚注 */}
      <SectionShell
        id="final"
        tone="paper2"
        padding="pt-[72px] pb-16 min-[981px]:pt-[120px] min-[981px]:pb-24"
        className="border-t border-line"
        reveal
      >
        <FinalCta />
      </SectionShell>
    </>
  );
};

export default HomePage;
