import { WEDDING, type VenueKey } from '../data/wedding';
import { getMapsUrl } from '../utils/weddingHelpers';

function MapArt() {
  return (
    <div className="mapart">
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="200" fill="#F4E7CF" />
        <path
          d="M-10 150C80 120 120 170 220 120S360 60 420 90"
          fill="none"
          stroke="#FFF9EF"
          strokeWidth="16"
        />
        <path d="M60 -10C80 60 130 80 150 210" fill="none" stroke="#FFF9EF" strokeWidth="10" />
        <path d="M280 -10C270 50 300 100 330 210" fill="none" stroke="#FFF9EF" strokeWidth="10" />
        <path d="M-10 60L420 40" stroke="#E6D3AE" strokeWidth="3" fill="none" />
        <rect x="200" y="140" width="70" height="40" rx="8" fill="#E3CFA0" opacity="0.6" />
        <rect x="20" y="20" width="60" height="30" rx="8" fill="#E3CFA0" opacity="0.6" />
        <g className="pin">
          <path
            d="M215 112C198 92 188 80 188 66a27 27 0 0 1 54 0c0 14-10 26-27 46z"
            fill="#701D2B"
          />
          <circle cx="215" cy="66" r="10" fill="#C6A15B" />
        </g>
        <ellipse cx="215" cy="116" rx="14" ry="4" fill="#701D2B" opacity="0.25" />
      </svg>
    </div>
  );
}

export function LocationSection() {
  const mainVenue = WEDDING.venues[WEDDING.mainVenue];
  const otherKey = (Object.keys(WEDDING.venues) as VenueKey[]).find((k) => k !== WEDDING.mainVenue);
  const otherVenue = otherKey ? WEDDING.venues[otherKey] : null;

  return (
    <section className="band light" id="location">
      <div className="in">
        <div className="center rv">
          <h2 className="title">Find Us</h2>
          <p className="sub">{WEDDING.locSub}</p>
          <div className="rule rv" />
        </div>

        <div className="loc" id="locCards">
          <article className="card rv">
            <MapArt />
            <div className="body">
              <h3 className="script">{mainVenue.name}</h3>
              <p className="addr">
                {mainVenue.line1}, {mainVenue.line2}
              </p>
              <div className="acts">
                <a
                  className="btn"
                  href={getMapsUrl(mainVenue)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </article>

          {otherVenue && (
            <article className="card rv rv-d12">
              <div className="body">
                <h3 className="script">{otherVenue.name}</h3>
                <p className="addr">
                  {otherVenue.line1}, {otherVenue.line2}
                </p>
                <p className="addr small loc-prewedding">Pre-wedding ceremonies, 15 to 21 January</p>
                <div className="acts">
                  <a
                    className="btn ghost"
                    href={getMapsUrl(otherVenue)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>

        <p className="note center rv">{WEDDING.mapNote}</p>
      </div>
    </section>
  );
}
