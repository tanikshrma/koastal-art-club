import { getSafeExternalUrl } from '@/lib/site';

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface WorkshopItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  whatYouWillCreate: string;
  materialsIncluded: string[];
  whoIsItFor: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  rotationClass: string;
}

export interface WhyBenefit {
  id: string;
  icon: 'palette' | 'package' | 'palm' | 'shell' | 'users' | 'heart';
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'Koastal Art Club',
  tagline: 'Creative Workshops at the Beach.',
  collaborationLine: 'In collaboration with Yazu Goa and Marquis Beach Resort.',
  collaborationEyebrow: 'KOASTAL ART CLUB × YAZU GOA × MARQUIS BEACH RESORT',
  location: 'Yazu Goa, Marquis Beach Resort · North Goa, India',
  phoneRaw: '9956666296',
  phoneDisplay: '+91 9956666296',
  phoneE164: '+919956666296',
  phoneHref: 'tel:+919956666296',
  whatsappNumber: '919956666296',
  instagramHandle: '@koastal_art_club',
  instagramUrl: 'https://www.instagram.com/koastal_art_club/',
  whatsappCommunityUrl: getSafeExternalUrl(
    process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL
  ),
  copyright: '© 2026 Koastal Art Club. All rights reserved.',
  footerSignoff: 'Private workshops available.',
};

export const PARTNERS = {
  koastalLogo: '/images/Kostal-Logo.png',
  partnerLockupLogo: '/images/Pan Asian and Marquis Beach Logos.png',
  names: ['Koastal Art Club', 'Yazu Goa', 'Marquis Beach Resort'] as const,
};

export const WORKSHOP_SCHEDULE = {
  days: 'Every Wednesday & Saturday',
  time: '4 PM – 6 PM',
  summary: 'Every Wednesday & Saturday | 4 PM – 6 PM',
  venue: 'Yazu Goa at Marquis Beach Resort',
  experience: 'Beginner-friendly',
  materials: 'All materials included',
};

export const WHATSAPP_MESSAGES = {
  general:
    'Hi Koastal Art Club! I would like to enquire about your creative workshops at Yazu Goa, Marquis Beach Resort. Please share the available activities and booking details.',
  privateWorkshop:
    'Hi Koastal Art Club! I would like to enquire about organizing a private creative workshop. Please share the details.',
  forWorkshop: (workshopTitle: string) =>
    `Hi Koastal Art Club! I would like to enquire about the ${workshopTitle} workshop at Yazu Goa, Marquis Beach Resort. Please share the available activities and booking details.`,
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#our-story', sectionId: 'our-story' },
  { label: 'Workshops', href: '#workshops', sectionId: 'workshops' },
  { label: 'Schedule', href: '#schedule', sectionId: 'schedule' },
  { label: 'Gallery', href: '#gallery', sectionId: 'gallery' },
  {
    label: 'Private Workshops',
    href: '#private-events',
    sectionId: 'private-events',
  },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const HERO_BENEFITS = [
  {
    id: 'beginner',
    icon: 'shell' as const,
    line1: 'Beginner-',
    line2: 'Friendly',
  },
  {
    id: 'materials',
    icon: 'palette' as const,
    line1: 'All Materials',
    line2: 'Included',
  },
  {
    id: 'schedule',
    icon: 'palm' as const,
    line1: 'Wed & Sat',
    line2: '4 PM – 6 PM',
  },
];

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: 'foam-clay-crafts',
    title: 'Foam Clay Crafts',
    description:
      'Explore colourful textures and create playful handmade pieces using foam clay.',
    image: '/images/workshops/clay-art.webp',
    imageAlt:
      'Colourful handmade foam clay crafts and playful sculptural pieces on a coastal craft table',
    whatYouWillCreate:
      'Playful handmade foam clay creations shaped in bright colours and fun textures — lightweight, tactile, and ready to take home.',
    materialsIncluded: [
      'Colourful soft foam clay in assorted shades',
      'Shaping, sculpting & detailing tools',
      'Guided beginner-friendly support throughout the session',
    ],
    whoIsItFor:
      'Beginners and anyone who loves hands-on crafting, playful textures, and colourful keepsakes.',
  },
  {
    id: 'pipe-cleaner-flowers',
    title: 'Pipe Cleaner Flowers',
    description:
      'Twist, shape and create charming handmade flowers with colourful pipe cleaners.',
    image: '/images/workshops/pipe-cleaner-flowers.webp',
    imageAlt:
      'Handmade pastel and bright colourful pipe cleaner tulips and daisies on a sunlit wooden table',
    whatYouWillCreate:
      'Charming everlasting handmade blooms twisted and sculpted from soft colourful pipe cleaners.',
    materialsIncluded: [
      'Vibrant assortment of fuzzy craft pipe cleaners',
      'Floral stems, tape & crafting tools',
      'Step-by-step guidance for beginner-friendly flower shaping',
    ],
    whoIsItFor:
      'Anyone looking for a joyful, easy-to-learn tactile craft and a colourful floral keepsake.',
  },
  {
    id: 'shell-painting',
    title: 'Shell Painting',
    description:
      'Transform beautiful seashells into colourful coastal keepsakes.',
    image: '/images/workshops/shell-painting.webp',
    imageAlt:
      'Hand-painted coastal seashells featuring vibrant sunsets, palm trees, and hibiscus motifs',
    whatYouWillCreate:
      'Colourful hand-painted coastal seashells inspired by the beach, perfect as keepsakes or decor.',
    materialsIncluded: [
      'Cleaned natural coastal seashells',
      'Acrylic paints, mixing palettes & detail brushes',
      'Friendly facilitation for first-time painters',
    ],
    whoIsItFor:
      'Beach lovers, travellers, and beginners wanting to paint a genuine coastal keepsake by the sea.',
  },
  {
    id: 'canvas-painting',
    title: 'Canvas Painting',
    description:
      'Explore colours, brushstrokes and your imagination on canvas.',
    image: '/images/workshops/canvas-painting.webp',
    imageAlt:
      'Coastal acrylic canvas paintings on mini wooden easels with brushes and palette by the Goa beach',
    whatYouWillCreate:
      'Your own expressive hand-painted artwork on canvas inspired by coastal scenes, colours, and your imagination.',
    materialsIncluded: [
      'Ready-to-paint canvas & tabletop easel',
      'Full set of acrylic paints, palettes & brushes',
      'Gentle guidance on colour blending and brushstrokes',
    ],
    whoIsItFor:
      'First-time painters and art lovers wanting a relaxed beachside painting session.',
  },
  {
    id: 'tote-bag-pouch-painting',
    title: 'Tote Bag & Pouch Painting',
    description:
      'Personalize everyday accessories with your own creative designs.',
    image: '/images/workshops/pouch-painting.webp',
    imageAlt:
      'Hand-painted canvas pouches and accessories decorated with vibrant tropical patterns',
    whatYouWillCreate:
      'A one-of-a-kind hand-painted tote bag or zipper pouch decorated with your own colours, florals, or coastal patterns.',
    materialsIncluded: [
      'Canvas tote bag or pouch ready for painting',
      'Fabric paints, palettes & assorted brushes',
      'Creative prompts and beginner-friendly layout tips',
    ],
    whoIsItFor:
      'Anyone who enjoys wearable, practical art and personalising everyday essentials.',
  },
  {
    id: 'fluid-art',
    title: 'Fluid Art',
    description:
      'Experiment with flowing colours and create expressive abstract artwork.',
    image: '/images/workshops/fluid-art.webp',
    imageAlt:
      'Expressive ocean-teal, coral, and golden fluid art acrylic pour painting in progress on an outdoor table',
    whatYouWillCreate:
      'A vibrant, flowing abstract artwork with marbled coastal swirls and organic colour movement.',
    materialsIncluded: [
      'Painting surface & prepared fluid acrylic colours',
      'Pouring cups, stirrers & protective gloves',
      'Guided introduction to expressive fluid art techniques',
    ],
    whoIsItFor:
      'Anyone curious to experiment freely with colour flow — zero drawing or painting experience needed.',
  },
  {
    id: 'concrete-tray-figurine-painting',
    title: 'Concrete Tray & Figurine Painting',
    description:
      'Add your personal artistic touch to decorative trays and figurines.',
    image: '/images/workshops/concrete-tray-painting.webp',
    imageAlt:
      'Hand-painted concrete trinket trays and coastal decorative figurines in warm terracotta, teal, and mustard hues',
    whatYouWillCreate:
      'A hand-painted decorative concrete tray or coastal figurine tailored to your personal palette and style.',
    materialsIncluded: [
      'Decorative concrete tray or figurine piece',
      'Craft paints, palettes & fine brushwork supplies',
      'Relaxed creative guidance from start to finish',
    ],
    whoIsItFor:
      'Home decor enthusiasts and creative souls looking to paint a charming handmade keepsake.',
  },
];

export const WHY_KOASTAL_BENEFITS: WhyBenefit[] = [
  {
    id: 'beginner-friendly',
    icon: 'palette',
    title: 'Beginner-Friendly',
    description: 'No previous art experience required.',
  },
  {
    id: 'all-materials',
    icon: 'package',
    title: 'All Materials Included',
    description: 'Everything needed for your creative activity is provided.',
  },
  {
    id: 'beachside',
    icon: 'palm',
    title: 'Beachside Experiences',
    description: 'Enjoy art in a coastal setting.',
  },
  {
    id: 'creative-variety',
    icon: 'shell',
    title: 'Creative Variety',
    description: 'Explore different art and craft activities.',
  },
  {
    id: 'private-workshops',
    icon: 'users',
    title: 'Private Workshops',
    description: 'Enquire about personalized workshop experiences.',
  },
  {
    id: 'handmade-memories',
    icon: 'heart',
    title: 'Handmade Memories',
    description: 'Create something personal to take home.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/images/gallery/gallery-1.webp',
    alt: 'Smiling workshop participants enjoying an outdoor beachside creative session in Goa',
    caption: 'Joyful smiles and shared creative tables by the coast.',
    rotationClass: '-rotate-[3.5deg]',
  },
  {
    id: 'gal-2',
    src: '/images/gallery/gallery-2.webp',
    alt: 'Hand-painted floral artworks drying on a rustic wooden workshop table',
    caption: 'Colourful handmade creations fresh off the brush.',
    rotationClass: 'rotate-[2.2deg]',
  },
  {
    id: 'gal-3',
    src: '/images/gallery/gallery-3.webp',
    alt: 'Participants laughing and painting seashells and crafts together outdoors under tropical palms',
    caption: 'Afternoons spent painting, chatting, and soaking up the coastal breeze.',
    rotationClass: '-rotate-[1.8deg]',
  },
  {
    id: 'gal-4',
    src: '/images/gallery/gallery-4.webp',
    alt: 'Colourful hand-painted seashells resting on golden Goa beach sand',
    caption: 'Seashells transformed into colourful coastal keepsakes.',
    rotationClass: 'rotate-[3.2deg]',
  },
  {
    id: 'gal-5',
    src: '/images/gallery/gallery-5.webp',
    alt: 'Happy workshop participant holding up two brightly hand-painted coastal seashells',
    caption: 'That proud feeling of holding something made by your own hands.',
    rotationClass: '-rotate-[2.5deg]',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-experience',
    question: 'Do I need any previous art experience?',
    answer: 'No. The workshops are beginner-friendly.',
  },
  {
    id: 'faq-materials',
    question: 'Do I need to bring art materials?',
    answer: 'No. All materials are included.',
  },
  {
    id: 'faq-when',
    question: 'When are the workshops held?',
    answer: 'Every Wednesday and Saturday, from 4 PM to 6 PM.',
  },
  {
    id: 'faq-where',
    question: 'Where are the workshops held?',
    answer: 'At Yazu Goa, Marquis Beach Resort.',
  },
  {
    id: 'faq-private',
    question: 'Are private workshops available?',
    answer: 'Yes. Contact Koastal Art Club for private workshop enquiries.',
  },
  {
    id: 'faq-booking',
    question: 'How can I book my spot?',
    answer:
      'Contact Koastal Art Club at 9956666296 to enquire about workshop availability and bookings.',
  },
];
