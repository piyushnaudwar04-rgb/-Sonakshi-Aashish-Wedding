import { useEffect, useRef } from 'react';
import { WEDDING } from '../data/wedding';
import { DiyaLamp, MandalaPaths, TempleBell } from './SvgSprites';

interface WeddingGateProps {
  isOpen: boolean;
  isDone: boolean;
  onOpen: () => void;
}

export function WeddingGate({ isOpen, isDone, onOpen }: WeddingGateProps) {
  const openBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (isOpen || isDone) return;
    const timer = window.setTimeout(() => {
      try {
        openBtnRef.current?.focus({ preventScroll: true });
      } catch {
        // Ignore focus errors in headless environments
      }
    }, 50);
    return () => window.clearTimeout(timer);
  }, [isOpen, isDone]);

  const gateClass = ['gate', isOpen ? 'open' : '', isDone ? 'done' : ''].filter(Boolean).join(' ');

  return (
    <div className={gateClass} id="gate" role="dialog" aria-label="Wedding invitation" aria-hidden={isDone}>
      <div className="door l" />
      <div className="door r" />
      <div className="gate-in">
        <div className="gate-bells" aria-hidden="true">
          <TempleBell className="gate-bell b-l" />
          <TempleBell className="gate-bell b-r" />
        </div>
        <div className="mandala" aria-hidden="true">
          <svg viewBox="-200 -200 400 400">
            <MandalaPaths animated />
          </svg>
        </div>
        <p className="deva gate-mantra">{WEDDING.ganeshHeader}</p>
        <p className="kicker gate-kicker">{WEDDING.kicker}</p>
        <h1 className="gate-names" aria-label={`${WEDDING.brideName} and ${WEDDING.groomName}`}>
          <span className="script">{WEDDING.brideName}</span>
          <span className="amp">&amp;</span>
          <span className="script">{WEDDING.groomName}</span>
        </h1>
        <p className="gate-date">{WEDDING.dateShort}</p>
        <button ref={openBtnRef} className="btn gold" id="openBtn" type="button" onClick={onOpen}>
          Open Invitation
        </button>
        <p className="small gate-hint">Tap to open. Music starts when you do.</p>
        <div className="gate-diyas" aria-hidden="true">
          <DiyaLamp />
          <DiyaLamp />
        </div>
      </div>
    </div>
  );
}
