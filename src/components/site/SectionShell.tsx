import React from 'react';

type SectionShellProps = {
  id?: string;
  tone?: 'white' | 'canvas';
  children: React.ReactNode;
  className?: string;
};

const SectionShell: React.FC<SectionShellProps> = ({
  id,
  tone = 'white',
  children,
  className = '',
}) => (
  <section
    id={id}
    className={`${tone === 'canvas' ? 'bg-canvas' : 'bg-white'} ${className}`}
  >
    <div className="mx-auto max-w-shell px-6 py-20 md:py-28">{children}</div>
  </section>
);

export default SectionShell;
