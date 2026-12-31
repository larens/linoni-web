import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MECHANISM } from '../../data/site';
import Modal from './Modal';

const PathCards: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="max-w-[720px]">
        <h2 className="text-[28px] font-bold leading-snug tracking-tight text-ink md:text-[34px]">
          {MECHANISM.title}
        </h2>
        <p className="mt-4 text-[16px] leading-8 text-ink-2">{MECHANISM.subtitle}</p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {MECHANISM.cards.map((card, index) => (
          <div key={card.id} className="rounded-2xl border border-line bg-white p-5">
            <div className="mb-2 flex items-center gap-2">
              <span className="font-mono text-[12px] text-brand">0{index + 1}</span>
              <h3 className="text-[16px] font-semibold text-ink">{card.title}</h3>
            </div>
            <p className="text-[14px] leading-7 text-ink-2">{card.body}</p>
            <p className="mt-3 border-t border-line pt-3 text-[13px] leading-6 text-ink-3">
              {card.not}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid items-start gap-6 rounded-2xl border border-line bg-canvas p-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:p-6">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="overflow-hidden rounded-xl border border-line bg-white"
          aria-label="查看三条路径示意图大图"
        >
          <img
            src={MECHANISM.image.src}
            alt={MECHANISM.image.alt}
            loading="lazy"
            className="h-auto max-h-[380px] w-full object-contain"
          />
        </button>
        <div className="md:pt-2">
          <p className="text-[14px] leading-7 text-ink-2">{MECHANISM.boundary}</p>
          <Link
            to="/how-it-works"
            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-brand hover:text-brand-dark"
          >
            {MECHANISM.cta}
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <Modal open={open} title="三条路径示意" onClose={() => setOpen(false)}>
        <img src={MECHANISM.image.src} alt={MECHANISM.image.alt} className="max-h-[78vh] w-full object-contain" />
      </Modal>
    </div>
  );
};

export default PathCards;
