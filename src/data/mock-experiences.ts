import { Experience } from "@/types";

export const mockExperiences: Experience[] = [
  {
    id: "exp-1",
    slug: "game-drives",
    title: "Game Drives",
    description:
      "Our game drives offer the classic African safari experience. Board our custom 4x4 vehicles with expert guides to track and observe wildlife in their natural habitat. Morning and afternoon drives optimize wildlife sightings.",
    shortDescription:
      "Classic safari game drives with expert guides in custom vehicles.",
    featuredImage: "/images/experiences/game-drives.jpg",
    gallery: [
      "/images/experiences/game-drive-1.jpg",
      "/images/experiences/game-drive-2.jpg",
    ],
    category: "Wildlife",
    destinations: ["Botswana", "Zimbabwe", "Zambia"],
    duration: "3-4 hours",
    highlights: [
      "Expert tracker and guide",
      "Open-sided vehicles",
      "Sundowner drinks",
      "Night drives available",
    ],
  },
  {
    id: "exp-2",
    slug: "walking-safaris",
    title: "Walking Safaris",
    description:
      "Experience the African bush on foot with our qualified walking guides. This intimate experience brings you closer to nature, focusing on tracks, insects, plants, and smaller wildlife often missed from a vehicle.",
    shortDescription:
      "Intimate bush walks led by armed professional guides.",
    featuredImage: "/images/experiences/walking-safari.jpg",
    gallery: [
      "/images/experiences/walking-1.jpg",
      "/images/experiences/walking-2.jpg",
    ],
    category: "Adventure",
    destinations: ["Zambia", "Zimbabwe", "Botswana"],
    duration: "2-4 hours",
    highlights: [
      "Professional armed guide",
      "Learn tracking skills",
      "Bird identification",
      "Medicinal plants",
    ],
  },
  {
    id: "exp-3",
    slug: "mokoro-excursions",
    title: "Mokoro Excursions",
    description:
      "Glide silently through the crystal-clear channels of the Okavango Delta in a traditional dugout canoe. This serene experience offers unique perspectives of aquatic wildlife and birdlife.",
    shortDescription:
      "Traditional canoe trips through the Okavango Delta waterways.",
    featuredImage: "/images/experiences/mokoro.jpg",
    gallery: [
      "/images/experiences/mokoro-1.jpg",
      "/images/experiences/mokoro-2.jpg",
    ],
    category: "Water",
    destinations: ["Botswana"],
    duration: "2-3 hours",
    highlights: [
      "Traditional experience",
      "Silent wildlife viewing",
      "Water lily channels",
      "Expert polers",
    ],
  },
  {
    id: "exp-4",
    slug: "boat-safaris",
    title: "Boat Safaris",
    description:
      "Explore Africa's waterways by boat, offering excellent opportunities for wildlife viewing along the riverbanks. Perfect for photographing elephants, hippos, crocodiles, and abundant birdlife.",
    shortDescription:
      "Wildlife viewing from the comfort of safari boats.",
    featuredImage: "/images/experiences/boat-safari.jpg",
    gallery: [
      "/images/experiences/boat-1.jpg",
      "/images/experiences/boat-2.jpg",
    ],
    category: "Water",
    destinations: ["Botswana", "Zimbabwe", "Zambia"],
    duration: "2-3 hours",
    highlights: [
      "Riverside wildlife",
      "Sunset cruises",
      "Photography opportunities",
      "Drinks included",
    ],
  },
  {
    id: "exp-5",
    slug: "fishing",
    title: "Tiger Fishing",
    description:
      "Test your angling skills against the legendary tiger fish. Our experienced guides will take you to the best spots on the Zambezi or Chobe rivers for an exciting catch-and-release fishing experience.",
    shortDescription:
      "Catch-and-release tiger fishing on Africa's great rivers.",
    featuredImage: "/images/experiences/fishing.jpg",
    gallery: [
      "/images/experiences/fishing-1.jpg",
      "/images/experiences/fishing-2.jpg",
    ],
    category: "Water",
    destinations: ["Zimbabwe", "Zambia", "Botswana"],
    duration: "Half day / Full day",
    highlights: [
      "Tiger fish",
      "Experienced guides",
      "Equipment provided",
      "Scenic rivers",
    ],
  },
  {
    id: "exp-6",
    slug: "cultural-visits",
    title: "Cultural Village Visits",
    description:
      "Connect with local communities and learn about traditional ways of life. Visit villages, meet artisans, and gain insight into the rich cultural heritage of the region.",
    shortDescription:
      "Authentic encounters with local communities and traditions.",
    featuredImage: "/images/experiences/cultural.jpg",
    gallery: [
      "/images/experiences/cultural-1.jpg",
      "/images/experiences/cultural-2.jpg",
    ],
    category: "Cultural",
    destinations: ["Botswana", "Zimbabwe", "Zambia"],
    duration: "2-3 hours",
    highlights: [
      "Meet local people",
      "Traditional crafts",
      "Village schools",
      "Community projects",
    ],
  },
  {
    id: "exp-7",
    slug: "birdwatching",
    title: "Birdwatching",
    description:
      "Southern Africa is a birder's paradise with over 900 species recorded. Our specialist birding guides will help you spot and identify both endemic and migratory species.",
    shortDescription:
      "Expert-guided birding experiences in pristine habitats.",
    featuredImage: "/images/experiences/birdwatching.jpg",
    gallery: [
      "/images/experiences/birding-1.jpg",
      "/images/experiences/birding-2.jpg",
    ],
    category: "Wildlife",
    destinations: ["Botswana", "Zimbabwe", "Zambia"],
    duration: "3-4 hours",
    highlights: [
      "900+ species",
      "Specialist guides",
      "Carmine bee-eaters",
      "Pel's fishing owl",
    ],
  },
  {
    id: "exp-8",
    slug: "photography-hides",
    title: "Photography Hides",
    description:
      "Get up close to wildlife from our specially designed photography hides. Positioned at waterholes and key locations, these hides offer unique eye-level perspectives for stunning images.",
    shortDescription:
      "Eye-level wildlife photography from specialized hides.",
    featuredImage: "/images/experiences/photo-hide.jpg",
    gallery: [
      "/images/experiences/hide-1.jpg",
      "/images/experiences/hide-2.jpg",
    ],
    category: "Photography",
    destinations: ["Zimbabwe", "Botswana"],
    duration: "2-4 hours",
    highlights: [
      "Eye-level angles",
      "Waterhole positions",
      "Bean bags provided",
      "Expert guidance",
    ],
  },
  {
    id: "exp-9",
    slug: "helicopter-flights",
    title: "Helicopter Flights",
    description:
      "See Africa from above with spectacular helicopter flights over the Okavango Delta, Victoria Falls, or other iconic landscapes. An unforgettable perspective of the wilderness below.",
    shortDescription:
      "Breathtaking aerial views of Africa's iconic landscapes.",
    featuredImage: "/images/experiences/helicopter.jpg",
    gallery: [
      "/images/experiences/heli-1.jpg",
      "/images/experiences/heli-2.jpg",
    ],
    category: "Adventure",
    destinations: ["Botswana", "Zimbabwe"],
    duration: "15-60 minutes",
    highlights: [
      "Delta patterns",
      "Victoria Falls",
      "Wildlife spotting",
      "Photo opportunities",
    ],
  },
  {
    id: "exp-10",
    slug: "hot-air-balloon",
    title: "Hot Air Balloon Safari",
    description:
      "Float silently over the African savannah at sunrise for a truly magical experience. Watch wildlife from above and conclude with a champagne breakfast in the bush.",
    shortDescription:
      "Sunrise balloon flights with champagne breakfast.",
    featuredImage: "/images/experiences/balloon.jpg",
    gallery: [
      "/images/experiences/balloon-1.jpg",
      "/images/experiences/balloon-2.jpg",
    ],
    category: "Adventure",
    destinations: ["Botswana"],
    duration: "3-4 hours",
    highlights: [
      "Sunrise flight",
      "Champagne breakfast",
      "Aerial wildlife viewing",
      "Certificate",
    ],
  },
  {
    id: "exp-11",
    slug: "night-drives",
    title: "Night Drives",
    description:
      "Venture into the bush after dark to discover Africa's nocturnal wildlife. Using spotlights, seek out predators on the hunt, owls, honey badgers, and other creatures of the night.",
    shortDescription:
      "Explore the bush after dark to spot nocturnal wildlife.",
    featuredImage: "/images/experiences/night-drive.jpg",
    gallery: [
      "/images/experiences/night-1.jpg",
      "/images/experiences/night-2.jpg",
    ],
    category: "Wildlife",
    destinations: ["Zambia", "Zimbabwe", "Botswana"],
    duration: "2-3 hours",
    highlights: [
      "Predator activity",
      "Nocturnal species",
      "Spotlight tracking",
      "Star gazing",
    ],
  },
  {
    id: "exp-12",
    slug: "bush-dinners",
    title: "Bush Dinners",
    description:
      "Dine under the African stars at a specially prepared bush setting. Enjoy gourmet cuisine by lantern light, surrounded by the sounds of the wilderness.",
    shortDescription:
      "Romantic dining experiences under the African stars.",
    featuredImage: "/images/experiences/bush-dinner.jpg",
    gallery: [
      "/images/experiences/dinner-1.jpg",
      "/images/experiences/dinner-2.jpg",
    ],
    category: "Dining",
    destinations: ["Botswana", "Zimbabwe", "Zambia"],
    duration: "3 hours",
    highlights: [
      "Starlit dining",
      "Gourmet cuisine",
      "Bush ambiance",
      "Traditional stories",
    ],
  },
  {
    id: "exp-13",
    slug: "star-gazing",
    title: "Star Gazing",
    description:
      "The African wilderness offers some of the darkest skies on Earth, perfect for observing the Milky Way, planets, and constellations. Our guides share both astronomical and African star lore.",
    shortDescription:
      "Observe pristine night skies far from light pollution.",
    featuredImage: "/images/experiences/star-gazing.jpg",
    gallery: [
      "/images/experiences/stars-1.jpg",
      "/images/experiences/stars-2.jpg",
    ],
    category: "Adventure",
    destinations: ["Botswana", "Zimbabwe", "Zambia"],
    duration: "1-2 hours",
    highlights: [
      "Pristine dark skies",
      "Telescopes available",
      "African star lore",
      "Southern Cross",
    ],
  },
  {
    id: "exp-14",
    slug: "victoria-falls-tour",
    title: "Victoria Falls Tour",
    description:
      "Experience the awe-inspiring Victoria Falls, one of the Seven Natural Wonders of the World. Walk along the rainforest trail for views of the cascading curtain of water.",
    shortDescription:
      "Guided tours of the mighty Victoria Falls.",
    featuredImage: "/images/experiences/victoria-falls.jpg",
    gallery: [
      "/images/experiences/falls-1.jpg",
      "/images/experiences/falls-2.jpg",
    ],
    category: "Adventure",
    destinations: ["Zimbabwe", "Zambia"],
    duration: "2-3 hours",
    highlights: [
      "Rainforest walk",
      "Viewpoints",
      "Devil's Pool (seasonal)",
      "Spray rainbows",
    ],
  },
];

export const getExperiencesByCategory = (category: string) =>
  mockExperiences.filter((exp) => exp.category === category);

export const getExperienceBySlug = (slug: string) =>
  mockExperiences.find((exp) => exp.slug === slug);

export const getExperiencesByDestination = (destination: string) =>
  mockExperiences.filter((exp) => exp.destinations.includes(destination));
