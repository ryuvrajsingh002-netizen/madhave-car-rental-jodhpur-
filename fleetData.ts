export type CarCategoryFilter = 'All Cars' | 'SUV' | 'Premium' | 'Luxury';

export interface CarVehicle {
  id: string;
  name: string;
  brand: string;
  modelHighlight: string;
  category: Exclude<CarCategoryFilter, 'All Cars'>;
  image: string;
  shortDescription: string;
  detailedDescription: string;
  seating: string;
  rentalOptions: string;
  idealFor: string;
  priceLabel: string;
  highlights: string[];
}

export interface RentalService {
  id: string;
  index: string;
  title: string;
  description: string;
  detailNote: string;
  iconKey: 'key' | 'steering' | 'crown' | 'compass';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  objectPosition?: string;
  aspectClass: string;
  caption: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PhoneLine {
  raw: string;
  display: string;
  tel: string;
  label: string;
}

export const BUSINESS_INFO = {
  brandName: 'MAHADEV CAR RENTAL',
  shortName: 'Mahadev',
  city: 'Jodhpur, Rajasthan, India',
  tagline: 'Your Journey, Your Drive, Your Freedom.',
  whatsappNumber: '917339912622',
  whatsappDisplay: '+91 7339912622',
  copyrightYear: 2026,
  aboutImage: '/src/assets/images/about_jodhpur_luxury_1797859627364.jpg',
  phones: [
    {
      raw: '7339912622',
      display: '+91 7339912622',
      tel: 'tel:+917339912622',
      label: 'Primary Booking & WhatsApp',
    },
    {
      raw: '7742912623',
      display: '+91 7742912623',
      tel: 'tel:+917742912623',
      label: 'Fleet Reservations',
    },
    {
      raw: '9079920656',
      display: '+91 9079920656',
      tel: 'tel:+919079920656',
      label: 'Customer Support',
    },
  ] as PhoneLine[],
};

export const FLEET_VEHICLES: CarVehicle[] = [
  {
    id: 'swift',
    name: 'Maruti Suzuki Swift',
    brand: 'MARUTI SUZUKI',
    modelHighlight: 'SWIFT',
    category: 'Premium',
    image: '/src/assets/images/car_swift_1797859625262.jpg',
    shortDescription:
      'Agile, fuel-efficient hatchback suited for effortless city cruising across Jodhpur heritage lanes and quick weekend trips.',
    detailedDescription:
      'The Maruti Suzuki Swift pairs nimble urban handling with modern cabin comfort. Ideal for solo travellers, couples, and business visitors seeking an easy, reliable drive across Jodhpur and nearby destinations.',
    seating: '5 Seats',
    rentalOptions: 'Self Drive / With Driver',
    idealFor: 'City & Day Trips',
    priceLabel: 'Rate on Request',
    highlights: [
      'Smooth city maneuverability and parking ease',
      'Clean, well-maintained cabin for comfortable travel',
      'Available for self-drive or chauffeur-driven bookings',
      'Flexible daily and multi-day rental plans',
    ],
  },
  {
    id: 'thar',
    name: 'Mahindra Thar',
    brand: 'MAHINDRA',
    modelHighlight: 'THAR',
    category: 'SUV',
    image: '/src/assets/images/car_thar_1797859625460.jpg',
    shortDescription:
      'Iconic 4x4 presence built for desert highways, scenic Rajasthan road trips, and standout arrivals in the Blue City.',
    detailedDescription:
      'Command attention on every stretch of highway with the Mahindra Thar. Blending bold off-road styling with rugged highway confidence, it is a top pick for adventurers, pre-wedding shoots, and desert getaways around Jodhpur.',
    seating: '4 Seats',
    rentalOptions: 'Self Drive / With Driver',
    idealFor: 'Adventure & Road Trips',
    priceLabel: 'Rate on Request',
    highlights: [
      'Distinctive commanding SUV stance and ground clearance',
      'Ready for Rajasthan highways and weekend escapes',
      'Popular for events, leisure trips, and photography',
      'Instant WhatsApp availability confirmation',
    ],
  },
  {
    id: 'scorpio',
    name: 'Mahindra Scorpio',
    brand: 'MAHINDRA',
    modelHighlight: 'SCORPIO',
    category: 'SUV',
    image: '/src/assets/images/car_scorpio_1797859625015.jpg',
    shortDescription:
      'Spacious, muscular full-size SUV offering authoritative road presence for family tours, VIP travel, and long-distance drives.',
    detailedDescription:
      'Built for comfort over distance, the Mahindra Scorpio delivers generous cabin space, strong highway composure, and unmistakable presence. Whether escorting family across Rajasthan or arriving at corporate events, it handles every route effortlessly.',
    seating: '7 Seats',
    rentalOptions: 'Self Drive / With Driver',
    idealFor: 'Family & Long Journeys',
    priceLabel: 'Rate on Request',
    highlights: [
      'Generous room for groups, families, and luggage',
      'Composed ride quality for outstation highways',
      'Professional driver option available on request',
      'Flexible pickup arrangements across Jodhpur',
    ],
  },
  {
    id: 'fronx',
    name: 'Maruti Suzuki Fronx',
    brand: 'MARUTI SUZUKI',
    modelHighlight: 'FRONX',
    category: 'Premium',
    image: '/src/assets/images/car_fronx_1797859625110.jpg',
    shortDescription:
      'Contemporary coupe-crossover combining sculptural design, elevated seating, and refined ride comfort for modern travellers.',
    detailedDescription:
      'The Maruti Suzuki Fronx strikes the ideal balance between hatchback agility and SUV poise. With sharp contemporary styling and a refined cabin, it is tailored for stylish city drives and relaxed highway journeys.',
    seating: '5 Seats',
    rentalOptions: 'Self Drive / With Driver',
    idealFor: 'Executive & Touring',
    priceLabel: 'Rate on Request',
    highlights: [
      'Modern crossover stance with split LED styling',
      'Refined comfort for airport and hotel transfers',
      'Balanced choice for solo, couple, or family travel',
      'Hassle-free reservation via call or WhatsApp',
    ],
  },
  {
    id: 'luxury-cars',
    name: 'Luxury Cars',
    brand: 'FLAGSHIP',
    modelHighlight: 'LUXURY COLLECTION',
    category: 'Luxury',
    image: '/src/assets/images/car_luxury_1797859627398.jpg',
    shortDescription:
      'Curated luxury sedans and executive SUVs for royal weddings, VIP hospitality, milestone celebrations, and premier arrivals.',
    detailedDescription:
      'Elevate weddings, VIP transfers, corporate delegations, and grand celebrations with our flagship luxury collection. Reach out directly on WhatsApp or call our reservation desk to confirm current luxury models and bespoke chauffeur packages.',
    seating: '4–7 Seats',
    rentalOptions: 'Chauffeur & Select Self Drive',
    idealFor: 'Weddings & VIP Events',
    priceLabel: 'Rate on Request',
    highlights: [
      'Executive presentation for weddings and VIP guests',
      'Dedicated chauffeur service for effortless travel',
      'Custom scheduling for events and full-day bookings',
      'Direct concierge coordination via WhatsApp',
    ],
  },
];

export const RENTAL_SERVICES: RentalService[] = [
  {
    id: 'self-drive',
    index: '01',
    title: 'SELF DRIVE',
    description:
      'Drive independently and explore Jodhpur at your own pace with flexible pickup and return schedules.',
    detailNote: 'Complete privacy & route freedom',
    iconKey: 'key',
  },
  {
    id: 'with-driver',
    index: '02',
    title: 'WITH DRIVER',
    description:
      'Enjoy comfortable, stress-free journeys with a courteous, experienced driver who knows Jodhpur and Rajasthan highways.',
    detailNote: 'Doorstep pickup & local expertise',
    iconKey: 'steering',
  },
  {
    id: 'luxury-rentals',
    index: '03',
    title: 'LUXURY RENTALS',
    description:
      'Experience flagship premium vehicles tailored for weddings, VIP delegations, corporate hosting, and special occasions.',
    detailNote: 'Concierge-grade arrival presentation',
    iconKey: 'crown',
  },
  {
    id: 'suv-rentals',
    index: '04',
    title: 'SUV RENTALS',
    description:
      'Explore city roads, fort viewpoints, and long outstation highways in spacious, road-ready SUVs built for comfort.',
    detailNote: 'Thar, Scorpio & flagship SUVs',
    iconKey: 'compass',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Reliable Car Rentals',
    description:
      'Timely handovers and dependable vehicles ready for city drives, airport transfers, and Rajasthan road trips.',
  },
  {
    index: '02',
    title: 'Premium Vehicles',
    description:
      'A curated lineup spanning Swift, Fronx, Thar, Scorpio, and luxury models maintained for clean, comfortable travel.',
  },
  {
    index: '03',
    title: 'Self Drive & With Driver Options',
    description:
      'Choose independent self-drive freedom or relax behind an experienced chauffeur depending on your itinerary.',
  },
  {
    index: '04',
    title: 'Easy Booking',
    description:
      'Submit your trip details in seconds and send your booking inquiry directly to our WhatsApp reservation desk.',
  },
  {
    index: '05',
    title: 'Customer Convenience',
    description:
      'Three dedicated phone lines for swift assistance, transparent rate quotes, and smooth pickup coordination.',
  },
  {
    index: '06',
    title: 'Flexible Rental Options',
    description:
      'Plans suited to quick local visits, full-day sightseeing, outstation journeys, weddings, and multi-day trips.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-fort',
    title: 'Royal Jodhpur Evening Arrival',
    category: 'Heritage Drive Experience',
    image: '/src/assets/images/about_jodhpur_luxury_1797859627364.jpg',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    caption: 'Flagship luxury SUV against the illuminated sandstone backdrop of Jodhpur at twilight.',
  },
  {
    id: 'gal-luxury',
    title: 'Showroom Luxury Lineup',
    category: 'Luxury Cars',
    image: '/src/assets/images/car_luxury_1797859627398.jpg',
    aspectClass: 'aspect-[4/3]',
    caption: 'Black executive SUV and limousine prepared under studio lighting for milestone occasions.',
  },
  {
    id: 'gal-thar',
    title: 'Mahindra Thar 4x4 Presence',
    category: 'SUV Collection',
    image: '/src/assets/images/car_thar_1797859625460.jpg',
    aspectClass: 'aspect-[4/3]',
    caption: 'Commanding matte-and-gloss black Thar ready for desert routes and adventure drives.',
  },
  {
    id: 'gal-scorpio',
    title: 'Mahindra Scorpio Studio View',
    category: 'SUV Collection',
    image: '/src/assets/images/car_scorpio_1797859625015.jpg',
    aspectClass: 'aspect-[4/3]',
    caption: 'Full-size sculpted SUV offering spacious seating and highway poise.',
  },
  {
    id: 'gal-fronx',
    title: 'Maruti Suzuki Fronx Profile',
    category: 'Exterior Photography',
    image: '/src/assets/images/car_fronx_1797859625110.jpg',
    aspectClass: 'aspect-[4/3]',
    caption: 'Sleek metallic crossover with signature LED DRLs and sculpted body lines.',
  },
  {
    id: 'gal-swift',
    title: 'Maruti Suzuki Swift Showroom',
    category: 'City & Premium',
    image: '/src/assets/images/car_swift_1797859625262.jpg',
    aspectClass: 'md:col-span-2 aspect-[16/9] md:aspect-[21/9]',
    objectPosition: 'center 52%',
    caption: 'Modern dual-tone hatchback prepared for agile city journeys across Jodhpur.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-book',
    question: 'How can I book a car?',
    answer:
      'Use our booking form to enter your name, mobile number, preferred car, rental type, dates, and pickup location in Jodhpur. Clicking "Book Your Car on WhatsApp" prepares your inquiry and opens WhatsApp directly with +91 7339912622, or you can call any of our three numbers for immediate confirmation.',
  },
  {
    id: 'faq-self-drive',
    question: 'Do you provide self-drive cars?',
    answer:
      'Yes, Mahadev Car Rental provides self-drive car rental options in Jodhpur across eligible fleet vehicles including the Swift, Fronx, Thar, and Scorpio. Share your dates and valid license details with our desk to confirm availability.',
  },
  {
    id: 'faq-driver',
    question: 'Is a driver available?',
    answer:
      'Yes, you can choose our With Driver service for relaxed city sightseeing, airport or railway transfers, weddings, and long-distance outstation travel across Rajasthan.',
  },
  {
    id: 'faq-cars',
    question: 'Which cars are available?',
    answer:
      'Our fleet features the Maruti Suzuki Swift, Mahindra Thar, Mahindra Scorpio, Maruti Suzuki Fronx, and a curated selection of Luxury Cars for special events and VIP travel.',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact Mahadev Car Rental?',
    answer:
      'You can reach our Jodhpur reservation team directly by phone at +91 7339912622, +91 7742912623, or +91 9079920656, or message us anytime on WhatsApp at +91 7339912622.',
  },
];

export interface BookingFormPayload {
  customerName: string;
  mobileNumber: string;
  selectedCar: string;
  rentalType: 'Self Drive' | 'With Driver';
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  message: string;
}

export function buildWhatsAppBookingUrl(payload: BookingFormPayload): string {
  const lines = [
    'Hello Mahadev Car Rental - Jodhpur,',
    'I would like to inquire about booking a car:',
    '',
    `Name: ${payload.customerName.trim()}`,
    `Mobile: ${payload.mobileNumber.trim()}`,
    `Car: ${payload.selectedCar}`,
    `Rental Type: ${payload.rentalType}`,
    `Pickup Date: ${payload.pickupDate || 'To be confirmed'}`,
    `Return Date: ${payload.returnDate || 'To be confirmed'}`,
    `Pickup Location: ${payload.pickupLocation.trim() || 'Jodhpur'}`,
  ];

  if (payload.message.trim()) {
    lines.push(`Additional Message: ${payload.message.trim()}`);
  }

  lines.push('', 'Please share availability and rental pricing.');
  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encoded}`;
}

export function buildQuickWhatsAppUrl(customText?: string): string {
  const text =
    customText ||
    'Hello Mahadev Car Rental - Jodhpur, I would like to inquire about available cars and rental rates.';
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
