import { Safari } from "@/types";

export const mockSafaris: Safari[] = [
  {
    id: "safari-1",
    slug: "okavango-delta-explorer",
    title: "Okavango Delta Explorer",
    description:
      "Immerse yourself in the pristine wilderness of the Okavango Delta. This safari takes you through diverse ecosystems, from floodplains to dry savannah, offering incredible wildlife encounters.",
    shortDescription:
      "Experience the magic of the Okavango Delta with game drives, mokoro excursions, and bush walks.",
    nights: 7,
    priceFrom: 5500,
    currency: "USD",
    destinations: ["Botswana", "Okavango Delta"],
    highlights: [
      "Mokoro canoe excursions",
      "Walking safaris with expert guides",
      "Night drives",
      "Birdwatching paradise",
    ],
    included: [
      "All meals and beverages",
      "Twice daily activities",
      "Park fees",
      "Laundry service",
    ],
    excluded: ["International flights", "Travel insurance", "Gratuities"],
    featuredImage: "/images/safaris/okavango-explorer.jpg",
    gallery: [
      "/images/safaris/okavango-1.jpg",
      "/images/safaris/okavango-2.jpg",
    ],
    category: "signature",
    featured: true,
  },
  {
    id: "safari-2",
    slug: "victoria-falls-adventure",
    title: "Victoria Falls Adventure",
    description:
      "Combine the thrill of Victoria Falls with incredible wildlife viewing in Hwange National Park. A perfect blend of adventure and safari.",
    shortDescription:
      "From the thunder of the falls to the silence of the bush.",
    nights: 5,
    priceFrom: 4200,
    currency: "USD",
    destinations: ["Zimbabwe", "Victoria Falls", "Hwange"],
    highlights: [
      "Victoria Falls tour",
      "Hwange game drives",
      "Sunset cruise",
      "Optional bungee jumping",
    ],
    included: [
      "All meals",
      "Activities as listed",
      "Park fees",
      "Transfers",
    ],
    excluded: ["Optional activities", "Flights", "Visas"],
    featuredImage: "/images/safaris/victoria-falls.jpg",
    gallery: [
      "/images/safaris/vic-falls-1.jpg",
      "/images/safaris/vic-falls-2.jpg",
    ],
    category: "expedition",
    featured: true,
  },
  {
    id: "safari-3",
    slug: "botswana-luxury-circuit",
    title: "Botswana Luxury Circuit",
    description:
      "The ultimate Botswana experience combining three iconic destinations: Chobe, Okavango Delta, and the Makgadikgadi Salt Pans.",
    shortDescription:
      "Three extraordinary destinations in one unforgettable journey.",
    nights: 10,
    priceFrom: 12000,
    currency: "USD",
    destinations: ["Botswana", "Chobe", "Okavango Delta", "Makgadikgadi"],
    highlights: [
      "Elephant encounters in Chobe",
      "Helicopter flip over Delta",
      "Meerkat experience",
      "Star gazing on salt pans",
    ],
    included: [
      "Luxury accommodations",
      "All meals & premium drinks",
      "Light aircraft transfers",
      "All activities",
    ],
    excluded: ["International flights", "Premium champagnes", "Spa treatments"],
    featuredImage: "/images/safaris/botswana-luxury.jpg",
    gallery: [
      "/images/safaris/luxury-1.jpg",
      "/images/safaris/luxury-2.jpg",
    ],
    category: "icon",
    featured: true,
  },
  {
    id: "safari-4",
    slug: "zambia-walking-safari",
    title: "Zambia Walking Safari",
    description:
      "Experience Africa on foot in the birthplace of the walking safari. South Luangwa offers some of the most authentic and immersive wildlife encounters.",
    shortDescription:
      "The ultimate walking safari experience in South Luangwa.",
    nights: 6,
    priceFrom: 4800,
    currency: "USD",
    destinations: ["Zambia", "South Luangwa"],
    highlights: [
      "Daily walking safaris",
      "Night drives",
      "Leopard sightings",
      "Carmine bee-eater colonies",
    ],
    included: [
      "Bush camp accommodation",
      "All meals",
      "Walking safaris",
      "Game drives",
    ],
    excluded: ["Flights", "Travel insurance", "Drinks"],
    featuredImage: "/images/safaris/zambia-walking.jpg",
    gallery: [
      "/images/safaris/walking-1.jpg",
      "/images/safaris/walking-2.jpg",
    ],
    category: "expedition",
    featured: false,
  },
  {
    id: "safari-5",
    slug: "hwange-family-safari",
    title: "Hwange Family Safari",
    description:
      "A family-friendly adventure in Zimbabwe's largest national park. Perfect for introducing children to the wonders of the African bush.",
    shortDescription:
      "Create lifelong memories with your family in the African wilderness.",
    nights: 5,
    priceFrom: 3800,
    currency: "USD",
    destinations: ["Zimbabwe", "Hwange"],
    highlights: [
      "Child-friendly activities",
      "Junior ranger program",
      "Elephant herds",
      "Family suites",
    ],
    included: [
      "Family accommodation",
      "All meals",
      "Kid-friendly activities",
      "Babysitting service",
    ],
    excluded: ["Flights", "Insurance", "Personal items"],
    featuredImage: "/images/safaris/hwange-family.jpg",
    gallery: [
      "/images/safaris/family-1.jpg",
      "/images/safaris/family-2.jpg",
    ],
    category: "signature",
    featured: false,
  },
  {
    id: "safari-6",
    slug: "emerald-season-special",
    title: "Emerald Season Special",
    description:
      "Experience Africa's secret season when the landscape transforms into a lush paradise. Witness incredible bird migrations and newborn wildlife.",
    shortDescription:
      "Discover the magic of Africa's green season at exceptional value.",
    nights: 7,
    priceFrom: 3500,
    currency: "USD",
    destinations: ["Botswana", "Okavango Delta", "Chobe"],
    highlights: [
      "Dramatic landscapes",
      "Bird migrations",
      "Newborn animals",
      "Fewer crowds",
    ],
    included: [
      "Premium lodges",
      "All meals & drinks",
      "Activities",
      "Transfers",
    ],
    excluded: ["Flights", "Travel insurance", "Gratuities"],
    featuredImage: "/images/safaris/emerald-season.jpg",
    gallery: [
      "/images/safaris/emerald-1.jpg",
      "/images/safaris/emerald-2.jpg",
    ],
    category: "signature",
    featured: true,
  },
  {
    id: "safari-7",
    slug: "photography-expedition",
    title: "Photography Expedition",
    description:
      "Designed for photography enthusiasts, this safari offers optimal positioning, specialized vehicles, and expert guidance for capturing Africa's wildlife.",
    shortDescription:
      "Capture stunning images with dedicated photography guides.",
    nights: 8,
    priceFrom: 7500,
    currency: "USD",
    destinations: ["Botswana", "Zimbabwe"],
    highlights: [
      "Photography hides",
      "Specialist vehicles",
      "Expert photo guides",
      "Post-processing workshops",
    ],
    included: [
      "Dedicated vehicle",
      "Photo guide",
      "Hide sessions",
      "All meals",
    ],
    excluded: ["Camera equipment", "Flights", "Insurance"],
    featuredImage: "/images/safaris/photography.jpg",
    gallery: [
      "/images/safaris/photo-1.jpg",
      "/images/safaris/photo-2.jpg",
    ],
    category: "expedition",
    featured: false,
  },
  {
    id: "safari-8",
    slug: "honeymoon-escape",
    title: "Honeymoon Escape",
    description:
      "Celebrate your love in the heart of the African wilderness. Romantic dinners, private experiences, and luxurious accommodations await.",
    shortDescription:
      "Begin your journey together in Africa's most romantic settings.",
    nights: 7,
    priceFrom: 8500,
    currency: "USD",
    destinations: ["Botswana", "Okavango Delta"],
    highlights: [
      "Private dinners",
      "Couples spa treatments",
      "Hot air balloon ride",
      "Champagne sundowners",
    ],
    included: [
      "Romantic suite",
      "All dining experiences",
      "Couple activities",
      "Champagne",
    ],
    excluded: ["International flights", "Additional spa", "Premium drinks"],
    featuredImage: "/images/safaris/honeymoon.jpg",
    gallery: [
      "/images/safaris/honeymoon-1.jpg",
      "/images/safaris/honeymoon-2.jpg",
    ],
    category: "icon",
    featured: false,
  },
  {
    id: "safari-9",
    slug: "mobile-camping-adventure",
    title: "Mobile Camping Adventure",
    description:
      "Follow the wildlife migrations with our mobile camping experience. Sleep under canvas in exclusive locations far from the crowds.",
    shortDescription:
      "An authentic safari experience with mobile tented camps.",
    nights: 6,
    priceFrom: 4500,
    currency: "USD",
    destinations: ["Botswana", "Moremi"],
    highlights: [
      "Exclusive campsites",
      "Migration following",
      "Campfire dinners",
      "Star-lit sleeping",
    ],
    included: [
      "Mobile camp setup",
      "All meals",
      "Activities",
      "Experienced crew",
    ],
    excluded: ["Sleeping bags", "Flights", "Insurance"],
    featuredImage: "/images/safaris/mobile-camping.jpg",
    gallery: [
      "/images/safaris/mobile-1.jpg",
      "/images/safaris/mobile-2.jpg",
    ],
    category: "expedition",
    featured: false,
  },
  {
    id: "safari-10",
    slug: "ultimate-african-journey",
    title: "Ultimate African Journey",
    description:
      "The definitive African safari spanning three countries and showcasing the very best of Southern Africa's wilderness areas.",
    shortDescription:
      "The ultimate safari experience across Botswana, Zimbabwe, and Zambia.",
    nights: 14,
    priceFrom: 18000,
    currency: "USD",
    destinations: ["Botswana", "Zimbabwe", "Zambia"],
    highlights: [
      "Three countries",
      "Private guide throughout",
      "Helicopter transfers",
      "Exclusive experiences",
    ],
    included: [
      "All luxury accommodations",
      "All meals & premium drinks",
      "Private guiding",
      "All transfers",
    ],
    excluded: ["International flights", "Personal shopping", "Gratuities"],
    featuredImage: "/images/safaris/ultimate-journey.jpg",
    gallery: [
      "/images/safaris/ultimate-1.jpg",
      "/images/safaris/ultimate-2.jpg",
    ],
    category: "icon",
    featured: true,
  },
];

export const getFeaturedSafaris = () =>
  mockSafaris.filter((safari) => safari.featured);

export const getSafarisByCategory = (category: Safari["category"]) =>
  mockSafaris.filter((safari) => safari.category === category);

export const getSafariBySlug = (slug: string) =>
  mockSafaris.find((safari) => safari.slug === slug);
