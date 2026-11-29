/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { builds, business, serviceLabels } from '@/lib/site';
import { cine, type CineName } from '@/lib/cine';

/** A graded photograph with its srcset; lazy unless told otherwise. */
function Pic({ name, alt, sizes, eager }: { name: CineName; alt: string; sizes: string; eager?: boolean }) {
  const p = cine(name);
  return <img src={p.src} srcSet={p.srcSet} sizes={sizes} width={p.width} height={p.height} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

/* ---------------------------------------------------------------------
   The promise: one statement that lights up word by word as you read it
   (the kit's word-highlight moment, mounted by /assets/moments/moments.js)
   --------------------------------------------------------------------- */
export function OurPromise() {
  return (
    <section className="promise" id="promise" aria-label="Our promise" data-moment="word-highlight">
      <div className="wrap promise__grid">
        <h2 className="promise__text mo-wh__text">
          Nothing is fitted to your car until you have seen it, held it and <strong>agreed the price</strong>. Then it goes into our own bay, and photos of the work come to you on WhatsApp.
        </h2>
        <div className="promise__foot">
          <p>
            Shine Squad is a unit of <strong>{business.parent}</strong>, {business.parentLine}, since {business.parentSince}.
          </p>
          <a className="textlink" href="#process">
            See how a visit works <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   How a visit works: four steps; pinned and scrubbed on wide screens
   --------------------------------------------------------------------- */
const steps: { title: string; body: string; pic: CineName; alt: string }[] = [
  {
    title: 'Choose from real samples in the studio',
    body: 'Start on WhatsApp or walk in. Everything we fit is on our shelves to see and touch, and we explain each grade.',
    pic: 'care-products',
    alt: 'Glass shelves of Turtle Wax care products in the showroom',
  },
  {
    title: 'Inspect the car, agree the price',
    body: 'We check your car under studio lights, then give you a clear price and ready time before any work starts.',
    pic: 'xuv700',
    alt: 'Silver Mahindra XUV700 under the hexagon lights of the detailing bay',
  },
  {
    title: 'Your car in our bay, with photo updates',
    body: 'Your car stays in our own bay with our team. Progress photos come to you on WhatsApp while we work.',
    pic: 'i20',
    alt: 'Bonnet and grille of a red Hyundai i20 under the hexagon lights of the bay',
  },
  {
    title: 'Handover and a care guide',
    body: 'We walk you round the finished car and hand you a printed care guide for the weeks ahead.',
    pic: 'vitara',
    alt: 'White Maruti Grand Vitara with its door open, ready for handover',
  },
];

export function Journey() {
  return (
    <section className="journey" id="process" aria-labelledby="journey-h" data-journey>
      <div className="wrap journey__grid">
        <header className="journey__head">
          <h2 className="h2" id="journey-h" data-lines>
            How a visit works
          </h2>
          <p className="lede">From the first chat to the handover, you know what is happening to your car and what it will cost.</p>
        </header>
        <ol className="journey__steps">
          {steps.map((s, i) => (
            <li className="step" key={s.title} data-step>
              <figure className="step__pic" data-step-pic>
                <Pic name={s.pic} alt={s.alt} sizes="(min-width: 768px) 50vw, 100vw" />
              </figure>
              <div className="step__text" data-step-text>
                <span className="step__bar" aria-hidden="true" data-step-bar />
                <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Services: six cards, each opening its own page
   --------------------------------------------------------------------- */
const cards: { slug: string; title: string; line: string; pic: CineName; alt: string }[] = [
  {
    slug: 'ceramic-coating',
    title: 'Coating & PPF',
    line: 'Ceramic, graphene and clear film that keep new paint new and bring older paint back.',
    pic: 'harrier',
    alt: 'Front of a black Tata Harrier with its light bar on, in the studio',
  },
  {
    slug: 'car-wrapping',
    title: 'Wraps & tint',
    line: 'A new colour, a black roof or a cooler cabin, with the paint safe underneath.',
    pic: 'porsche',
    alt: 'Dark cherry Porsche Cayenne with tinted windows outside the showroom',
  },
  {
    slug: 'seat-covers-mats',
    title: 'Seat covers & mats',
    line: 'Every grade of leatherette on the wall to touch, then cut for your model.',
    pic: 'seat-covers-wall',
    alt: 'Wall of Top Gear seat covers and floor mats in the showroom',
  },
  {
    slug: 'alloy-wheels',
    title: 'Alloy wheels',
    line: 'A full wall of designs, sized, fitted and balanced for your car.',
    pic: 'alloy-wheels-wall',
    alt: 'Wall of alloy wheel designs in the showroom',
  },
  {
    slug: 'lighting-upgrades',
    title: 'LED lighting',
    line: 'Projector headlamps, fog lamps and ambient light, wired properly and aimed.',
    pic: 'lighting-shelf',
    alt: 'Glass shelves of LED headlamps and tail lamps',
  },
  {
    slug: 'audio-video',
    title: 'Audio & screens',
    line: 'JBL, Pioneer and Moco, heard in the showroom before they go in.',
    pic: 'audio-shelf',
    alt: 'Shelf of JBL speakers and Moco lights in their boxes',
  },
];
const more = ['paint-protection-film', 'window-tinting', 'detail-spa-restoration', 'teflon-coating', 'electrical-headlight-repair', 'maintenance'];

export function Services() {
  return (
    <section className="services sec" id="services" aria-labelledby="services-h">
      <div className="wrap">
        <header className="sec-head">
          <h2 className="h2" id="services-h" data-lines>
            What we fit and protect
          </h2>
          <p className="lede">Each service page lists what the work includes and answers the questions customers ask us most.</p>
        </header>
        <ul className="svc-grid">
          {cards.map((c) => (
            <li key={c.slug}>
              <Link className="svc" href={`/services/${c.slug}`}>
                <span className="svc__pic">
                  <Pic name={c.pic} alt={c.alt} sizes="(min-width: 1024px) 430px, (min-width: 600px) 50vw, 100vw" />
                </span>
                <span className="svc__body">
                  <span className="svc__title">{c.title}</span>
                  <span className="svc__line">{c.line}</span>
                  <span className="svc__arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="svc-more">
          <span>Also at the studio:</span>
          {more.map((slug) => (
            <Link key={slug} className="textlink" href={`/services/${slug}`}>
              {serviceLabels[slug]}
            </Link>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Builds: a wide still, then every filmed car as a line you can open
   --------------------------------------------------------------------- */
export function Builds() {
  return (
    <section className="builds sec" id="builds" aria-labelledby="builds-h" data-builds>
      <div className="wrap">
        <header className="sec-head sec-head--row">
          <div className="sec-head__text">
            <h2 className="h2" id="builds-h" data-lines>
              Recent builds from our studio
            </h2>
            <p className="lede">Each car below was filmed for the {business.parent} YouTube channel, from the first look to the finished job.</p>
          </div>
          <a className="btn" href={business.youtube} target="_blank" rel="noopener noreferrer" data-track="click_youtube">
            Watch the builds on YouTube <span className="btn__arrow" aria-hidden="true">↗</span>
          </a>
        </header>
        <figure className="builds__banner" data-builds-banner>
          <picture>
            <source media="(max-width: 600px)" srcSet={cine('thar-m').srcSet} sizes="100vw" width={390} height={292} />
            <Pic name="thar" alt="Black Mahindra Thar Roxx builds at dusk" sizes="(min-width: 1440px) 1328px, 100vw" />
          </picture>
        </figure>
        <ol className="builds__list">
          {builds.map((b) => (
            <li key={b.id}>
              <a className="build" href={`https://www.youtube.com/watch?v=${b.id}`} target="_blank" rel="noopener noreferrer" data-track="click_youtube">
                <span className="build__car">{b.title}</span>
                <span className="build__work">{b.work}</span>
                <span className="build__go" aria-hidden="true">
                  <ArrowUpRight />
                </span>
                <span className="sr-only">(opens the video on YouTube)</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
