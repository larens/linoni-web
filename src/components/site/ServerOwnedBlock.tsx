import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVER_OWNED } from '../../data/site';
import { FigNote } from './FigureCaption';

// B10：全页唯一的整幅暗场（#17140F）。左边是承诺，右边两张示意图。
// 图示沿用现有图形语言：1.5px 白描边圆角框、白 5% 药丸行、12.5 白 86/56、琥珀只点真值。

const PhoneDiagram: React.FC = () => (
  <svg
    viewBox="0 0 380 275"
    className="diagram"
    role="img"
    aria-label="示意图：移动端只负责界面，数据不落在手机上"
  >
    <rect
      x="146"
      y="30"
      width="88"
      height="196"
      rx="16"
      fill="none"
      stroke="rgba(255,255,255,.28)"
      strokeWidth="1.5"
    />
    <rect x="178" y="44" width="24" height="5" rx="2.5" fill="rgba(255,255,255,.18)" />
    {[70, 100, 130, 160].map((y, index) => (
      <rect
        key={y}
        x="160"
        y={y}
        width={index % 2 === 0 ? 60 : 44}
        height="18"
        rx="6"
        fill="rgba(255,255,255,.05)"
      />
    ))}
  </svg>
);

const MachineDiagram: React.FC = () => (
  <svg
    viewBox="0 0 380 275"
    className="diagram"
    role="img"
    aria-label="示意图：日程、任务和记忆都在你自己家里那台机器上"
  >
    <rect
      x="70"
      y="26"
      width="240"
      height="204"
      rx="16"
      fill="none"
      stroke="rgba(255,255,255,.28)"
      strokeWidth="1.5"
    />
    <text className="b10-label" x="190" y="58" textAnchor="middle" fill="rgba(255,255,255,.86)">
      家里那台机器
    </text>
    {[
      { label: '日程', y: 74 },
      { label: '任务', y: 122 },
      { label: '记忆', y: 170 },
    ].map((row) => (
      <g key={row.label}>
        <rect x="92" y={row.y} width="196" height="34" rx="8" fill="rgba(255,255,255,.05)" />
        <text className="b10-label" x="112" y={row.y + 23} fill="rgba(255,255,255,.86)">
          {row.label}
        </text>
        <circle cx="266" cy={row.y + 17} r="3" fill="#C97B33" />
      </g>
    ))}
  </svg>
);

const ServerOwnedBlock: React.FC = () => {
  const cards = [...SERVER_OWNED.points, SERVER_OWNED.closing];

  return (
    <div>
      <div className="b10-grid">
        <div>
          <h2 className="b10-title text-d2 text-ink">{SERVER_OWNED.title}</h2>

          <div data-reveal className="stagger b10-cards">
            {cards.map((point, index) => (
              <div key={point} className="rounded-card border border-line bg-white/[0.03] p-6">
                <span className="font-mono text-tag tracking-[0.08em] text-ink-4">
                  0{index + 1}
                </span>
                <p className="mt-2.5 text-b text-ink-2">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="stagger b10-figs">
          <figure className="b10-fig">
            <PhoneDiagram />
            <FigNote>移动端 · 只是窗口</FigNote>
          </figure>
          <figure className="b10-fig">
            <MachineDiagram />
            <FigNote>家里那台机器 · 日程、任务、记忆都在这儿</FigNote>
          </figure>
        </div>
      </div>

      <div data-reveal className="mt-8">
        <Link to="/how-it-works#architecture" className="cta-link">
          {SERVER_OWNED.linkLabel}
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default ServerOwnedBlock;
