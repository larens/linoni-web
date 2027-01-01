import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVER_OWNED } from '../../data/site';
import { FigNote } from './FigureCaption';

// B10：全页唯一的整幅暗场（#17140F）。左边是承诺，右边两张示意图。
// 图示沿用现有图形语言：1.5px 白描边圆角框、白 5% 药丸行、12.5 白 86/56、琥珀只点真值。
// 两张图并排铺满右侧栏，高度跟着左边卡片列走，整组不越过卡片列的上下缘。

const PhoneDiagram: React.FC = () => (
  <svg
    viewBox="0 0 240 430"
    className="diagram"
    role="img"
    aria-label="示意图：移动端只负责界面，数据不落在手机上"
  >
    <rect
      x="66"
      y="30"
      width="108"
      height="370"
      rx="22"
      fill="none"
      stroke="rgba(255,255,255,.28)"
      strokeWidth="1.5"
    />
    <rect x="106" y="46" width="28" height="6" rx="3" fill="rgba(255,255,255,.18)" />
    {[82, 136, 190, 244, 298].map((y, index) => (
      <rect
        key={y}
        x="82"
        y={y}
        width={index % 2 === 0 ? 76 : 56}
        height="34"
        rx="11"
        fill="rgba(255,255,255,.05)"
      />
    ))}
    <rect x="100" y="360" width="40" height="4" rx="2" fill="rgba(255,255,255,.18)" />
  </svg>
);

const MachineDiagram: React.FC = () => (
  <svg
    viewBox="0 0 240 430"
    className="diagram"
    role="img"
    aria-label="示意图：日程、任务和记忆都在你自己家里那台机器上"
  >
    <rect
      x="34"
      y="30"
      width="172"
      height="370"
      rx="18"
      fill="none"
      stroke="rgba(255,255,255,.28)"
      strokeWidth="1.5"
    />
    <text className="b10-label" x="120" y="70" textAnchor="middle" fill="rgba(255,255,255,.86)">
      家里那台机器
    </text>
    {[
      { label: '日程', y: 92 },
      { label: '任务', y: 172 },
      { label: '记忆', y: 252 },
    ].map((row) => (
      <g key={row.label}>
        <rect x="52" y={row.y} width="136" height="64" rx="12" fill="rgba(255,255,255,.05)" />
        <text className="b10-label" x="70" y={row.y + 39} fill="rgba(255,255,255,.86)">
          {row.label}
        </text>
        <circle cx="170" cy={row.y + 32} r="3" fill="#C97B33" />
      </g>
    ))}
    <rect x="52" y="342" width="136" height="1" fill="rgba(255,255,255,.12)" />
    <circle cx="120" cy="368" r="3.5" fill="rgba(255,255,255,.18)" />
  </svg>
);

const ServerOwnedBlock: React.FC = () => {
  const cards = [...SERVER_OWNED.points, SERVER_OWNED.closing];

  return (
    <div>
      <div className="b10-grid">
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
