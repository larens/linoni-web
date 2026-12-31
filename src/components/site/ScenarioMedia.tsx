import React, { useState } from 'react';
import type { Scenario } from '../../data/scenarios';
import UiCard from '../mock/UiCard';
import Modal from './Modal';

type ScenarioMediaProps = {
  scenario: Scenario;
  className?: string;
};

// 场景右侧：4:5 摄影 + 浮起的界面示意卡（规范 5.3 / 6.1）
// 界面卡是 DOM 重绘，点开可以放大看；放大态只是同一组件的另一档宽度。
const ScenarioMedia: React.FC<ScenarioMediaProps> = ({ scenario, className = '' }) => {
  const [open, setOpen] = useState(false);
  const { photo, mock } = scenario;

  return (
    <div className={`scene-media ${className}`}>
      <figure className="shot reveal-photo" style={{ ['--shot-bg' as string]: photo.bg }}>
        <picture>
          <source
            type="image/webp"
            srcSet={`${photo.webp900} 800w, ${photo.webp1200} 1200w`}
            sizes="(max-width: 980px) 100vw, 46vw"
          />
          <img
            src={photo.jpg1200}
            srcSet={`${photo.jpg900} 800w, ${photo.jpg1200} 1200w`}
            sizes="(max-width: 980px) 100vw, 46vw"
            alt={photo.alt}
            width={1200}
            height={1500}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <figcaption className="shot-cap">
          <b>{photo.caption[0]}</b>
          <span>{photo.caption[1]}</span>
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block cursor-zoom-in"
        aria-label={`放大查看界面示意：${scenario.title}`}
      >
        <UiCard id={mock} />
      </button>

      <span className="ui-note">界面示意 · 由设计系统重绘</span>

      <Modal open={open} title={`界面示意 · ${scenario.time}`} onClose={() => setOpen(false)}>
        <UiCard id={mock} visible className="static bottom-auto left-auto right-auto w-full" />
      </Modal>
    </div>
  );
};

export default ScenarioMedia;
