import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { MAIN_ACTION, business, links, whatsappLink } from '@/lib/site';

/** The close: one last ask, the facts in four columns, and the name set large as the page's last line. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot closing" data-foot>
      <div className="wrap">
        <h2 className="sr-only">Shine Squad showroom details</h2>
        <div className="foot__top">
          <p className="foot__ask">Bring your car in. We will show you every option first.</p>
          <Link href="/#book" className="btn btn--solid">
            {MAIN_ACTION} <span className="btn__arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="foot__cols">
          <div>
            <h3>Showroom</h3>
            <p>
              Minister Road, Ramgopalpet
              <br />
              Secunderabad, next to KIMS
            </p>
          </div>
          <div>
            <h3>Hours</h3>
            <p>
              Monday to Saturday
              <br />
              10 am – 10 pm, Sunday closed
            </p>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={links.tel} data-track="click_call">
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappLink('Hi Shine Squad, I would like to book a free consultation.')} target="_blank" rel="noopener noreferrer" data-track="click_whatsapp">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={business.youtube} target="_blank" rel="noopener noreferrer" data-track="click_youtube">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Pages</h3>
            <ul>
              <li>
                <Link href="/#services">Services</Link>
              </li>
              <li>
                <Link href="/#reviews">Reviews</Link>
              </li>
              <li>
                <Link href="/contact">Contact and questions</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot__legal">
          <span>
            © {year} {business.name} · A unit of {business.parent}, since {business.parentSince}
          </span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <a href="#main" data-top>
              Back to top <ArrowUp aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
      {/* the name set large is ornament: drawn by CSS (::before), so it is not text a reader or checker meets */}
      <p className="foot__name" aria-hidden="true" data-foot-name />
    </footer>
  );
}
