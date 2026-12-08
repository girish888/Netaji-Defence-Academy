const academyWhatsapp = '8977716831';
const academyPhone = '8977716831';
const academySecondaryPhone = '8977716832';
const academyEmail = 'netajidefenceacademy26@gmail.com';
const academyAddress =
  '9M9G+46, near by Mango Meadow Resort Netaji Defence Academy, Gowrelly, Telangana 501505';
const academyMapUrl =
  'https://www.google.com/maps/place/9M9G%2B46,+near+by+Mango+Meadow+Resort+Netaji+Defence+Academy,+Gowrelly,+Telangana+501505/@17.3679508,78.6753043,76m/data=!3m1!1e3!4m12!1m5!3m4!2zMTfCsDIyJzAzLjkiTiA3OMKwNDAnMzEuNCJF!8m2!3d17.3677551!4d78.6753796!3m5!1s0x3bcb7541c19a9a9b:0xf4ed948024b5dee7!8m2!3d17.3678165!4d78.6754476!16s%2Fg%2F11thx8fylk?hl=en&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D';
const academyMapEmbedUrl =
  'https://www.google.com/maps?q=17.3678165,78.6754476&z=17&output=embed';
const academyWeb3formsKey = '8868483e-0a3b-4735-a323-61318ad4613b';

export const academy = {
  name: 'Netaji Defence Academy',
  tagline: 'Your Dream, Our Mission, One Nation',
  // Never put API keys or private credentials in VITE_* variables: browser code is public.
  whatsapp: import.meta.env.VITE_ACADEMY_WHATSAPP || academyWhatsapp,
  phone: import.meta.env.VITE_ACADEMY_PHONE || academyPhone,
  secondaryPhone: import.meta.env.VITE_ACADEMY_SECONDARY_PHONE || academySecondaryPhone,
  email: import.meta.env.VITE_ACADEMY_EMAIL || academyEmail,
  address: import.meta.env.VITE_ACADEMY_ADDRESS || academyAddress,
  mapUrl: import.meta.env.VITE_ACADEMY_MAP_URL || academyMapUrl,
  mapEmbedUrl: import.meta.env.VITE_ACADEMY_MAP_EMBED_URL || academyMapEmbedUrl,
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || academyWeb3formsKey,
};

export const pages = [
  {
    path: '/',
    label: 'Home',
    title: 'Your next chapter. In uniform.',
    description:
      'Explore NDA, Army, Navy, Air Force and police preparation at Netaji Defence Academy.',
  },
  {
    path: '/about',
    label: 'About Us',
    title: 'A purpose worth preparing for.',
    description: 'Our mission, values and approach to defence preparation.',
  },
  {
    path: '/courses',
    label: 'Our Courses',
    title: 'Find your path to service.',
    description: 'Explore defence and police preparation pathways.',
  },
  {
    path: '/courses-poster',
    label: 'Courses Poster',
    title: 'Courses and recruitment pathways.',
    description: 'A complete course guide by qualification and age category.',
  },
  {
    path: '/courses/others',
    label: 'Other Courses',
    title: 'More paths. One ambition.',
    description: 'Additional course information from Netaji Defence Academy.',
  },
  {
    path: '/training',
    label: 'Training & Facilities',
    title: 'Build strength. Develop discipline.',
    description:
      'Explore running, rope climbing, pull-ups, agility, cross country and classroom preparation.',
  },
  {
    path: '/achievements',
    label: 'Achievements',
    title: 'Progress with purpose.',
    description: 'Verified academy achievements and student success information.',
  },
  {
    path: '/gallery',
    label: 'Gallery',
    title: 'A closer look at the academy.',
    description: 'Browse academy reference images and training photographs.',
  },
  {
    path: '/hostel',
    label: 'Hostel & Food',
    title: 'Make room for your ambition.',
    description: 'Accommodation and food information for prospective students.',
  },
  {
    path: '/notifications',
    label: 'Notifications',
    title: 'Stay ready for your opportunity.',
    description:
      'Verified defence and police recruitment updates with official source links.',
  },
  {
    path: '/registration',
    label: 'Student Registration',
    title: 'Your first step starts here.',
    description:
      'Prepare your admission enquiry and review it before sending through WhatsApp.',
  },
  {
    path: '/contact',
    label: 'Contact Us',
    title: 'Let’s talk about your future.',
    description: 'Contact and location information for Netaji Defence Academy.',
  },
];

export const courses = [
  {
    id: 'nda',
    name: 'NDA Training',
    short: 'NDA',
    number: '01',
    icon: 'shield',
    description:
      'Prepare for the written examination and explore the SSB selection process for the National Defence Academy.',
    subjects: 'Mathematics · General Ability · SSB awareness',
    ageCriteria:
      'NDA/NA age is batch-specific. For NDA II 2026, the official DOB window is 01 January 2008 to 01 January 2011.',
  },
  {
    id: 'navy',
    name: 'Indian Navy',
    short: 'Indian Navy',
    number: '02',
    icon: 'anchor',
    description:
      'Explore naval recruitment pathways and prepare for the academic and physical requirements of the relevant entry.',
    subjects: 'Science · Mathematics · Physical readiness',
    ageCriteria:
      'Agniveer Navy SSR/MR: commonly 17½–21 years; NDA/other Navy entries use the age window in the relevant batch notice.',
  },
  {
    id: 'air-force',
    name: 'Indian Air Force',
    short: 'Indian Air Force',
    number: '03',
    icon: 'plane',
    description:
      'Work towards air force recruitment with focused academic preparation and physical readiness.',
    subjects: 'English · Reasoning · Science fundamentals',
    ageCriteria:
      'Agniveer Vayu: commonly 17½–21 years; the exact DOB window is fixed by each intake notification.',
  },
  {
    id: 'army',
    name: 'Indian Army',
    short: 'Indian Army',
    number: '04',
    icon: 'flag',
    description:
      'Build the academic foundations and physical discipline needed to pursue army recruitment pathways.',
    subjects: 'General knowledge · Reasoning · Fitness',
    ageCriteria:
      'Agniveer Army: commonly 17½–21 years; other Army entries use the age window in the relevant batch notice.',
  },
  {
    id: 'police',
    name: 'Police Constable',
    short: 'Police Constable',
    number: '05',
    icon: 'badge',
    description:
      'Explore police and paramilitary preparation, including State Police — Andhra Pradesh (AP) and Telangana (TG).',
    subjects: 'General studies · Arithmetic · Physical preparation',
    ageCriteria:
      'Varies by State Police notification. Confirm the official state recruitment notice before applying.',
  },
  {
    id: 'ssc-gd',
    name: 'SSC GD Constable',
    short: 'SSC GD',
    number: '06',
    icon: 'badge',
    description:
      'Prepare for SSC Constable (GD) recruitment in CAPFs, NIA, SSF and Rifleman (GD) in Assam Rifles.',
    subjects: 'General knowledge · Reasoning · Mathematics · English/Hindi · Fitness',
    ageCriteria:
      '18–23 years for SSC GD 2026, measured on 1 January 2026. Category relaxations may apply.',
  },
  {
    id: 'paramilitary',
    name: 'Paramilitary Forces',
    short: 'Paramilitary',
    number: '07',
    icon: 'shield',
    description:
      'Prepare for paramilitary recruitment opportunities in BSF, CRPF, CISF, ITBP, SSB and related services.',
    subjects: 'General awareness · Reasoning · Mathematics · Physical readiness',
    ageCriteria:
      'Eligibility varies by force and recruitment notification. Confirm the official notice for the relevant entry.',
  },
  {
    id: 'others',
    name: 'Other Courses',
    short: 'Others',
    number: '08',
    icon: 'compass',
    description:
      'Looking for another pathway? Additional course offerings will be listed after academy confirmation.',
    subjects: 'Course details awaiting confirmation',
    ageCriteria: 'Depends on the official notification for the selected pathway.',
  },
];

export type Facility = {
  name: string;
  description: string;
  image: string;
};

export const facilities: Facility[] = [
  {
    name: 'Running Track',
    description: 'Endurance, pacing and a consistent running routine.',
    image: '/images/optimized/running track.webp',
  },
  {
    name: 'Rope Climbing',
    description: 'Grip, coordination and upper-body strength.',
    image: '/images/optimized/rope.jpg',
  },
  {
    name: 'Pull-Ups',
    description: 'Progressive strength and controlled movement.',
    image: '/images/optimized/pull up.jpg',
  },
  {
    name: 'Zigzag Running',
    description: 'Agility, balance and changes of direction.',
    image: '/images/optimized/Zigzag Running.jpg',
  },
  {
    name: 'Cross Country',
    description:
      'Outdoor endurance, games and self-defence practice for all-round readiness.',
    image: '/images/optimized/Cross Country.jpg',
  },
  {
    name: 'Classroom',
    description:
      'Technical and non-technical course teaching with focused examination preparation.',
    image: '/images/optimized/1000667288.webp',
  },
];

export type GalleryImage = {
  src: string;
  title: string;
  description: string;
  category: string;
  alt: string;
  fallbackSrc?: string;
};

export const galleryImages: GalleryImage[] = [
  {
    src: '/images/optimized/nda.jpg',
    title: 'NDA preparation',
    description: 'Reference image for the National Defence Academy preparation pathway.',
    category: 'Courses',
    alt: 'National Defence Academy cadets',
  },
  {
    src: '/images/originals/navy.jpg',
    title: 'Indian Navy',
    description: 'Reference image for Indian Navy preparation pathways.',
    category: 'Courses',
    alt: 'Indian Navy personnel',
  },
  {
    src: '/images/optimized/air.jpg',
    title: 'Indian Air Force',
    description: 'Reference image for Indian Air Force preparation pathways.',
    category: 'Courses',
    alt: 'Indian Air Force personnel and aircraft',
  },
  {
    src: '/images/optimized/army.jpg',
    title: 'Indian Army',
    description: 'Reference image for Indian Army preparation pathways.',
    category: 'Courses',
    alt: 'Indian Army soldier',
  },
  {
    src: '/images/optimized/police.jpg',
    title: 'Police Constable',
    description: 'Reference image for police and constable preparation.',
    category: 'Courses',
    alt: 'Police and defence cadets',
  },
  {
    src: '/images/optimized/ssc gd.jpg',
    title: 'SSC GD',
    description: 'Reference image for SSC GD preparation.',
    category: 'Courses',
    alt: 'SSC GD preparation reference',
  },
  {
    src: '/images/optimized/para.jpg',
    title: 'Paramilitary Forces',
    description: 'Reference image for paramilitary preparation pathways.',
    category: 'Courses',
    alt: 'Paramilitary forces reference',
  },
  {
    src: '/images/originals/others.jpeg',
    title: 'Other Courses',
    description: 'Reference image for other academy course pathways.',
    category: 'Courses',
    alt: 'Netaji Defence Academy course reference',
    fallbackSrc: '/images/originals/NDA3.jpeg',
  },
  {
    src: '/images/optimized/1000667288.webp',
    title: 'Classroom reference — other academy branding',
    description:
      'A supplied classroom reference image. The visible branding belongs to another academy.',
    category: 'Classrooms',
    alt: 'Students in a classroom with Indian Defence Academy branding; supplied reference only',
  },
  {
    src: '/images/originals/NDA 4.jpeg',
    title: 'Netaji Defence Academy — building exterior',
    description:
      'A campus reference image. Contact the academy to confirm current facilities.',
    category: 'Campus',
    alt: 'Building exterior with a Netaji Defence Academy sign above the entrance',
    fallbackSrc: '/images/originals/NDA3.jpeg',
  },
  {
    src: '/images/optimized/b-1.webp',
    title: 'Netaji Defence Academy — campus building view 1',
    description:
      'Front exterior of the Netaji Defence Academy building and campus entrance.',
    category: 'Campus',
    alt: 'Front exterior view of the Netaji Defence Academy building with academy signage and steps',
    fallbackSrc: '/images/originals/b 1.jpeg',
  },
  {
    src: '/images/optimized/b-2.webp',
    title: 'Netaji Defence Academy — campus building view 2',
    description:
      'Angled exterior view of the Netaji Defence Academy building showing classrooms and boards.',
    category: 'Campus',
    alt: 'Angled exterior view of the Netaji Defence Academy building entrance and signage',
    fallbackSrc: '/images/originals/b 2.jpeg',
  },
  {
    src: '/images/optimized/room-1.webp',
    title: 'Hostel Room 1',
    description: 'Student accommodation room with single beds and tiled flooring.',
    category: 'Hostel',
    alt: 'Hostel dormitory room 1 with six single beds, mattresses, and pillows',
    fallbackSrc: '/images/originals/room 1.jpeg',
  },
  {
    src: '/images/optimized/room-2.webp',
    title: 'Hostel Room 2',
    description: 'Spacious student hostel dormitory room arranged with single beds.',
    category: 'Hostel',
    alt: 'Hostel dormitory room 2 with single beds arranged across a bright tiled room',
    fallbackSrc: '/images/originals/room 2.jpeg',
  },
  {
    src: '/images/optimized/mess-1.webp',
    title: 'Academy Mess — dining hall in session',
    description: 'Students seated together for meals in the academy mess hall.',
    category: 'Mess',
    alt: 'Students eating meals together at tables in the Netaji Defence Academy mess hall',
    fallbackSrc: '/images/originals/mess 1.jpeg',
  },
  {
    src: '/images/optimized/mess-2.webp',
    title: 'Academy Mess — dining hall seating',
    description: 'Clean dining hall seating and tables prepared for student meals.',
    category: 'Mess',
    alt: 'Interior view of the academy mess hall showing dining tables and chairs',
    fallbackSrc: '/images/originals/mess 2.jpeg',
  },
];
