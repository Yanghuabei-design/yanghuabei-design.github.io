import { useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { journeyData, type JourneyMilestone } from '../data/journey';
import '../styles/journey.css';

const symbols = {
  prp: (
    <>
      <path d="M24 3 43 14v20L24 45 5 34V14Z M24 10v14M11 31l13-7 13 7" />
      <path d="m24 17 6 3.5v7L24 31l-6-3.5v-7Z" fill="currentColor" />
      <circle cx="24" cy="9" r="3" /><circle cx="11" cy="31" r="3" /><circle cx="37" cy="31" r="3" />
    </>
  ),
  slices: (
    <>
      <path d="m24 5 20 10-20 10L4 15Z M4 24l20 10 20-10M4 33l20 10 20-10" />
      <path d="m14 10 20 10M24 25v18" opacity=".65" />
    </>
  ),
  lamp: (
    <>
      <path d="M27 6H6v36h36V21M6 34l12-13 9 10 5-5 10 11" />
      <path d="M36 2q0 11 10 11-10 0-10 11 0-11-10-11 10 0 10-11Z" fill="currentColor" />
      <circle cx="15" cy="14" r="2" />
    </>
  ),
};

function EventMark({ mark }: Pick<JourneyMilestone, 'mark'>) {
  if (mark === 'sjtu' || mark === 'relay') {
    const src = mark === 'sjtu' ? 'logos/sjtu-emblem-white' : 'projects/relay-logo';
    return <img className={'journey-mark ' + mark} src={'./images/' + src + '.svg'} alt="" />;
  }
  return (
    <svg className="journey-mark" viewBox="0 0 48 48" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {symbols[mark]}
    </svg>
  );
}

function CircuitRoot({ index }: { index: number }) {
  // Every trace enters and exits at x=100 so mirrored segments meet across rows.
  const last = index === journeyData.length - 1;
  const fork = index % 3 === 1;
  return (
    <div className="journey-root" aria-hidden="true">
      <svg viewBox="0 0 200 184" fill="none" stroke="currentColor" strokeLinejoin="round">
        <path className="trace trunk" pathLength="1"
          d={'M100 0V16L118 34V68L84 102V133' + (last ? 'L64 153V176' : 'L100 149V184')} />
        <path className="trace branch" pathLength="1" d="M118 34H137L166 63H194" />
        <path className="trace filament" pathLength="1" d="M118 46H137L161 70V86" />
        <path className="trace filament" pathLength="1"
          d={fork ? 'M84 113H65L38 140V160' : 'M100 86H71L46 111H24'} />
        <path className="trace filament" pathLength="1"
          d={fork ? 'M84 124H68L52 140' : 'M71 86L52 105V132'} />
        <path className="trace filament" pathLength="1"
          d="M100 4L91 13V20L109 38V64L75 98V105" />
        <circle className="pad" cx="118" cy="34" r="3.5" />
        <circle className="pad" cx="194" cy="63" r="4" />
        <circle className="via" cx="161" cy="88" r="2" />
        <circle className="via" cx={fork ? 38 : 22} cy={fork ? 162 : 111} r="2" />
        <circle className="via" cx="52" cy={fork ? 140 : 134} r="2" />
        {last && <circle className="pad" cx="64" cy="177" r="3" />}
      </svg>
    </div>
  );
}

function Milestone({ item, index }: { item: JourneyMilestone; index: number }) {
  const row = useRef<HTMLLIElement>(null);
  const visible = useInView(row, { once: true, margin: '0px 0px -72px 0px' });
  const reduced = useReducedMotion();
  return (
    <li ref={row} className="journey-row" data-grown={visible || !!reduced}>
      <CircuitRoot index={index} />
      <article>
        <header>
          <EventMark mark={item.mark} />
          <time dateTime={item.date}>{item.date.replace(/-/g, ' . ')}</time>
        </header>
        <div className="journey-category">{item.category}</div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.figure && (
          <figure className="journey-figure">
            <a href={item.figure.src} target="_blank" rel="noreferrer"
              aria-label={'Open full-size figure: ' + item.figure.alt}>
              <img loading="lazy" src={item.figure.src} alt={item.figure.alt} />
            </a>
            <figcaption>
              <a className="editorial-link" href={'https://arxiv.org/abs/' + item.figure.arxiv}
                target="_blank" rel="noreferrer">
                Preprint · arXiv:{item.figure.arxiv} ↗
              </a>
            </figcaption>
          </figure>
        )}
      </article>
    </li>
  );
}

export function JourneySection() {
  return (
    <section id="journey" className="relative py-24 sm:py-32 bg-[#11191E]/50 border-t border-[rgba(180,200,205,0.12)]">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <SectionHeader index="04 / CHRONOLOGY" title="RESEARCH JOURNEY"
          subtitle="From my first day at SJTU to the people, projects, and papers that shaped my research." />
        <ol className="mx-auto max-w-[1040px]">
          {journeyData.map((item, index) => <Milestone key={item.id} item={item} index={index} />)}
        </ol>
      </div>
    </section>
  );
}
