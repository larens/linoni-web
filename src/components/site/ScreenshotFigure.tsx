import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { Shot } from '../../data/scenarios';
import ScreenshotMock from './ScreenshotMock';
import Modal from './Modal';
import ProductPicture from './ProductPicture';

const NUMERALS = ['①', '②', '③'];

type ScreenshotFigureProps = {
  shot: Shot;
  className?: string;
};

const ScreenshotFigure: React.FC<ScreenshotFigureProps> = ({ shot, className = '' }) => {
  const [open, setOpen] = useState(false);
  const isMock = shot.kind === 'mock';

  return (
    <figure className={className}>
      {shot.kind === 'image' ? (
        <>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-canvas"
            style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
            aria-label={`查看大图：${shot.alt}`}
          >
            <ProductPicture
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              className="h-full w-full object-cover"
            />
            {shot.marks.map((mark) => (
              <span
                key={mark.id}
                aria-hidden="true"
                className="absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-[11px] font-bold leading-none text-white shadow-sm"
                style={{ left: `${mark.x}%`, top: `${mark.y}%` }}
              >
                {mark.id}
              </span>
            ))}
            <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[11px] text-ink-3 opacity-0 transition-opacity group-hover:opacity-100">
              <Maximize2 size={12} /> 放大
            </span>
          </button>
        </>
      ) : (
        <div
          role="img"
          aria-label={shot.alt}
          className="rounded-2xl border border-line bg-canvas p-3 md:p-4"
        >
          <div className="mb-2 flex justify-end">
            <span className="rounded-full border border-line bg-white px-2 py-0.5 text-[10px] font-medium text-ink-3">
              界面示意
            </span>
          </div>
          <ScreenshotMock mock={shot.mock} />
        </div>
      )}

      <figcaption className="mt-3 space-y-1 text-[13px] leading-6 text-ink-3">
        <ol className="space-y-0.5">
          {shot.caption.map((line, index) => (
            <li key={line}>
              <span className="mr-1.5 text-brand">{NUMERALS[index]}</span>
              {line}
            </li>
          ))}
        </ol>
        {isMock && <p className="text-[12px] text-ink-3">界面示意，字段与产品一致。</p>}
      </figcaption>

      {shot.kind === 'image' && (
        <Modal open={open} title={shot.alt} onClose={() => setOpen(false)}>
          <img
            src={shot.src}
            alt={shot.alt}
            className="mx-auto h-auto max-h-[78vh] w-auto max-w-full"
            style={{ touchAction: 'pinch-zoom' }}
          />
        </Modal>
      )}
    </figure>
  );
};

export default ScreenshotFigure;
