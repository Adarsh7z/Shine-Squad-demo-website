'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MAIN_ACTION, business, links } from '@/lib/site';
import OpenStatus from './OpenStatus';

type Key = 'home' | 'services' | 'reviews' | 'contact';
const navLinks: { key: Key; href: string; label: string }[] = [
  { key: 'home', href: '/', label: 'Home' },
  { key: 'services', href: '/#services', label: 'Services' },
  { key: 'reviews', href: '/#reviews', label: 'Reviews' },
  { key: 'contact', href: '/contact', label: 'Contact' },
];
const menuLinks = [...navLinks, { key: 'book' as const, href: '/#book', label: 'Book' }];

/**
 * The top bar: links left, the name centred, the main action right. It sits clear over the hero film
 * and turns to dark glass once the page moves. On the home page the name waits in the hero (set large)
 * and joins the bar as you scroll; the current section is underlined as you pass it.
 */
export default function Nav() {
  const pathname = usePathname();
  const home = pathname === '/';
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [logoHidden, setLogoHidden] = useState(home);
  const [spy, setSpy] = useState<Key>('home');
  const reduce = useReducedMotion();
  const burger = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      setSolid(y > 40);
      setLogoHidden(home && y < vh * 0.32);
      if (!home) return;
      const mid = vh * 0.45;
      let current: Key = 'home';
      for (const key of ['services', 'reviews'] as const) {
        const el = document.getElementById(key);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) current = key;
      }
      setSpy(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add('lenis-stopped');
    window.dispatchEvent(new CustomEvent('ss:lenis', { detail: 'stop' }));
    const t = window.setTimeout(() => first.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const btn = burger.current;
    return () => {
      html.classList.remove('lenis-stopped');
      window.dispatchEvent(new CustomEvent('ss:lenis', { detail: 'start' }));
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      // back to the Menu button after Escape or Close; a link that moved focus to its section keeps it there
      const at = document.activeElement;
      if (!at || at === document.body || document.getElementById('menu')?.contains(at)) btn?.focus();
    };
  }, [open]);

  const active: Key = home ? spy : pathname.startsWith('/services') ? 'services' : pathname.startsWith('/contact') ? 'contact' : ('' as Key);
  const close = () => setOpen(false);
  const ease = [0.77, 0, 0.175, 1] as const;

  return (
    <>
      <header className="bar nav" data-solid={solid} data-logo={logoHidden ? 'hidden' : 'shown'}>
        <div className="bar__left">
          <nav className="bar__links" aria-label="Main">
            {navLinks.map((l) => (
              <Link key={l.key} href={l.href} aria-current={active === l.key ? (l.key === 'home' || l.key === 'contact' ? 'page' : 'location') : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <button ref={burger} type="button" className="bar__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
            <Menu aria-hidden="true" /> Menu
          </button>
        </div>
        <Link href="/" className="bar__logo" aria-label="Shine Squad, home">
          SHINE SQUAD
        </Link>
        <div className="bar__right">
          <Link href="/#book" className="bar__book">
            {MAIN_ACTION} <span aria-hidden="true">→</span>
          </Link>
          <a className="bar__icon" href={links.tel} aria-label={`Call ${business.phoneDisplay}`} data-track="click_call">
            <Phone aria-hidden="true" />
          </a>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.45, ease } }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="menu__head">
              <Link href="/" className="bar__logo" onClick={close} aria-label="Shine Squad, home">
                SHINE SQUAD
              </Link>
              <button type="button" className="menu__close" onClick={close}>
                Close <X aria-hidden="true" />
              </button>
            </div>
            <nav className="menu__links" aria-label="Menu">
              {menuLinks.map((l, i) => (
                <motion.div key={l.key} initial={reduce ? false : { opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 + i * 0.05, ease: [0.23, 1, 0.32, 1] }}>
                  <Link ref={i === 0 ? first : undefined} href={l.href} onClick={close} aria-current={active === l.key ? (l.key === 'home' || l.key === 'contact' ? 'page' : 'location') : undefined}>
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="menu__foot">
              <p>
                <OpenStatus /> · Minister Road, next to KIMS
              </p>
              <a className="btn" href={links.tel} data-track="click_call">
                <Phone aria-hidden="true" /> Call {business.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
