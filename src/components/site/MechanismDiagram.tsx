import React from 'react';

// B9 中文矢量图解（规范 5.4）：只有三色（墨 / 墨三 / 琥珀），描边 1.5，文字 ≥12px。
// /how-it-works 的「三条路径」一节复用同一套图解语言。
const MechanismDiagram: React.FC = () => (
  <svg
    viewBox="0 0 920 420"
    className="diagram"
    role="img"
    aria-label="示意图：先想清楚，再动手去做，机器在你家里，结果回到同一条对话"
  >
    {/* 先想清楚 */}
    <rect x="40" y="150" width="180" height="110" rx="12" fill="none" stroke="rgba(28,26,23,.16)" strokeWidth="1.5" />
    <text x="130" y="196" textAnchor="middle" fontSize="13" fontWeight="500" fill="#1C1A17">
      先想清楚
    </text>
    <text x="130" y="220" textAnchor="middle" fontSize="12.5" fill="rgba(28,26,23,.62)">
      拆成几步 · 花多少
    </text>

    {/* 动手去做：3 个方块，中间那个正在跑 */}
    <rect x="280" y="150" width="200" height="110" rx="12" fill="none" stroke="rgba(28,26,23,.16)" strokeWidth="1.5" />
    <text x="380" y="188" textAnchor="middle" fontSize="13" fontWeight="500" fill="#1C1A17">
      动手去做
    </text>
    <rect x="322" y="206" width="24" height="24" rx="6" fill="none" stroke="rgba(28,26,23,.28)" strokeWidth="1.5" />
    <rect x="368" y="206" width="24" height="24" rx="6" fill="#C97B33" opacity="0.9" />
    <rect x="414" y="206" width="24" height="24" rx="6" fill="none" stroke="rgba(28,26,23,.28)" strokeWidth="1.5" />
    <text x="380" y="250" textAnchor="middle" fontSize="12.5" fill="rgba(28,26,23,.62)">
      同时跑几件
    </text>

    {/* 家里的闲置机器：虚线框 */}
    <rect
      x="540"
      y="110"
      width="300"
      height="190"
      rx="12"
      fill="none"
      stroke="rgba(28,26,23,.28)"
      strokeWidth="1.5"
      strokeDasharray="6 6"
    />
    <text x="690" y="142" textAnchor="middle" fontSize="13" fontWeight="500" fill="#1C1A17">
      家里的闲置机器
    </text>
    <rect x="586" y="168" width="90" height="56" rx="8" fill="none" stroke="rgba(28,26,23,.28)" strokeWidth="1.5" />
    <rect x="704" y="168" width="90" height="56" rx="8" fill="none" stroke="rgba(28,26,23,.16)" strokeWidth="1.5" />
    <text x="631" y="201" textAnchor="middle" fontSize="12.5" fill="rgba(28,26,23,.74)">
      你的电脑
    </text>
    <text x="749" y="201" textAnchor="middle" fontSize="12.5" fill="rgba(28,26,23,.38)">
      闲着的算力
    </text>
    <text x="690" y="252" textAnchor="middle" fontSize="12.5" fill="rgba(28,26,23,.62)">
      手机只是窗口
    </text>

    {/* 连接线 */}
    <path
      className="stroke"
      style={{ ['--len' as string]: 60 }}
      d="M222 205 H272"
      stroke="#C97B33"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      className="stroke"
      style={{ ['--len' as string]: 62 }}
      d="M482 205 H532"
      stroke="#C97B33"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />

    {/* 回到同一条对话 */}
    <path
      className="stroke"
      style={{ ['--len' as string]: 700 }}
      d="M690 302 V360 H130 V268"
      stroke="rgba(28,26,23,.28)"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <text x="410" y="384" textAnchor="middle" fontSize="12.5" fill="rgba(28,26,23,.62)">
      结果回到同一条对话，明天从这儿接着看
    </text>
  </svg>
);

export default MechanismDiagram;
