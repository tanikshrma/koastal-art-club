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
    id: 'shell-painting',
    title: 'Shell Painting',
    description:
      'Transform natural seashells into floral painted coasters and coastal keepsakes.',
    image: '/images/Floral Shell Coasters on Sunlit Sand.png',
    imageAlt:
      'Four hand-painted floral scallop shell coasters arranged on sunlit golden beach sand',
    whatYouWillCreate:
      'Colourful hand-painted floral scallop shell coasters and coastal keepsakes crafted right by the sea.',
    materialsIncluded: [
      'Cleaned natural coastal scallop seashells',
      'Acrylic paints, mixing palettes & detail brushes',
      'Friendly facilitation for first-time painters',
    ],
    whoIsItFor:
      'Beach lovers, travellers, and beginners wanting to paint a genuine coastal keepsake by the sea.',
  },
  {
    id: 'concrete-tray-figurine-painting',
    title: 'Concrete Tray & Figurine Painting',
    description:
      'Add your personal artistic touch to decorative trays and coastal keepsakes.',
    image: '/images/Hand-Painted Floral Portrait Trays.png',
    imageAlt:
      'Hands holding two brightly hand-painted floral portrait decorative trays from a Koastal Art Club workshop',
    whatYouWillCreate:
      'A hand-painted decorative portrait or floral trinket tray tailored to your personal palette and style.',
    materialsIncluded: [
      'Handcrafted decorative tray or figurine piece',
      'Craft paints, palettes & fine brushwork supplies',
      'Relaxed creative guidance from start to finish',
    ],
    whoIsItFor:
      'Home decor enthusiasts and creative souls looking to paint a charming handmade keepsake.',
  },
  {
    id: 'resin-shell-keepsakes',
    title: 'Resin Shell Keepsakes',
    description:
      'Design glossy resin-poured seashells adorned with pearls, mini shells, and beads.',
    image: '/images/Pink Resin Shell on a Variegated Leaf.png',
    imageAlt:
      'Pink resin-poured scallop shell keepsake decorated with mini seashells, pearls, and letter beads on a tropical leaf',
    whatYouWillCreate:
      'A glossy custom resin-poured scallop shell keepsake embellished with tiny shells, pearls, and letter beads.',
    materialsIncluded: [
      'Large natural scallop shell base & tinted resin',
      'Mini shells, faux pearls & personalized letter beads',
      'Step-by-step guided pouring and arrangement tips',
    ],
    whoIsItFor:
      'Beginners and craft lovers who enjoy luminous textures, coastal details, and personalized keepsakes.',
  },
  {
    id: 'coastal-bookmark-painting',
    title: 'Coastal Bookmark Painting',
    description:
      'Paint vibrant ocean-inspired wooden bookmarks and personalize them with letter beads.',
    image: '/images/Handmade Teal Sea Turtle Bookmarks.png',
    imageAlt:
      'Hands holding two teal hand-painted sea turtle wooden bookmarks finished with personalized alphabet beads',
    whatYouWillCreate:
      'Hand-painted ocean-themed wooden bookmarks featuring sea turtles, waves, and personalized beaded tassels.',
    materialsIncluded: [
      'Smooth wooden bookmark blanks & twine cords',
      'Acrylic paints, detail brushes & alphabet beads',
      'Easy templates and guided brushwork support',
    ],
    whoIsItFor:
      'Book lovers, families, and first-time painters looking for a practical handmade coastal souvenir.',
  },
  {
    id: 'beaded-shell-charms',
    title: 'Beaded Shell & Hair Charms',
    description:
      'String colourful beads and natural cowrie shells into playful beach accessories.',
    image: '/images/Colorful Shell and Bead Beach Tangle.png',
    imageAlt:
      'Hand holding vibrant pastel and bright beaded cowrie-shell hair clips and beach charms over golden sand and waves',
    whatYouWillCreate:
      'Playful handmade beaded cowrie-shell hair accessories, charms, and colourful beach strands ready to wear.',
    materialsIncluded: [
      'Assorted colourful glass & seed beads',
      'Natural cowrie shells, star charms & hair clips',
      'Guided knotting and pattern arrangement help',
    ],
    whoIsItFor:
      'Anyone who loves vibrant wearable coastal crafts, relaxed beading, and sunny beach style.',
  },
  {
    id: 'cowrie-shell-accessories',
    title: 'Cowrie Shell Accessories',
    description:
      'Craft delicate beaded cowrie-shell clips and coastal keepsakes to wear by the sea.',
    image: '/images/Sunset Shell with Colorful Beads.png',
    imageAlt:
      'Hand holding a white scallop shell cradling a purple beaded cowrie-shell hair accessory against a golden Goa ocean sunset',
    whatYouWillCreate:
      'A custom-beaded cowrie shell hair clip or bracelet in your favourite coastal colour palette.',
    materialsIncluded: [
      'Natural cowrie shells & hair clip clasps',
      'Multi-tone beads in curated coastal palettes',
      'Beginner-friendly step-by-step assembly guidance',
    ],
    whoIsItFor:
      'Friends, solo travellers, and beginners wanting a quick, joyful coastal accessory made by hand.',
  },
  {
    id: 'canvas-painting',
    title: 'Canvas Painting',
    description:
      'Explore colours, brushstrokes and your imagination on canvas.',
    image: '/images/Canvas Painting Workshop.jpg',
    imageAlt:
      'Hands painting a coastal sunset and ocean wave scene on a stretched canvas with acrylics at a beachside workshop table in Goa',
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
    src: '/images/Sunset Beachside Painting Picnic.png',
    alt: 'Woman painting on a striped beachside picnic mat with art supplies and golden sunset waves behind in Goa',
    caption: 'Golden hour beachside painting picnic right beside the shoreline.',
    rotationClass: '-rotate-[3.5deg]',
  },
  {
    id: 'gal-2',
    src: '/images/Personalized Craft Table Display.png',
    alt: 'Personalized workshop table display featuring custom name cards and hand-painted coastal surfboard keepsakes',
    caption: 'Personalized workshop tables set with custom name cards and keepsakes.',
    rotationClass: 'rotate-[2.2deg]',
  },
  {
    id: 'gal-3',
    src: '/images/Colorful Cowrie Shell Beach Tassels.png',
    alt: 'Hand holding colourful beaded cowrie-shell beach tassels against sunlit ocean waves',
    caption: 'Colourful beaded cowrie-shell tassels catching the ocean breeze.',
    rotationClass: '-rotate-[1.8deg]',
  },
  {
    id: 'gal-4',
    src: '/images/Vibrant Hand-Painted Bookmark Trio.png',
    alt: 'Hand holding a trio of vibrant hand-painted wooden bookmarks featuring lemons, an orca whale, and a palm sunset',
    caption: 'Hand-painted coastal bookmarks fresh off the workshop table.',
    rotationClass: 'rotate-[3.2deg]',
  },
  {
    id: 'gal-5',
    src: '/images/Sunset Seashell Charm Craft.png',
    alt: 'Hand holding a large scallop shell filled with handmade cowrie and seashell hair clips at beach sunset',
    caption: 'Seashell charms and coastal treasures crafted by the sea at sunset.',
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
