'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Strong ease-out for things arriving (Emil Kowalski's rule); scrubbed travel stays linear. */
const OUT = 'expo.out';
/** A step you are not on rests at this opacity: its body text still reads at 7:1 on the ground. */
const REST = 0.8;
const glide = (t: number) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2); // easeInOutQuart

/**
 * The motion layer. Lenis gives the scroll its weight; GSAP ScrollTrigger runs the few scenes:
 * the hero film receding as you leave it, the four visit
 * steps pinned and wiped one into the next, the builds still settling, the footer name rising.
 * Headings rise out of a mask once. Nothing runs under prefers-reduced-motion (html never gets
 * the .motion class) and every section reads complete without it.
 */
export default function Motion() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scroll, created once for the whole visit
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('motion')) return;
    ScrollTrigger.config({ ignoreMobileResize: true });
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const onCmd = (e: Event) => ((e as CustomEvent).detail === 'stop' ? lenis.stop() : lenis.start());
    window.addEventListener('ss:lenis', onCmd);
    return () => {
      window.removeEventListener('ss:lenis', onCmd);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // In-page links glide to their section (and move focus there); "Back to top" glides to the top
  useEffect(() => {
    const reduce = () => !document.documentElement.classList.contains('motion');
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target === '_blank') return;
      const href = a.getAttribute('href') || '';
      const lenis = lenisRef.current;
      // a link in the open menu: Lenis is stopped, and restarting it later would cancel the glide, so restart
      // it just before gliding (and only then: a Call link in the menu must leave the page locked)
      const wake = () => {
        if (lenis && lenis.isStopped) lenis.start();
      };

      if (a.hasAttribute('data-top')) {
        e.preventDefault();
        wake();
        if (lenis) lenis.scrollTo(0, { duration: 1.6, easing: glide, force: true });
        else window.scrollTo({ top: 0 });
        document.querySelector<HTMLElement>('.skip-link')?.focus({ preventScroll: true });
        return;
      }

      let hash = '';
      if (href.startsWith('#')) hash = href;
      else if (href.startsWith('/#') && window.location.pathname === '/') hash = href.slice(1);
      if (hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;

      e.preventDefault();
      wake();
      if (lenis) lenis.scrollTo(target, { duration: 1.5, easing: glide, force: true });
      else target.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' });
      window.history.replaceState(window.history.state, '', hash);
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // The scenes, rebuilt for every page
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('motion')) return;
    let ctx: gsap.Context | undefined;
    let cancelled = false;

    const build = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        const q = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));

        /* ---------- headings rise out of a mask, once ---------- */
        q('[data-lines]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.25,
                ease: OUT,
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          });
        });

        /* ---------- hero: the film recedes into a card, the name lifts away ---------- */
        const hero = q('[data-hero]')[0];
        if (hero) {
          const media = hero.querySelector('[data-hero-media]');
          const video = hero.querySelector('[data-hero-video]');
          const giant = hero.querySelector('[data-hero-giant]');
          const copy = hero.querySelector('[data-hero-copy]');
          const pause = hero.querySelector('.hero__pause');
          gsap
            .timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
            .fromTo(media, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(0% 2.5% 12% 2.5% round 28px)', ease: 'none' }, 0)
            .to(video, { scale: 1.1, yPercent: 5, ease: 'none' }, 0)
            .to(giant, { yPercent: -50, autoAlpha: 0, ease: 'none' }, 0)
            .to(copy, { y: -90, autoAlpha: 0, ease: 'none', duration: 0.55 }, 0)
            .to(pause, { autoAlpha: 0, ease: 'none', duration: 0.3 }, 0);
        }

        /* ---------- how a visit works: pinned, one step wipes into the next ---------- */
        const journey = q('[data-journey]')[0];
        if (journey) {
          mm.add('(min-width: 1024px)', () => {
            const pics = q('[data-step-pic]', journey);
            const texts = q('[data-step-text]', journey);
            const bars = q('[data-step-bar]', journey);
            const n = pics.length;
            const shut = 'inset(100% 0% 0% 0% round 18px)';
            const open = 'inset(0% 0% 0% 0% round 18px)';
            gsap.set(pics, { clipPath: (i: number) => (i === 0 ? open : shut) });
            gsap.set(texts, { opacity: (i: number) => (i === 0 ? 1 : REST) });
            gsap.set(bars, { scaleX: (i: number) => (i === 0 ? 1 : 0) });

            const tl = gsap.timeline({
              defaults: { ease: 'power2.inOut' },
              scrollTrigger: {
                trigger: journey,
                start: 'top top',
                end: () => `+=${(n - 1) * window.innerHeight * 0.9}`,
                pin: journey.querySelector('.journey__grid'),
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });
            for (let i = 1; i < n; i++) {
              const t = i - 1;
              tl.fromTo(pics[i], { clipPath: shut }, { clipPath: open, duration: 0.7 }, t + 0.15)
                .to(pics[i - 1].querySelector('img'), { scale: 1.08, duration: 0.7 }, t + 0.15)
                .to(texts[i - 1], { opacity: REST, duration: 0.3, ease: 'none' }, t + 0.35)
                .to(texts[i], { opacity: 1, duration: 0.3, ease: 'none' }, t + 0.35)
                .to(bars[i - 1], { scaleX: 0, transformOrigin: 'right center', duration: 0.3 }, t + 0.35)
                .fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: 0.45 }, t + 0.5);
            }
            tl.to({}, { duration: 0.01 }, n - 1);
          });
        }

        /* ---------- builds: the wide still settles as it passes ---------- */
        const banner = q('[data-builds-banner]')[0];
        if (banner) {
          gsap.fromTo(banner.querySelector('img'), { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: banner, start: 'top bottom', end: 'bottom top', scrub: true } });
        }

        /* ---------- footer: the name rises into place ---------- */
        const foot = q('[data-foot]')[0];
        if (foot) {
          gsap.from(foot.querySelector('[data-foot-name]'), { yPercent: 45, ease: 'none', scrollTrigger: { trigger: foot, start: 'top bottom', end: 'bottom bottom', scrub: true } });
        }
      });
      ScrollTrigger.refresh();
    };

    const start = () => (document.fonts && document.fonts.status !== 'loaded' ? document.fonts.ready.then(build) : build());
    const raf = requestAnimationFrame(() => {
      start();
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
      ctx?.revert();
    };
  }, [pathname]);

  // The page's dealt moment (the promise's word-highlight) runs from the kit's own loader, mounted
  // again on every visit to a page that holds one
  useEffect(() => {
    if (!document.querySelector('[data-moment]')) return;
    let mod: { mountAll: (r: Document) => unknown; unmountAll: (r: Document) => void } | null = null;
    let gone = false;
    const url = '/assets/moments/moments.js';
    import(/* webpackIgnore: true */ url)
      .then((m) => {
        if (gone) return;
        mod = m;
        m.mountAll(document);
      })
      .catch(() => document.documentElement.classList.add('mo-safe'));
    return () => {
      gone = true;
      mod?.unmountAll(document);
    };
  }, [pathname]);

  return null;
}
