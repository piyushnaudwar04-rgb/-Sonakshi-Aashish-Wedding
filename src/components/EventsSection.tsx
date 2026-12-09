import { WEDDING } from '../data/wedding';
import {
  getEventMotif,
  getMapsUrl,
  getStaggerDelayClass,
  groupEventsByVenue,
} from '../utils/weddingHelpers';
import { CeremonyIcon } from './SvgSprites';

export function EventsSection() {
  const groups = groupEventsByVenue(WEDDING.events, WEDDING.venues);

  return (
    <section className="band sand" id="events">
      <div className="in">
        <div className="center rv">
          <h2 className="title">Wedding Celebrations</h2>
          <p className="sub">{WEDDING.eventsSub}</p>
          <div className="rule rv" />
        </div>

        <div id="eventGroups">
          {groups.map((group) => (
            <div key={group.venueKey} className="venue-group">
              <div className="vhead rv">
                <h3 className="script">{group.venue.name}</h3>
                <p className="addr">
                  {group.venue.line1}, {group.venue.line2}
                </p>
                <a
                  className="lnk"
                  href={getMapsUrl(group.venue)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Directions in Google Maps
                </a>
              </div>

              <div className="days">
                {group.days.map((day, idx) => (
                  <article
                    key={day.date}
                    className={`day${day.isFeatured ? ' feature' : ''} rv ${getStaggerDelayClass(idx)}`}
                  >
                    <svg className="day-wm" viewBox="-200 -200 400 400" aria-hidden="true">
                      <use href="#mandalaSym" x="-200" y="-200" width="400" height="400" />
                    </svg>

                    <div className="day-h">
                      <div className="medal">
                        <b>{day.dayNumber}</b>
                        <span>{day.monthShort}</span>
                      </div>
                      <div>
                        <h3>{day.weekday}</h3>
                        <p>
                          {day.monthLong} · {group.venue.name}
                        </p>
                      </div>
                    </div>

                    {day.list.map((ev, eIdx) => (
                      <div
                        key={`${ev.name}-${eIdx}`}
                        className={`ev${ev.hero ? ' main' : ''} ${getStaggerDelayClass(eIdx, 'ev-s')}`}
                      >
                        <span className="ev-title">
                          <CeremonyIcon motif={getEventMotif(ev.name)} />
                          <span className="n">{ev.name}</span>
                        </span>
                        <span className="t">{ev.time}</span>
                      </div>
                    ))}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
