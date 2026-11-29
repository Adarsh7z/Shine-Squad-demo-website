/* eslint-disable @next/next/no-img-element */
import { business, links } from '@/lib/site';
import { cine } from '@/lib/cine';
import OpenStatus from '../OpenStatus';

/** Visit: where we are and when, the shopfront to look for, and the owner's Google map in the site's dark tones. */
export default function Visit({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const shop = cine('storefront-sign');
  return (
    <section className="visit sec" id="visit" aria-labelledby="visit-h">
      <div className="wrap">
        <header className="sec-head sec-head--row">
          <div className="sec-head__text">
            <OpenStatus />
            <H className="h2" id="visit-h" data-lines>
              Visit the showroom
            </H>
          </div>
          <a className="btn" href={links.directions} target="_blank" rel="noopener noreferrer" data-track="click_directions">
            Get directions <span className="btn__arrow" aria-hidden="true">↗</span>
          </a>
        </header>
        <div className="visit__grid">
          <dl className="visit__rows">
            <div className="visit__row">
              <dt>Address</dt>
              <dd>
                <a href={links.maps} target="_blank" rel="noopener noreferrer" data-track="click_map">
                  {business.address.line1.replace(', Plot No. 70', '')}, {business.address.line2}, {business.address.city} {business.address.postal}
                </a>
              </dd>
            </div>
            <div className="visit__row">
              <dt>Look for</dt>
              <dd>The yellow Shine Squad sign, next to KIMS Hospital</dd>
            </div>
            <div className="visit__row">
              <dt>Hours</dt>
              <dd>
                Monday to Saturday, 10 am – 10 pm
                <br />
                <span className="muted">Sunday closed</span>
              </dd>
            </div>
            <div className="visit__row">
              <dt>Phone and WhatsApp</dt>
              <dd>
                <a href={links.tel} data-track="click_call">
                  {business.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
          <div className="visit__map">
            <iframe src={links.mapEmbed} title="Shine Squad on Google Maps, Minister Road, Secunderabad" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
          <figure className="visit__pic">
            <img src={shop.src} srcSet={shop.srcSet} sizes="(min-width: 1024px) 30vw, (min-width: 600px) 50vw, 100vw" width={shop.width} height={shop.height} alt="The Shine Squad shopfront with its yellow signboard on Minister Road" loading="lazy" decoding="async" />
          </figure>
        </div>
      </div>
    </section>
  );
}
