import React from 'react';
import { Link } from 'react-router-dom';
import { mechanismIntro, mechanismSections } from '../data/howItWorks';
import { PrimaryDownloadLink } from '../components/DownloadButton';
import ProductPicture from '../components/site/ProductPicture';

const HowItWorksPage: React.FC = () => {
  return (
    <div className="bg-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-shell px-6">
        <header className="max-w-[760px]">
          <p className="text-[12px] uppercase tracking-[0.16em] text-ink-3">机制</p>
          <h1 className="mt-3 text-[30px] font-bold leading-snug tracking-tight text-ink md:text-[40px]">
            {mechanismIntro.title}
          </h1>
          <p className="mt-4 text-[16px] leading-8 text-ink-2">{mechanismIntro.lede}</p>
        </header>

        <div className="mt-14 space-y-6">
          {mechanismSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-2xl border border-line p-5 md:p-7"
            >
              <div className="grid gap-6 md:grid-cols-[150px_minmax(0,1fr)] md:gap-10">
                <div>
                  <span className="font-mono text-[12px] text-brand">{section.code}</span>
                  <h2 className="mt-1 text-[18px] font-semibold leading-snug text-ink">
                    {section.title}
                  </h2>
                </div>
                <div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <p className="text-[12px] font-medium uppercase tracking-wide text-ink-3">
                        它做什么
                      </p>
                      <p className="mt-1.5 text-[14px] leading-7 text-ink-2">{section.does}</p>
                    </div>
                    <div className="rounded-xl bg-canvas p-4">
                      <p className="text-[12px] font-medium uppercase tracking-wide text-ink-3">
                        它不做什么
                      </p>
                      <p className="mt-1.5 text-[14px] leading-7 text-ink-2">{section.doesNot}</p>
                    </div>
                  </div>

                  {section.image && (
                    <figure className="mt-5">
                      <div className="overflow-hidden rounded-xl border border-line bg-white p-3">
                        <ProductPicture
                          src={section.image.src}
                          alt={section.image.alt}
                          className="h-auto w-full"
                        />
                      </div>
                      <figcaption className="mt-2 text-[12px] text-ink-3">
                        {section.image.caption}
                      </figcaption>
                    </figure>
                  )}

                  {section.extra && (
                    <p className="mt-4 border-l-2 border-line pl-3 text-[13px] leading-6 text-ink-3">
                      {section.extra}
                    </p>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 rounded-2xl border border-line bg-canvas p-6 sm:flex-row sm:items-center">
          <PrimaryDownloadLink className="w-full sm:w-auto" />
          <Link
            to="/self-host"
            className="inline-flex items-center justify-center rounded-full border border-line bg-white px-6 py-3 text-[15px] font-medium text-ink-2 transition-colors hover:border-ink-3/50 hover:text-ink"
          >
            读怎么装
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksPage;
