import { Phone, Mail, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import { academy } from '../data/site';
import { normalizeWhatsappNumber } from '../lib/logic';
import LocationMap from '../components/LocationMap';

export default function Contact() {
  const whatsappHref = academy.whatsapp
    ? `https://wa.me/${normalizeWhatsappNumber(academy.whatsapp)}`
    : '';
  const officeNumbers = [academy.phone, academy.secondaryPhone].filter(Boolean);
  const contacts = [
    {
      icon: Phone,
      title: 'Netaji Defence Academy Office Numbers',
      links: officeNumbers.map((number) => ({ value: number, href: `tel:${number}` })),
      fallback: 'Phone numbers not configured',
    },
    {
      icon: MessageCircle,
      title: 'Netaji Defence Academy WhatsApp Number',
      links: whatsappHref ? [{ value: academy.whatsapp, href: whatsappHref }] : [],
      fallback: 'WhatsApp number not configured',
    },
    {
      icon: Mail,
      title: 'Business email',
      links: academy.email
        ? [{ value: academy.email, href: `mailto:${academy.email}` }]
        : [],
      fallback: 'Email address not configured',
    },
    {
      icon: MapPin,
      title: 'Visit the academy',
      links: [{ value: academy.address, href: academy.mapUrl }],
      fallback: '',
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
            {contacts.map(({ icon: Icon, title, links, fallback }) => (
              <div key={title}>
                <Icon size={22} />
                <div>
                  <h3>{title}</h3>
                  {links.length > 0 ? (
                    <div className="contact-links">
                      {links.map((item) => (
                        <a key={item.href} href={item.href}>
                          {item.value}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p>{fallback}</p>
                  )}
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
