'use client';

import { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import { MapPin, Pause, Play } from 'lucide-react';
import { HERO_POSTER, HERO_VIDEO, HERO_VIDEO_AV1, HERO_VIDEO_AV1_TYPE, MAIN_ACTION, links } from '@/lib/site';
import { useOpenStatus } from '../OpenStatus';

/**
 * The first screen: the background film, the name set large across the top, and the offer
 * bottom left. The film always plays: play() runs on mount and again on every pause, ended,
 * loadedmetadata and canplay event, when the tab comes back, and from a one-second watchdog.
 * Only the visitor can stop it, with the small button (and visitors who ask their device for
 * reduced motion start on a still frame). The film's first frame shows at once as the poster; the
 * film itself is attached once the page has loaded, so on a slow phone its 6 MB never competes
 * with the first paint, and it takes over from the poster without a seam.
 */
export default function Hero() {
  preload(HERO_POSTER, { as: 'image', fetchPriority: 'high' });
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [paused, setPaused] = useState(false);
  const status = useOpenStatus();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // React doesn't always write the muted attribute; autoplay needs it
    v.defaultMuted = true;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      userPaused.current = true;
      setPaused(true);
      v.pause();
    }

    const play = () => {
      if (userPaused.current) return;
      const p = v.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') play();
    };

    const resume = ['pause', 'ended', 'loadedmetadata', 'canplay'] as const;
    resume.forEach((e) => v.addEventListener(e, play));
    document.addEventListener('visibilitychange', onVisible);
    const watchdog = window.setInterval(() => {
      if (v.paused) play();
    }, 1000);
    const attach = () => {
      if (!v.getAttribute('src')) {
        v.src = v.canPlayType(HERO_VIDEO_AV1_TYPE) ? HERO_VIDEO_AV1 : HERO_VIDEO;
        // a new source re-arms the autoplay attribute: a visitor who paused (or asked for reduced motion) stays paused
        if (userPaused.current) v.pause();
      }
      play();
    };
    if (document.readyState === 'complete') attach();
    else window.addEventListener('load', attach, { once: true });
    play();

    return () => {
      resume.forEach((e) => v.removeEventListener(e, play));
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('load', attach);
      window.clearInterval(watchdog);
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (userPaused.current) {
      userPaused.current = false;
      setPaused(false);
      const p = v.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      userPaused.current = true;
      setPaused(true);
      v.pause();
    }
  };

  return (
    <section className="hero" data-enter data-hero aria-labelledby="hero-h">
      <div className="hero__media" data-hero-media>
        <video
          ref={ref}
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_POSTER}
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          data-hero-video
        />
        <div className="hero__shade" aria-hidden="true" />
      </div>

      <p className="hero__giant" aria-hidden="true" data-hero-giant>
        <span className="mask">
          <span className="word">SHINE</span>
        </span>{' '}
        <span className="mask">
          <span className="word">SQUAD</span>
        </span>
      </p>

      <div className="hero__copy" data-hero-copy>
        <h1 className="hero__title" id="hero-h">
          Car detailing and decor in Secunderabad
        </h1>
        <p className="hero__sub">
          Coatings, PPF, wraps, interiors and audio on Minister Road, next to KIMS. You choose from real samples and agree the price before any work starts.
        </p>
        <div className="hero__actions">
          <a href="#book" className="btn">
            {MAIN_ACTION} <span className="btn__arrow" aria-hidden="true">↗</span>
          </a>
          <a className="hero__visit" href={links.directions} target="_blank" rel="noopener noreferrer" data-track="click_directions">
            <span className="hero__visit-pin" aria-hidden="true">
              <MapPin />
            </span>
            <span className="hero__visit-text">
              <span className="hero__visit-label">
                Visit the showroom <span className="btn__arrow" aria-hidden="true">↗</span>
              </span>
              <span className="hero__visit-meta">
                <span className={`dot${status?.open ? ' dot--ok' : ''}`} aria-hidden="true" />
                {status ? (status.detail ? `${status.label} · ${status.detail}` : status.label) : 'Mon–Sat · 10 AM – 10 PM'}
              </span>
            </span>
            <span className="sr-only">(opens directions in Google Maps)</span>
          </a>
        </div>
      </div>

      <button type="button" className="hero__pause" onClick={toggle} aria-label={paused ? 'Play the background film' : 'Pause the background film'}>
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </section>
  );
}
