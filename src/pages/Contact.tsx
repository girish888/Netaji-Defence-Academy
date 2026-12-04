import { Phone, Mail, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import { academy } from '../data/site';
import { normalizeWhatsappNumber } from '../lib/logic';
import LocationMap from '../components/LocationMap';

export default function Contact() {
  const whatsappHref = academy.whatsapp
    ? `https://wa.me/${normalizeWhatsappNumber(academy.whatsapp)}`
    : '';
  const contacts = [
    {
      icon: Phone,
      title: 'Anjaneyulu Sir',
      value: academy.phone || 'Phone number not configured',
      href: academy.phone ? `tel:${academy.phone}` : '',
    },
    {
      icon: Phone,
      title: 'Krishna Sir',
      value: academy.secondaryPhone || 'Second phone number not configured',
      href: academy.secondaryPhone ? `tel:${academy.secondaryPhone}` : '',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp — Anjaneyulu Sir',
      value: academy.whatsapp || 'WhatsApp number not configured',
      href: whatsappHref,
    },
    {
      icon: Mail,
      title: 'Business email',
      value: academy.email || 'Email address not configured',
      href: academy.email ? `mailto:${academy.email}` : '',
    },
    {
      icon: MapPin,
      title: 'Visit the academy',
      value: academy.address,
      href: academy.mapUrl,
    },
  ];

  return (
    <section className="section container">
      <div className="contact-grid">
        <div>
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>
            A conversation
            <br />
            can be the first step.
          </h2>
          <div className="contact-details">
            {contacts.map(({ icon: Icon, title, value, href }) => (
              <div key={title}>
                <Icon size={22} />
                <div>
                  <h3>{title}</h3>
                  {href && <a href={href}>{value}</a>}
                  {!href && <p>{value}</p>}
                </div>
              </div>
            ))}
          </div>
          <a className="button" href="/registration">
            Prepare an admission enquiry <ArrowUpRight size={18} />
          </a>
        </div>
        <LocationMap />
      </div>
    </section>
  );
}
