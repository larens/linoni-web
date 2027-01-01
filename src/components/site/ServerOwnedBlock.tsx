import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVER_OWNED } from '../../data/site';

// B10：全页唯一的整幅暗场（#17140F）。深色下 token 整套切换，
// 卡片用白 8%–10% 描边代替阴影；进入时整块做一次「关灯」式的亮度下沉。
const DataDiagram: React.FC = () => (
  <svg
    viewBox="0 0 920 380"
    className="diagram"
    role="img"
    aria-label="示意图：手机只是窗口，日程、任务和记忆都在你自己那台电脑上"
  >
    {/* 手机 */}
    <rect x="60" y="96" width="140" height="204" rx="16" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1.5" />
    <rect x="104" y="112" width="52" height="6" rx="3" fill="rgba(255,255,255,.18)" />
    <text x="130" y="330" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="rgba(255,255,255,.86)">
      手机
      <tspan fill="rgba(255,255,255,.56)"> · 只是窗口</tspan>
    </text>

    {/* 家里的机器 */}
    <rect x="330" y="70" width="330" height="240" rx="16" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1.5" />
    <text x="495" y="104" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="rgba(255,255,255,.86)">
      你家里那台电脑
    </text>
    {[
      { label: '日程', y: 132 },
      { label: '任务', y: 186 },
      { label: '记忆', y: 240 },
    ].map((row) => (
      <g key={row.label}>
        <rect x="368" y={row.y} width="254" height="34" rx="8" fill="rgba(255,255,255,.05)" />
        <text x="388" y={row.y + 23} fontSize="12.5" fontWeight="500" fill="rgba(255,255,255,.86)">
          {row.label}
        </text>
        <circle cx="600" cy={row.y + 17} r="3" fill="#C97B33" />
      </g>
    ))}

    {/* 中间没有别的服务器 */}
    <path
      className="stroke"
      style={{ ['--len' as string]: 90 }}
      d="M212 198 H318"
      stroke="rgba(255,255,255,.32)"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      className="stroke"
      style={{ ['--len' as string]: 90 }}
      d="M672 198 H778"
      stroke="rgba(255,255,255,.2)"
      strokeWidth="1.5"
      strokeDasharray="6 6"
      strokeLinecap="round"
      fill="none"
    />
    <text x="840" y="192" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="rgba(255,255,255,.56)">
      没有
    </text>
    <text x="840" y="212" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="rgba(255,255,255,.56)">
      我们的
    </text>
  </svg>
);

const ServerOwnedBlock: React.FC = () => {
  const cards = [...SERVER_OWNED.points, SERVER_OWNED.closing];

  return (
    <div>
      <div className="max-w-[760px]">
        <h2 className="text-d2 text-ink">{SERVER_OWNED.title}</h2>
      </div>

      <div data-reveal className="stagger mt-10 grid gap-4 sm:grid-cols-2">
        {cards.map((point, index) => (
          <div key={point} className="rounded-card border border-line bg-white/[0.03] p-6">
            <span className="font-mono text-tag tracking-[0.08em] text-ink-4">
              0{index + 1}
            </span>
            <p className="mt-2.5 text-b text-ink-2">{point}</p>
          </div>
        ))}
      </div>

      <div data-reveal className="mt-10">
        <DataDiagram />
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
