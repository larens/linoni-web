import React from 'react';

// 图注分四级：A 图题 / B 旁注 / C 图内标注 / D 出处。
// 编号只给 A，且只给正文点名的图；场景摄影用时刻做索引、界面示意用状态标签，都不编号。

type FigTitleProps = {
  /** 两位等宽编号，例如 Fig. 01 */
  index?: string;
  children: React.ReactNode;
  className?: string;
};

export const FigTitle: React.FC<FigTitleProps> = ({ index, children, className = '' }) => (
  <figcaption className={`fig-title ${className}`}>
    {index && <span className="fig-num">{index}</span>}
    <span>{children}</span>
  </figcaption>
);

type FigNoteProps = {
  children: React.ReactNode;
  /** 图注与图的间距：摄影图 12px（默认），DOM 图表 24px */
  className?: string;
};

export const FigNote: React.FC<FigNoteProps> = ({ children, className = '' }) => (
  <figcaption className={`fig-note ${className}`}>{children}</figcaption>
);

type FigSourceProps = {
  children: React.ReactNode;
  className?: string;
};

export const FigSource: React.FC<FigSourceProps> = ({ children, className = '' }) => (
  <figcaption className={`fig-source ${className}`}>{children}</figcaption>
);

// 场景摄影的标注：把「07:30 · 早餐桌」拆成时刻与对象两段。
// 索引用时刻或状态标签，都不编号。
type FigMarkProps = {
  caption: [string, string];
  /** 缩略图只留索引与对象，不带解释那一行 */
  showDesc?: boolean;
};

export const FigMark: React.FC<FigMarkProps> = ({ caption, showDesc = true }) => {
  const [index, ...rest] = caption[0].split(' · ');

  return (
    <figcaption className="fig-mark">
      <span className="fig-mark-line">
        <span className="fig-mark-num">{index}</span>
        <span>{rest.join(' · ')}</span>
      </span>
      {showDesc && <span className="fig-mark-desc">{caption[1]}</span>}
    </figcaption>
  );
};
