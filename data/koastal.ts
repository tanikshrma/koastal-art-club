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
  image?: string;
  imageAlt?: string;
  imageObjectPosition?: string;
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
  aspect: 'landscape' | 'portrait';
  objectPositionClass?: string;
  featured?: boolean;
}

export interface ReviewItem {
  id: string;
  participantName: string;
  reviewText: string;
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
  tagline: 'Art Workshops in a Coastal Setting.',
  collaborationLine:
    'In collaboration with Marquis Beach Resort. Exclusively for Marquis Beach Resort guests.',
  collaborationEyebrow: 'KOASTAL ART CLUB × MARQUIS BEACH RESORT',
  location: 'Marquis Beach Resort · North Goa, India',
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
  marquisLogo: '/images/marquis-logo.png',
  names: ['Koastal Art Club', 'Marquis Beach Resort'] as const,
};

export const WORKSHOP_SCHEDULE = {
  days: 'Every Wednesday & Saturday',
  time: '4 PM – 6 PM',
  summary: 'Every Wednesday & Saturday | 4 PM – 6 PM',
  venue: 'Marquis Beach Resort · Exclusively for Resort Guests',
  experience: 'Beginner-friendly',
  materials: 'All materials included',
};

export const WHATSAPP_MESSAGES = {
  general:
    'Hi Koastal Art Club! I would like to enquire about your creative art workshops at Marquis Beach Resort. Please share the available activities and booking details.',
  privateWorkshop:
    'Hi Koastal Art Club! I would like to enquire about organizing a private creative workshop. Please share the details.',
  forWorkshop: (workshopTitle: string) =>
    `Hi Koastal Art Club! I would like to enquire about the ${workshopTitle} workshop at Marquis Beach Resort. Please share the available activities and booking details.`,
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
      'Paint natural seashells with colourful designs and create unique coastal keepsakes to take home.',
    image: '/images/workshops/shell-painting-floral.webp',
    imageAlt:
      'Hands holding two hand-painted purple and pink floral coastal scallop shells finished with gold trim and pearl accents',
    imageObjectPosition: 'object-center',
    whatYouWillCreate:
      'Paint natural seashells with colourful designs and create unique coastal keepsakes to take home.',
    materialsIncluded: [
      'Cleaned natural coastal seashells',
      'Acrylic paints, paint markers & detail brushes',
      'Protective seal & beginner-friendly support',
    ],
    whoIsItFor:
      'Beginners and guests of all ages wanting to paint a bright, personal Goa keepsake.',
  },
  {
    id: 'shell-decoupage',
    title: 'Shell Decoupage',
    description:
      'Transform shells into beautiful floral trays which can be used as a jewellery dish.',
    image: '/images/Floral Shell Coasters on Sunlit Sand.png',
    imageAlt:
      'Four floral decoupage scallop shell trays arranged on warm sunlit sand',
    whatYouWillCreate:
      'Transform shells into beautiful floral trays which can be used as a jewellery dish.',
    materialsIncluded: [
      'Cleaned natural coastal scallop shells',
      'Botanical & floral decoupage papers and sealant',
      'Metallic trim accents, brushes & friendly guidance',
    ],
    whoIsItFor:
      'Marquis Beach Resort guests looking to create a floral coastal jewellery dish to take home.',
  },
  {
    id: 'concrete-tray-painting',
    title: 'Concrete Tray Painting',
    description:
      'Personalise your concrete tray with your art and use it for jewellery and other little essentials.',
    image: '/images/workshops/concrete-tray-painting.webp',
    imageAlt:
      'Hand holding a hand-painted pink and cream scalloped concrete trinket tray featuring a bold red lobster and heart border',
    imageObjectPosition: 'object-[50%_40%]',
    whatYouWillCreate:
      'Personalise your concrete tray with your art and use it for jewellery and other little essentials.',
    materialsIncluded: [
      'Handcrafted concrete tray',
      'Acrylic paints, mixing palettes & detail brushes',
      'Protective finish & guided creative support',
    ],
    whoIsItFor:
      'Marquis Beach Resort guests who enjoy hands-on painting and want a functional trinket tray for everyday essentials.',
  },
  {
    id: 'shell-candle-making',
    title: 'Shell Candle Making',
    description:
      'Create a coastal-themed candle, explore different scents and personalise it with your favourite colour to decorate your space.',
    image: '/images/workshops/shell-candle-making.webp',
    imageAlt:
      'Four pastel pink, sage, lilac, and sky blue handmade coastal shell candles finished with wicks, pearls, and letter beads',
    imageObjectPosition: 'object-center',
    whatYouWillCreate:
      'Create a coastal-themed candle, explore different scents and personalise it with your favourite colour to decorate your space.',
    materialsIncluded: [
      'Natural shell vessel & cotton wicks',
      'Candle wax & curated fragrance oils',
      'Candle dyes & step-by-step pouring guidance',
    ],
    whoIsItFor:
      'Guests who love soothing scents and want to make a coastal-themed decorative candle for their space.',
  },
  {
    id: 'sea-texture-art',
    title: 'Sea Texture Art',
    description:
      'Create ocean-inspired textured artwork and take home a beautiful decorative piece for your space.',
    image: '/images/workshops/beach-artist-ocean-canvas.png',
    imageAlt:
      'Smiling artist seated outdoors displaying a hand-crafted ocean-inspired textured wave and seashell canvas artwork',
    imageObjectPosition: 'object-top',
    whatYouWillCreate:
      'Create ocean-inspired textured artwork and take home a beautiful decorative piece for your space.',
    materialsIncluded: [
      'Art surface ready for textured application',
      'Modelling paste, palette knives & coastal pigments',
      'Guided sculpting and blending techniques',
    ],
    whoIsItFor:
      'Marquis Beach Resort guests drawn to sculptural ocean waves and tactile coastal decor.',
  },
  {
    id: 'canvas-painting',
    title: 'Canvas Painting',
    description:
      'Explore colours, brushstrokes and your imagination on canvas to create a personalised artwork for your home.',
    image: '/images/workshops/canvas-painting.webp',
    imageAlt:
      'Vibrant acrylic canvas painting of a sea turtle swimming among pink hibiscus flowers displayed on a tabletop easel with seashells',
    imageObjectPosition: 'object-[50%_38%]',
    whatYouWillCreate:
      'Explore colours, brushstrokes and your imagination on canvas to create a personalised artwork for your home.',
    materialsIncluded: [
      'Ready-to-paint canvas & tabletop easel',
      'Full set of acrylic paints, palettes & brushes',
      'Relaxed guidance on colour blending and brushstrokes',
    ],
    whoIsItFor:
      'First-time painters and art lovers wanting an unhurried, guided painting session in a coastal setting.',
  },
  {
    id: 'bookmark-painting',
    title: 'Bookmark Painting',
    description:
      'Paint and personalise your own bookmark with creative designs to use with your favourite books.',
    image: '/images/Handmade Teal Sea Turtle Bookmarks.png',
    imageAlt:
      'Hands holding two hand-painted teal sea turtle wooden bookmarks finished with personalized alphabet beads',
    whatYouWillCreate:
      'Paint and personalise your own bookmark with creative designs to use with your favourite books.',
    materialsIncluded: [
      'Smooth wooden bookmark blanks & twine cords',
      'Acrylic paints, detail brushes & alphabet beads',
      'Easy templates and guided brushwork support',
    ],
    whoIsItFor:
      'Book lovers, families, and first-time painters looking for a practical handmade souvenir.',
  },
  {
    id: 'pouch-painting',
    title: 'Pouch Painting',
    description:
      'Personalise a pouch with your own artistic designs and use it to carry your everyday essentials.',
    image: '/images/workshops/pouch-painting.webp',
    imageAlt:
      'Two hand-painted striped canvas zip pouches personalised with bright lemons, cherries, bows, and names',
    imageObjectPosition: 'object-[50%_48%]',
    whatYouWillCreate:
      'Personalise a pouch with your own artistic designs and use it to carry your everyday essentials.',
    materialsIncluded: [
      'Blank fabric zip pouch',
      'Fabric paints, palettes & detail brushes',
      'Motif inspiration and friendly guidance',
    ],
    whoIsItFor:
      'Guests who love functional, custom-painted accessories for travel and daily essentials.',
  },
  {
    id: 'pipe-cleaner-flower-making',
    title: 'Pipe Cleaner Flower Making',
    description:
      'Create colourful handcrafted flowers using pipe cleaners to decorate your space or gift to someone special.',
    image: '/images/workshops/pipe-cleaner-flowers-bouquet.webp',
    imageAlt:
      'Handcrafted bouquet of pink tulips and white coastal daisies sculpted from colourful pipe cleaners and wrapped in crisp white paper',
    imageObjectPosition: 'object-[50%_46%]',
    whatYouWillCreate:
      'Create colourful handcrafted flowers using pipe cleaners to decorate your space or gift to someone special.',
    materialsIncluded: [
      'Assorted colourful pipe cleaners & floral stems',
      'Floral tape & assembly supplies',
      'Step-by-step flower crafting guidance',
    ],
    whoIsItFor:
      'Creatives of all ages who enjoy playful, tactile crafting without paints.',
  },
  {
    id: 'coaster-painting',
    title: 'Coaster Painting',
    description:
      'Paint and personalise your own coasters to add a creative touch to your coffee table.',
    image: '/images/workshops/coaster-painting-cherry.webp',
    imageAlt:
      'Hand holding a hand-painted scalloped yellow-and-white striped coaster adorned with bright red cherry motifs',
    imageObjectPosition: 'object-[50%_58%]',
    whatYouWillCreate:
      'Paint and personalise your own coasters to add a creative touch to your coffee table.',
    materialsIncluded: [
      'Coaster blanks ready for painting',
      'Acrylic paints, palettes & fine brushes',
      'Protective seal & relaxed guidance',
    ],
    whoIsItFor:
      'Guests wanting a playful, functional set of hand-painted coasters for home.',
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
    id: 'coastal-setting',
    icon: 'palm',
    title: 'Coastal Setting',
    description: 'Enjoy art workshops in a welcoming coastal setting.',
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
    id: 'gal-couple-table',
    src: '/images/gallery/couple-painting-shells.webp',
    alt: 'Couple seated side by side at a bamboo-shaded wooden workshop table painting a white seashell with acrylic paints and brushes',
    caption:
      'Side-by-side shell painting over acrylic tubes at our breezy bamboo workshop table.',
    rotationClass: 'rotate-[1.8deg]',
    aspect: 'portrait',
    objectPositionClass: 'object-[50%_28%]',
  },
  {
    id: 'gal-group-shells',
    src: '/images/gallery/IMG_4906.webp',
    alt: 'Seven smiling workshop guests standing together holding up their hand-painted coastal scallop shells featuring floral, starfish, and sunset palm designs',
    caption:
      'Seven smiling guests showing off their hand-painted floral, starfish, and sunset shells.',
    rotationClass: '-rotate-[1.6deg]',
    aspect: 'landscape',
    objectPositionClass: 'object-[50%_22%]',
  },
  {
    id: 'gal-clay-sisters',
    src: '/images/gallery/guest-painting-yellow-shell.webp',
    alt: 'Two smiling workshop guests displaying tiny handmade clay charms including a green frog, a bumblebee, and miniature colourful hats in their palms',
    caption:
      'Two happy makers displaying tiny handmade clay frogs, bumblebees, and sunny hats.',
    rotationClass: 'rotate-[2deg]',
    aspect: 'portrait',
    objectPositionClass: 'object-[50%_22%]',
  },
  {
    id: 'gal-apron-trays',
    src: '/images/gallery/apron-portrait-trays.webp',
    alt: 'Two smiling workshop participants in white aprons holding up their hand-painted scalloped oval trinket trays',
    caption:
      'Aprons on and big smiles while showcasing hand-painted scalloped trinket trays.',
    rotationClass: '-rotate-[2deg]',
    aspect: 'portrait',
    objectPositionClass: 'object-[50%_24%]',
  },
  {
    id: 'gal-couple-lanterns',
    src: '/images/gallery/couple-heart-shell.webp',
    alt: 'Smiling couple beneath warm woven bamboo lanterns showcasing a white scallop shell hand-painted with red and pink hearts',
    caption:
      'Warm woven lanterns and a scallop shell hand-painted with bright red hearts.',
    rotationClass: 'rotate-[2.1deg]',
    aspect: 'portrait',
    objectPositionClass: 'object-[50%_18%]',
  },
  {
    id: 'gal-lobster-guest',
    src: '/images/gallery/guest-lobster-shell.webp',
    alt: 'Smiling guest in a blue t-shirt holding up a white scallop shell hand-painted with a bold red lobster',
    caption:
      'A bold hand-painted red lobster shell crafted with big coastal smiles.',
    rotationClass: '-rotate-[1.7deg]',
    aspect: 'portrait',
    objectPositionClass: 'object-[50%_20%]',
  },
  {
    id: 'gal-yellow-shell-artist',
    src: '/images/gallery/participants-clay-charms.webp',
    alt: 'Workshop participant seated at a bamboo bar table carefully brushing sunny yellow acrylic paint onto a natural scallop shell',
    caption:
      'Focused brushstrokes bringing sunny yellow hues to life on a natural scallop shell.',
    rotationClass: 'rotate-[1.6deg]',
    aspect: 'portrait',
    objectPositionClass: 'object-[50%_38%]',
  },
  {
    id: 'gal-outdoor-duo',
    src: '/images/gallery/IMG_4329.webp',
    alt: 'Two smiling women standing in a lush green garden holding their hand-painted pink floral and turquoise ocean-wave scallop shells',
    caption:
      'Garden sunshine with pink floral blossoms and turquoise ocean-wave painted shells.',
    rotationClass: '-rotate-[1.9deg]',
    aspect: 'portrait',
    objectPositionClass: 'object-top',
  },
];

// Keep empty until the client provides genuine participant names and reviews.
export const REVIEWS: ReviewItem[] = [];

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
    answer:
      'At Marquis Beach Resort — exclusively for Marquis Beach Resort guests.',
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
