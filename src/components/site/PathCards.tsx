import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MECHANISM } from '../../data/site';
import MechanismDiagram from './MechanismDiagram';

const PathCards: React.FC = () => (
  <div>
    <div data-reveal className="rounded-card bg-white p-6 shadow-sh1 md:p-8">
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
