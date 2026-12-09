import React from 'react';
import { WEDDING } from '../data/wedding';
import { sanitizeTelHref } from '../utils/weddingHelpers';
import { DiyaLamp, LotusBlooming } from './SvgSprites';

export function BlessingsSection() {
  const { invitationBy } = WEDDING;

  return (
    <section className="band dark bless" id="blessings">
      <svg className="corner l" viewBox="0 0 240 240" aria-hidden="true">
        <use href="#cluster" />
      </svg>
      <svg className="corner r" viewBox="0 0 240 240" aria-hidden="true">
        <use href="#cluster" />
      </svg>

      <div className="in center">
        <p className="deva rv">{WEDDING.ganeshHeader}</p>
        <h2 className="title rv bless-title">{WEDDING.closing}</h2>
        <p className="script names rv">
          <span>{WEDDING.brideName}</span> &amp; <span>{WEDDING.groomName}</span>
        </p>
        <p className="date rv">{WEDDING.dateLong}</p>
        <div className="rule rv" />

        <div className="fam rv">
          {WEDDING.familiesBlocks.map((block) => (
            <div key={block.h}>
              <h3>{block.h}</h3>
              <p>{block.t}</p>
            </div>
          ))}
        </div>

        <div className="by rv">
          <p>
            <b>Invitation by {invitationBy.name}</b>
          </p>
          <p className="bless-line">{invitationBy.address}</p>
          <p className="bless-line">
            {invitationBy.phones.map((phone, idx) => (
              <React.Fragment key={phone}>
                {idx > 0 && ' \u00A0·\u00A0 '}
                <a href={sanitizeTelHref(phone)}>{phone}</a>
              </React.Fragment>
            ))}
          </p>
        </div>

        <div className="gate-diyas rv" aria-hidden="true">
          <DiyaLamp />
          <LotusBlooming />
          <DiyaLamp />
        </div>

        <p className="foot rv">{WEDDING.footer}</p>
      </div>
    </section>
  );
}
