import { useEffect, useState } from 'react';
import { WEDDING } from '../data/wedding';
import { getCountdownParts } from '../utils/weddingHelpers';

export function CountdownSection({ reducedMotion }: { reducedMotion: boolean }) {
  const [parts, setParts] = useState(() => getCountdownParts(WEDDING.countdownTarget, Date.now()));

  useEffect(() => {
    const update = () => {
      const next = getCountdownParts(WEDDING.countdownTarget, Date.now());
      setParts(next);
      return !next.isOver;
    };

    if (!update()) return;
    const id = window.setInterval(() => {
      if (!update()) {
        window.clearInterval(id);
      }
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  const tiles: Array<{ id: string; label: string; value: string }> = [
    { id: 'cdD', label: 'Days', value: parts.days },
    { id: 'cdH', label: 'Hours', value: parts.hours },
    { id: 'cdM', label: 'Minutes', value: parts.minutes },
    { id: 'cdS', label: 'Seconds', value: parts.seconds },
  ];

  return (
    <section className="band dark" id="countdown">
      <div className="in center">
        <h2 className="title rv">Counting down to the wedding</h2>
        <p className="when rv">{WEDDING.countdownLabel}</p>
        <div id="cdWrap" className={parts.isOver ? 'is-over' : undefined}>
          <div className="count rv" role="timer" aria-label="Time until the wedding">
            {tiles.map((tile) => (
              <div key={tile.id} className="tile">
                <b
                  key={reducedMotion ? tile.id : `${tile.id}-${tile.value}`}
                  id={tile.id}
                  className={reducedMotion ? undefined : 'tick'}
                >
                  {tile.value}
                </b>
                <span>{tile.label}</span>
              </div>
            ))}
          </div>
          <div className="begun">
            <p className="script">The Celebration Has Begun!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
