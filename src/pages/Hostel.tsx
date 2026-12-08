import { BedDouble, Utensils, Home, ArrowUpRight } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

type HostelCard = {
  icon: typeof Home;
  name: string;
  text: string;
  images: { src: string; fallbackSrc: string; alt: string }[];
};

const hostelCards: HostelCard[] = [
  {
    icon: Home,
    name: 'Accommodation & rooms',
    text: 'Room photographs, occupancy and availability are awaiting academy confirmation.',
    images: [
      {
        src: '/images/optimized/room-2.webp',
        fallbackSrc: '/images/originals/room 2.jpeg',
        alt: 'Hostel dormitory room 2 with single beds arranged across a bright tiled room',
      },
    ],
  },
  {
    icon: BedDouble,
    name: 'Beds & student facilities',
    text: 'Bed arrangements and the final facilities list are awaiting confirmation.',
    images: [
      {
        src: '/images/optimized/room-1.webp',
        fallbackSrc: '/images/originals/room 1.jpeg',
        alt: 'Hostel dormitory room 1 with six single beds, mattresses, and pillows',
      },
    ],
  },
  {
    icon: Utensils,
    name: 'Dining & food',
    text: 'Dining photographs, meal schedules and food arrangements are awaiting confirmation.',
    images: [
      {
        src: '/images/optimized/mess-1.webp',
        fallbackSrc: '/images/originals/mess 1.jpeg',
        alt: 'Students eating meals together at tables in the Netaji Defence Academy mess hall',
      },
      {
        src: '/images/optimized/mess-2.webp',
        fallbackSrc: '/images/originals/mess 2.jpeg',
        alt: 'Interior view of the academy mess hall showing dining tables and chairs',
      },
    ],
  },
];

export default function Hostel() {
  return (
    <section className="section container">
      <div className="section-heading">
        <div>
          <p className="eyebrow">PLAN YOUR STAY</p>
          <h2>
            Know the details.
            <br />
            Prepare with confidence.
          </h2>
        </div>
        <p className="section-aside">
          Accommodation and meal arrangements must be confirmed directly with the academy
          before admission.
        </p>
      </div>
      <div className="three-grid values-cards hostel-cards">
        {hostelCards.map(({ icon: Icon, name, text, images }) => (
          <article key={name}>
            <Icon size={32} strokeWidth={1.3} />
            <h3>{name}</h3>
            <p>{text}</p>
            <div className="hostel-card-media">
              {images.map((image) => (
                <ImageWithFallback
                  key={image.src}
                  src={image.src}
                  fallbackSrc={image.fallbackSrc}
                  alt={image.alt}
                  width="1280"
                  height="960"
                  loading="lazy"
                />
              ))}
            </div>
          </article>
        ))}
      </div>
      <a className="button" href="/registration">
        Enquire about hostel availability <ArrowUpRight size={18} />
      </a>
    </section>
  );
}
