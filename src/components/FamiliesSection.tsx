import { IMG } from '../data/images';
import { WEDDING } from '../data/wedding';
import { PeacockFeather } from './SvgSprites';

export function FamiliesSection() {
  const { invitation, people } = WEDDING;
  const coupleList: Array<{ key: 'bride' | 'groom'; name: string; delayClass: string }> = [
    { key: 'bride', name: WEDDING.brideName, delayClass: '' },
    { key: 'groom', name: WEDDING.groomName, delayClass: 'rv-d15' },
  ];

  return (
    <section className="band light" id="families">
      <div className="in center">
        <div className="invite measure rv">
          <div className="invite-crest">
            <PeacockFeather />
            <p className="deva">{WEDDING.ganeshHeader}</p>
            <PeacockFeather className="flip" />
          </div>
          <div className="rule rv" />
          <p>
            <em>{invitation.blessings}</em>
          </p>
          <p>
            <em>{invitation.deities}</em>
          </p>
          <p className="host">{invitation.hosts}</p>
          <p>{invitation.request}</p>
          <p className="name">{WEDDING.brideName}</p>
          <p>
            <em>{invitation.brideLine}</em>
          </p>
          <p className="invite-with">{invitation.with}</p>
          <p className="name">{WEDDING.groomName}</p>
          <p>
            <em>{invitation.groomLine}</em>
          </p>
          <p className="invite-closing">{invitation.closing}</p>
        </div>

        <div className="people">
          {coupleList.map(({ key, name, delayClass }) => {
            const person = people[key];
            return (
              <article key={key} className={`person rv ${delayClass}`.trim()}>
                <div className="ring">
                  <div className="ring-frame">
                    <img
                      className="rv-img"
                      src={IMG[person.photo]}
                      alt={name}
                      width={320}
                      height={320}
                      loading="lazy"
                    />
                  </div>
                  <svg className="f f1" viewBox="-18 -18 36 36" aria-hidden="true">
                    <use href="#mg" x="-18" y="-18" width="36" height="36" />
                  </svg>
                  <svg className="f f2" viewBox="-18 -18 36 36" aria-hidden="true">
                    <use href="#wf" x="-18" y="-18" width="36" height="36" />
                  </svg>
                </div>
                <h3 className="script">{name}</h3>
                <p className="who">{person.who}</p>
                <p className="measure">{person.intro}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
