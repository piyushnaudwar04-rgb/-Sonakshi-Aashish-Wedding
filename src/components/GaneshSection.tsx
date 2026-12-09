import { WEDDING } from '../data/wedding';
import { DiyaLamp, LotusBlooming } from './SvgSprites';

function GaneshaDrawing() {
  const gold = '#C6A15B';
  const fill = 'rgba(198,161,91,.10)';
  const earL = 'M96 96C44 74 10 120 26 184C36 222 82 222 94 186Z';
  const earR = 'M204 96C256 74 290 120 274 184C264 222 218 222 206 186Z';

  return (
    <svg viewBox="0 0 300 340" id="ganeshaSvg" role="img" aria-label="Line drawing of Lord Ganesha in gold">
      <g fill={fill} stroke={gold} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path d={earL} />
        <path d={earR} />
        <path d="M52 118C34 140 36 172 50 192" fill="none" opacity="0.6" />
        <path d="M248 118C266 140 264 172 250 192" fill="none" opacity="0.6" />
        <path d="M104 80C106 50 126 40 150 40C174 40 194 50 196 80C214 120 206 176 190 196L110 196C94 176 86 120 104 80Z" />
        <path d="M104 78L116 38L134 58L150 18L166 58L184 38L196 78Z" />
        <path d="M102 82Q150 62 198 82" fill="none" />
        <circle cx="150" cy="46" r="6" fill={gold} stroke="none" />
        <circle cx="124" cy="62" r="3.4" fill={gold} stroke="none" />
        <circle cx="176" cy="62" r="3.4" fill={gold} stroke="none" />
        <path d="M150 90L150 112M139 94C141 104 144 108 150 112C156 108 159 104 161 94" fill="none" />
        <path d="M116 126Q128 116 140 126M160 126Q172 116 184 126" fill="none" />
        <circle cx="128" cy="127" r="2.6" fill={gold} stroke="none" />
        <circle cx="172" cy="127" r="2.6" fill={gold} stroke="none" />
        <path d="M136 142C130 190 140 226 124 256C114 276 134 292 150 280C160 272 160 258 168 238C176 214 170 176 164 142Z" />
        <path d="M142 160Q150 164 158 160M141 182Q150 186 159 182M140 204Q150 208 160 204" fill="none" opacity="0.6" />
        <path d="M176 168C196 188 200 214 186 232C182 222 178 214 176 206" />
        <path d="M58 340C62 270 100 252 150 252C200 252 238 270 242 340" />
        <path d="M96 262C110 276 126 280 138 280M204 262C190 276 174 280 162 280" fill="none" />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d="M0 0C10 -12 10 -30 0 -44C-10 -30 -10 -12 0 0Z"
            transform={`translate(${150 + i * 30} ${336 - Math.abs(i) * 3}) rotate(${i * 13})`}
            fill="rgba(198,161,91,.16)"
          />
        ))}
      </g>
    </svg>
  );
}

export function GaneshSection() {
  return (
    <section className="band dark" id="ganesh">
      <div className="in center">
        <div className="ganesh-altar rv">
          <DiyaLamp className="altar-diya" />
          <div className="niche">
            <svg className="halo" viewBox="-200 -200 400 400" aria-hidden="true">
              <use href="#mandalaSym" x="-200" y="-200" width="400" height="400" />
            </svg>
            <svg className="niche-jharokha" viewBox="0 0 200 100" aria-hidden="true">
              <use href="#jharokhaArch" />
            </svg>
            <GaneshaDrawing />
          </div>
          <DiyaLamp className="altar-diya" />
        </div>
        <h2 className="title rv">{WEDDING.ganeshLine}</h2>
        <div className="rule rv" />
        <div className="shloka measure rv deva">
          {WEDDING.shloka.map((stanza, idx) => (
            <p key={idx} className={idx > 0 ? 'gap' : undefined}>
              {stanza[0]}
              <br />
              {stanza[1]}
            </p>
          ))}
        </div>
        <div className="lotus-wrap rv">
          <LotusBlooming />
        </div>
      </div>
    </section>
  );
}
