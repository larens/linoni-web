import React from 'react';
import { MECHANISM } from '../../data/site';

// B9 三条路径：文字全部走 DOM，内联 SVG 只画竖轴的四段线与三个节点，图内没有 text。
// 尺寸 64×324，行高 108×3，节点落在每行中线（54 / 162 / 270）。
const SEGMENTS = ['M32 0V54', 'M32 54V162', 'M32 162V270', 'M32 270V324'];
const NODES = [54, 162, 270];
// 琥珀只给「写操作审批」这条支线：第三段线与第三个节点
const ACCENT_ID = 'approve';
const ACCENT_SEGMENT = 2;
const ACCENT_NODE = 2;

type MechanismDiagramProps = {
  /** /how-it-works 里已有小节标题，不再重复左侧标题列 */
  showLead?: boolean;
};

const MechanismDiagram: React.FC<MechanismDiagramProps> = ({ showLead = true }) => (
  <div className={`b9${showLead ? '' : ' is-compact'}`}>
    {showLead && (
      <div className="b9-lead">
        <h2 className="b9-title">{MECHANISM.title}</h2>
        <p className="b9-lede">{MECHANISM.subtitle}</p>
      </div>
    )}

    <svg
      className="b9-spine"
      viewBox="0 0 64 324"
      width="64"
      height="324"
      aria-hidden="true"
      focusable="false"
    >
      {SEGMENTS.map((d, index) => (
        <path
          key={d}
          className={`b9-line${index === ACCENT_SEGMENT ? ' is-accent' : ''}`}
          d={d}
          pathLength={1}
          fill="none"
        />
      ))}
      {NODES.map((cy, index) => (
        <circle
          key={cy}
          className={`b9-node${index === ACCENT_NODE ? ' is-accent' : ''}`}
          cx="32"
          cy={cy}
          r="2.5"
        />
      ))}
    </svg>

    <ol className="b9-rows">
      {MECHANISM.cards.map((card, index) => (
        <li key={card.id} className={`b9-row${card.id === ACCENT_ID ? ' is-accent' : ''}`}>
          <span className="b9-index" aria-hidden="true">
            {`0${index + 1}`}
          </span>
          <div>
            <h3 className="b9-name">{card.title}</h3>
            <p className="b9-desc">{card.body}</p>
          </div>
          <p className="b9-result">{card.not}</p>
        </li>
      ))}
    </ol>
  </div>
);

export default MechanismDiagram;
