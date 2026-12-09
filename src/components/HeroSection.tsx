import { IMG } from '../data/images';
import { WEDDING } from '../data/wedding';
import { TempleBell } from './SvgSprites';

const GARLAND_CONFIG: Array<{ count: number; cls: string }> = [
  { count: 3, cls: 'g g-l0' },
  { count: 5, cls: 'g g-l1' },
  { count: 4, cls: 'g g-l2' },
  { count: 4, cls: 'g g-r0' },
  { count: 6, cls: 'g g-r1' },
  { count: 3, cls: 'g g-r2' },
];

const FALLING_PETALS = [0, 1, 2, 3, 4, 5];

function GarlandStrand({ count }: { count: number }) {
  const height = count * 27 + 34;
  return (
    <svg width="34" height={height} viewBox={`0 0 34 ${height}`}>
      <line x1="17" y1="0" x2="17" y2={height - 20} stroke="#C6A15B" strokeWidth="1.2" />
      {Array.from({ length: count }, (_, i) => {
        const y = 6 + i * 27;
        const id = i % 3 === 2 ? 'wf' : 'mg';
        return <use key={i} href={`#${id}`} x="3" y={y} width="28" height="28" />;
      })}
      <use href="#wf" x="1" y={height - 36} width="32" height="32" />
    </svg>
  );
}

export function HeroSection() {
  return (
    <header className="band hero" id="top">
      <div className="garlands" aria-hidden="true">
        {GARLAND_CONFIG.map((cfg, idx) => (
          <div key={idx} className={cfg.cls}>
            <GarlandStrand count={cfg.count} />
          </div>
        ))}
      </div>

      <TempleBell className="hero-bell hb-l" />
      <TempleBell className="hero-bell hb-r" />

      <div className="petal-rain" aria-hidden="true">
        {FALLING_PETALS.map((idx) => (
          <svg key={idx} className={`petal petal-${idx}`} viewBox="-18 -18 36 36">
            <use href={idx % 3 === 1 ? '#wf' : '#mg'} x="-18" y="-18" width="36" height="36" />
          </svg>
        ))}
      </div>

      <svg className="foliage l" viewBox="0 0 240 240" aria-hidden="true">
        <use href="#cluster" />
      </svg>
      <svg className="foliage r" viewBox="0 0 240 240" aria-hidden="true">
        <use href="#cluster" />
      </svg>

      <div className="in center">
        <p className="deva mantra rv">{WEDDING.ganeshHeader}</p>
        <p className="kicker rv rv-d1">{WEDDING.kicker}</p>
        <h2 className="hero-names rv rv-d2">
          <span className="script">{WEDDING.brideName}</span>
          <span className="amp">&amp;</span>
          <span className="script">{WEDDING.groomName}</span>
        </h2>
        <div className="rule rv rv-d3" />
        <p className="date rv rv-d35">{WEDDING.dateLong}</p>
        <p className="place rv rv-d4">{WEDDING.heroPlace}</p>
        <figure className="mandap rv rv-d5" aria-label={`${WEDDING.brideName} and ${WEDDING.groomName}`}>
          <div className="m-dome" />
          <div className="m-drape l" />
          <div className="m-drape r" />
          <div className="m-pillar l" />
          <div className="m-pillar r" />
          <div className="m-arch">
            <svg className="m-jharokha" viewBox="0 0 200 100" aria-hidden="true">
              <use href="#jharokhaArch" />
            </svg>
            <img
              id="heroImg"
              className="rv-img"
              src={IMG.hero}
              alt={`${WEDDING.brideName} and ${WEDDING.groomName} walking hand in hand`}
              width={440}
              height={578}
            />
          </div>
          <div className="m-garland" aria-hidden="true">
            {Array.from({ length: 11 }, (_, i) => (
              <svg key={i} viewBox="-18 -18 36 36">
                <use href={i % 2 ? '#wf' : '#mg'} x="-18" y="-18" width="36" height="36" />
              </svg>
            ))}
          </div>
          <div className="m-base" />
        </figure>
      </div>
    </header>
  );
}
