import React from 'react';

type SectionShellProps = {
  id?: string;
  tone?: 'paper' | 'paper2' | 'night';
  /** 规范 3.4：区块纵向间距上下不对称，下边距比上边距多 8–12% */
  padding?: string;
  children: React.ReactNode;
  className?: string;
  /** 需要入场状态机时打开（B10 的亮度下沉依赖它） */
  reveal?: boolean;
};

const TONES: Record<NonNullable<SectionShellProps['tone']>, string> = {
  paper: 'bg-paper',
  paper2: 'bg-paper-2',
  night: 'is-night bg-night',
};

const SectionShell: React.FC<SectionShellProps> = ({
  id,
  tone = 'paper',
  padding = 'py-[120px]',
  children,
  className = '',
  reveal = false,
}) => (
  <section id={id} data-reveal={reveal || undefined} className={`${TONES[tone]} ${className}`}>
    <div className={`shell ${padding}`}>{children}</div>
  </section>
);

export default SectionShell;
