import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MECHANISM } from '../../data/site';
import MechanismDiagram from './MechanismDiagram';

const PathCards: React.FC = () => (
  <div>
    <div className="max-w-[720px]">
      <h2 className="serif text-d2 text-ink">{MECHANISM.title}</h2>
      <p className="mt-3.5 text-b text-ink-3">{MECHANISM.subtitle}</p>
    </div>

    <div className="mt-10 grid gap-4 md:grid-cols-3">
      {MECHANISM.cards.map((card, index) => (
        <div key={card.id} data-reveal className="rounded-card bg-white p-[22px] shadow-sh1">
          <span className="block font-mono text-tag tracking-[0.06em] text-brand">
            0{index + 1}
          </span>
          <h3 className="mt-2.5 text-b font-medium text-ink">{card.title}</h3>
          <p className="mt-2 text-s text-ink-3">{card.body}</p>
          <p className="mt-3 border-t border-line pt-3 text-tag leading-[1.6] text-ink-3">
            {card.not}
          </p>
        </div>
      ))}
    </div>

    <div data-reveal className="mt-10 rounded-card bg-white p-6 shadow-sh1 md:p-8">
      <MechanismDiagram />
    </div>

    <div data-reveal className="mt-[26px] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="max-w-[52em] text-s text-ink-2">{MECHANISM.boundary}</p>
      <Link to="/how-it-works" className="cta-link shrink-0">
        {MECHANISM.cta}
        <ArrowRight size={16} />
      </Link>
    </div>
  </div>
);

export default PathCards;
