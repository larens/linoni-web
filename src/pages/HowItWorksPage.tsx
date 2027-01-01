import React from 'react';
import { Link } from 'react-router-dom';
import { mechanismIntro, mechanismSections } from '../data/howItWorks';
import { getScenario } from '../data/scenarios';
import { PrimaryDownloadLink } from '../components/DownloadButton';
import MechanismDiagram from '../components/site/MechanismDiagram';
import { FigNote } from '../components/site/FigureCaption';

const SectionFigure: React.FC<{
  figure?: (typeof mechanismSections)[number]['figure'];
}> = ({ figure }) => {
  if (!figure) return null;

  if (figure.kind === 'diagram') {
    return (
      <figure className="mt-6 rounded-card bg-paper-2 p-5">
        <MechanismDiagram showLead={false} />
        <FigNote className="mt-6">{figure.caption}</FigNote>
      </figure>
    );
  }

  const scenario = getScenario(figure.scenarioId);
  if (!scenario) return null;

  return (
    <figure className="mt-6 max-w-[300px]">
      <div className="shot is-in" style={{ ['--shot-bg' as string]: scenario.photo.bg }}>
        <picture>
          <source
            type="image/webp"
            srcSet={`${scenario.photo.webp900} 800w, ${scenario.photo.webp1200} 1200w`}
            sizes="300px"
          />
          <img
            src={scenario.photo.jpg900}
            srcSet={`${scenario.photo.jpg900} 800w, ${scenario.photo.jpg1200} 1200w`}
            sizes="300px"
            alt={scenario.photo.alt}
            width={1200}
            height={1500}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <FigNote>{figure.caption}</FigNote>
    </figure>
  );
};

const HowItWorksPage: React.FC = () => (
  <div className="bg-paper pb-24 pt-[120px]">
    <div className="shell">
      <header className="max-w-[720px]">
        <p className="text-tag tracking-[0.16em] text-ink-3">机制</p>
        <h1 className="mt-3 text-page text-ink">{mechanismIntro.title}</h1>
        <p className="mt-4 text-b text-ink-2">{mechanismIntro.lede}</p>
      </header>

      <div className="mt-14 grid gap-4">
        {mechanismSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            data-reveal
            className="rounded-card bg-white p-6 shadow-sh1 md:p-8"
          >
            <div className="grid gap-6 md:grid-cols-[150px_minmax(0,1fr)] md:gap-12">
              <div>
                <span className="font-mono text-tag text-brand">{section.code}</span>
                <h2 className="mt-1.5 text-lead text-ink">{section.title}</h2>
              </div>

              <div>
                <div className="grid gap-5 md:grid-cols-2 md:gap-8">
                  <div>
                    <p className="text-tag tracking-[0.08em] text-ink-4">它做什么</p>
                    <p className="mt-2 text-b text-ink-2">{section.does}</p>
                  </div>
                  <div className="rounded-ui bg-paper-2 p-4">
                    <p className="text-tag tracking-[0.08em] text-ink-4">它不做什么</p>
                    <p className="mt-2 text-b text-ink-2">{section.doesNot}</p>
                  </div>
                </div>

                <SectionFigure figure={section.figure} />

                {section.extra && (
                  <p className="mt-5 border-l-2 border-line pl-3 text-tag leading-[1.7] text-ink-3">
                    {section.extra}
                  </p>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-center">
        <PrimaryDownloadLink className="w-full sm:w-auto" />
        <Link to="/self-host" className="btn btn-ghost w-full sm:w-auto">
          读怎么装
        </Link>
      </div>
    </div>
  </div>
);

export default HowItWorksPage;
