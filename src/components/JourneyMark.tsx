import { useId } from 'react';
import type { JourneyMilestone } from '../data/journey';

type Mark = JourneyMilestone['mark'];

function ResearchSymbol({ mark, metal }: {
  mark: Exclude<Mark, 'sjtu' | 'relay'>;
  metal: string;
}) {
  switch (mark) {
    case 'prp':
      // Three agents route through a shared processor.
      return (
        <>
          <path d="M0 -53 46 -26.5V26.5L0 53 -46 26.5V-26.5Z" fill="#15232a" stroke={metal} strokeWidth="2.8"/>
          {[0, 120, 240].map(angle => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M-38 -17V-22L-12 -37M12 -37 38 -22V-17" stroke="#749099" strokeWidth="1.6"/>
              <path d="M0 -30V-10M8 -27 27 7V15" stroke={metal} strokeWidth="3"/>
              <path d="M-8 -29H-16L-29 -7V1" stroke="#8facb5" strokeWidth="1.7"/>
              <circle cx="-29" cy="1" r="2.6" fill="#bdd0d4"/>
              <circle cy="-32" r="9" fill="#0f1a20" stroke="#c0d4d8" strokeWidth="2.6"/>
              <circle cy="-32" r="4.2" fill={angle === 0 ? '#b76156' : '#95b7bf'}/>
            </g>
          ))}
          <path d="M0 -13 11 -6.5V6.5L0 13 -11 6.5V-6.5Z" fill="#773939" stroke="#d58b78" strokeWidth="2"/>
          <path d="M0 -8Q1 -1 8 0Q1 1 0 8Q-1 1 -8 0Q-1 -1 0 -8" fill="#f2d7c8"/>
        </>
      );
    case 'slices':
      return (
        <>
          {[22, 0, -22].map(y => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M-50 0 0 -24 50 0V7L0 32 -50 7Z" fill={y === 0 ? '#803e3b' : '#263e48'} stroke="#0e151a" strokeWidth="2"/>
              <path d="M-50 0 0 -24 50 0 0 25Z" fill={y === -22 ? '#334e59' : '#182a33'}
                stroke={y === 0 ? '#c47867' : metal} strokeWidth="2.8"/>
              <path d="M0 25V31M-38 6V12M38 6V12" stroke="#bdd1d3" strokeWidth="2"/>
            </g>
          ))}
          <path d="M-24 -22 0 -34 24 -22 0 -10Z M-24 -22H24M0 -34V-10" stroke="#a3bdc4" strokeWidth="2"/>
          {[[0,-34],[-24,-22],[24,-22],[0,-10]].map(([x,y]) =>
            <circle key={x + ',' + y} cx={x} cy={y} r="3.4" fill="#dce6e4" />)}
          <path d="M-8 -22 0 -27 8 -22 0 -17Z" fill="#ac564d" stroke="#e6b4a4" strokeWidth="1.5"/>
        </>
      );
    case 'lamp':
      return (
        <>
          <path d="M-49 -20V-44H-25M-49 20V44H-25M25 44H49V20" stroke={metal} strokeWidth="3.5"/>
          <g transform="translate(-3 2)">
            {[0, 60, 120, 180, 240, 300].map(angle => (
              <path key={angle} transform={`rotate(${angle})`}
                d="M-34.6 -20A40 40 0 0 1 0 -40L17 -10H-5L-19 14Z"
                fill={angle === 60 ? '#974b45' : metal} stroke="#101c22" strokeWidth="2.4"/>
            ))}
            <circle r="15" fill="#0e191f" stroke="#96adb4" strokeWidth="1.6"/>
            <path d="M0 -12Q1 -1 11 0Q1 1 0 12Q-1 1 -11 0Q-1 -1 0 -12" fill="#dae9e9"/>
          </g>
          <path d="M36 -54Q38 -36 53 -34Q38 -32 36 -14Q34 -32 19 -34Q34 -36 36 -54Z"
            fill="#d89b83" stroke="#10191d" strokeWidth="2"/>
          <path d="M11 -49V-39M6 -44H16" stroke="#ccdfe0" strokeWidth="2.5"/>
        </>
      );
  }
}

export function JourneyMark({ mark }: { mark: Mark }) {
  const id = useId();
  if (mark === 'sjtu' || mark === 'relay') {
    const src = mark === 'sjtu' ? 'logos/sjtu-emblem-white' : 'projects/relay-logo';
    return <img className={'journey-mark ' + mark} src={'./images/' + src + '.svg'} alt="" />;
  }
  return (
    <svg className="journey-mark research-symbol" viewBox="-56 -56 112 112" aria-hidden="true"
      fill="none" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e2e9e6"/><stop offset=".5" stopColor="#9fbcc4"/><stop offset="1" stopColor="#587782"/>
        </linearGradient>
      </defs>
      <ResearchSymbol mark={mark} metal={`url(#${id})`} />
    </svg>
  );
}
