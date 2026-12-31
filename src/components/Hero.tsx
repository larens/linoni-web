import React from 'react';
import { Link } from 'react-router-dom';
import { HERO } from '../data/site';
import { PrimaryDownloadLink } from './DownloadButton';
import ProductPicture from './site/ProductPicture';

const Hero: React.FC = () => {
  return (
    <section className="bg-white pt-28 md:pt-32">
      <div className="mx-auto grid max-w-shell items-center gap-10 px-6 pb-16 pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:gap-14 md:pb-24">
        <div>
          <p className="mb-5 inline-flex items-center rounded-full border border-line px-3 py-1 text-[12px] text-ink-3">
            {HERO.kicker}
          </p>
          <h1 className="text-[32px] font-bold leading-[1.25] tracking-tight text-ink md:text-[46px] md:leading-[1.18]">
            {HERO.title}
          </h1>
          <p className="mt-5 max-w-[560px] text-[16px] leading-8 text-ink-2 md:text-[17px]">
            {HERO.subtitle}
          </p>

          {/* 顺序红线：这段小字里只讲可用性，不讲安装步骤（安装留到 B11） */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PrimaryDownloadLink className="w-full sm:w-auto" label={HERO.primaryCta} />
            <Link
              to="/how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink-2 transition-colors hover:border-ink-3/50 hover:text-ink"
            >
              {HERO.secondaryCta}
            </Link>
          </div>

          <p className="mt-6 text-[13px] text-ink-3">{HERO.footnote}</p>
        </div>

        <div>
          <div
            className="overflow-hidden rounded-2xl border border-line bg-canvas"
            style={{ aspectRatio: '1186 / 802' }}
          >
            <ProductPicture
              src="/images/product/hero-router.png"
              alt={HERO.imageAlt}
              width={1186}
              height={802}
              priority
              className="h-full w-full object-cover"
            />          </div>
          <p className="mt-3 text-[12px] text-ink-3">{HERO.imageCaption}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
