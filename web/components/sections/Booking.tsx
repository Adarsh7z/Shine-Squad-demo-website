import { MAIN_ACTION, business, links } from '@/lib/site';
import ConsultForm from '../ConsultForm';

/** The booking: a few words and the call option beside the WhatsApp form. */
export default function Booking({ source = 'home', service }: { source?: string; service?: string }) {
  return (
    <section className="book sec" id="book" aria-labelledby="book-h">
      <div className="wrap book__grid">
        <div className="book__intro">
          <h2 className="h2" id="book-h" data-lines>
            {MAIN_ACTION}
          </h2>
          <p className="lede">Free, with no obligation. Tell us your car and what you have in mind, and we reply on WhatsApp with a time to come in and see the materials.</p>
          <div className="book__call">
            <span>Prefer to talk? Call or WhatsApp</span>
            <a href={links.tel} data-track="click_call">
              {business.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="book__panel">
          <ConsultForm source={source} service={service} />
        </div>
      </div>
    </section>
  );
}
