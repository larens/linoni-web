import React, { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVER_OWNED } from '../../data/site';
import Modal from './Modal';

const ServerOwnedBlock: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-16">
      <div>
        <h2 className="text-[26px] font-bold leading-snug tracking-tight text-ink md:text-[32px]">
          {SERVER_OWNED.title}
        </h2>
        <ul className="mt-6 space-y-2.5">
          {SERVER_OWNED.points.map((point) => (
            <li key={point} className="flex gap-2.5 text-[15px] leading-7 text-ink-2">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-7 text-[17px] font-medium leading-8 text-ink">{SERVER_OWNED.closing}</p>
        <Link
          to="/how-it-works#architecture"
          className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-brand hover:text-brand-dark"
        >
          {SERVER_OWNED.linkLabel}
          <ArrowRight size={15} />
        </Link>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-white p-3"
          aria-label="查看架构示意图大图"
        >
          <img
            src={SERVER_OWNED.image.src}
            alt={SERVER_OWNED.image.alt}
            loading="lazy"
            className="mx-auto h-auto max-h-[340px] w-full object-contain"
          />
          <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[11px] text-ink-3 opacity-0 transition-opacity group-hover:opacity-100">
            <Maximize2 size={12} /> 放大
          </span>
        </button>
        <p className="mt-2 text-[12px] leading-5 text-ink-3">
          手机是窗口，日程、聊天和记忆都在你自己那台机器上。
        </p>
      </div>

      <Modal open={open} title={SERVER_OWNED.image.alt} onClose={() => setOpen(false)}>
        <img
          src={SERVER_OWNED.image.src}
          alt={SERVER_OWNED.image.alt}
          className="max-h-[78vh] w-full object-contain"
        />
      </Modal>
    </div>
  );
};

export default ServerOwnedBlock;
