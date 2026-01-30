import { Destination } from "@/types";

export const mockDestinations: Destination[] = [
  {
    id: "dest-1",
    slug: "okavango-delta",
    name: "Okavango Delta",
    country: "Botswana",
    countrySlug: "botswana",
    description:
      "The Okavango Delta is a UNESCO World Heritage Site and one of Africa's last remaining great wildlife habitats. This unique inland delta floods annually, creating a maze of lagoons, channels, and islands that support an incredible diversity of life.",
    shortDescription:
      "A UNESCO World Heritage Site teeming with wildlife in pristine waterways.",
    featuredImage: "/images/destinations/okavango-delta.jpg",
    gallery: [
      "/images/destinations/okavango-1.jpg",
      "/images/destinations/okavango-2.jpg",
    ],
    camps: [],
    highlights: [
      "UNESCO World Heritage Site",
      "Annual flood cycle",
      "Big Five viewing",
      "Mokoro excursions",
      "Walking safaris",
    ],
    bestTimeToVisit: "May to October (dry season)",
    wildlife: [
      "African elephant",
      "Lion",
      "Leopard",
      "Buffalo",
      "Wild dog",
      "Hippo",
      "Crocodile",
    ],
  },
  {
    id: "dest-2",
    slug: "chobe",
    name: "Chobe National Park",
    country: "Botswana",
    countrySlug: "botswana",
    description:
      "Chobe National Park is renowned for its elephant population - the largest in Africa. The Chobe River provides a lifeline for wildlife, offering spectacular game viewing both on land and by boat.",
    shortDescription:
      "Home to Africa's largest elephant herds along the scenic Chobe River.",
    featuredImage: "/images/destinations/chobe.jpg",
    gallery: [
      "/images/destinations/chobe-1.jpg",
      "/images/destinations/chobe-2.jpg",
    ],
    camps: [],
    highlights: [
      "Largest elephant population",
      "Chobe River",
      "Boat safaris",
      "Predator sightings",
      "Close to Victoria Falls",
    ],
    bestTimeToVisit: "May to October",
    wildlife: [
      "Elephant",
      "Lion",
      "Leopard",
      "Buffalo",
      "Hippo",
      "Crocodile",
      "Sable antelope",
    ],
  },
  {
    id: "dest-3",
    slug: "moremi",
    name: "Moremi Game Reserve",
    country: "Botswana",
    countrySlug: "botswana",
    description:
      "Moremi Game Reserve covers the eastern portion of the Okavango Delta, combining permanent waterways with dry land. It's consistently rated as one of Africa's premier wildlife destinations.",
    shortDescription:
      "Where the Okavango Delta meets dry land - exceptional wildlife diversity.",
    featuredImage: "/images/destinations/moremi.jpg",
    gallery: [
      "/images/destinations/moremi-1.jpg",
      "/images/destinations/moremi-2.jpg",
    ],
    camps: [],
    highlights: [
      "Diverse ecosystems",
      "Wild dog packs",
      "Predator concentration",
      "Beautiful scenery",
      "Birdwatching",
    ],
    bestTimeToVisit: "April to October",
    wildlife: [
      "Wild dog",
      "Lion",
      "Leopard",
      "Cheetah",
      "Elephant",
      "Buffalo",
      "Hippo",
    ],
  },
  {
    id: "dest-4",
    slug: "makgadikgadi",
    name: "Makgadikgadi Salt Pans",
    country: "Botswana",
    countrySlug: "botswana",
    description:
      "The Makgadikgadi Salt Pans are among the largest salt flats in the world. This surreal landscape transforms seasonally, attracting zebra migrations in the wet season and offering unique stargazing in the dry.",
    shortDescription:
      "Surreal salt flats offering unique wilderness experiences and meerkats.",
    featuredImage: "/images/destinations/makgadikgadi.jpg",
    gallery: [
      "/images/destinations/makgadi-1.jpg",
      "/images/destinations/makgadi-2.jpg",
    ],
    camps: [],
    highlights: [
      "Meerkat encounters",
      "Zebra migration",
      "Quad biking",
      "Stargazing",
      "Sleep-outs",
    ],
    bestTimeToVisit: "April to October (dry) / December to April (migration)",
    wildlife: [
      "Meerkat",
      "Brown hyena",
      "Zebra",
      "Wildebeest",
      "Flamingo",
      "Aardvark",
    ],
  },
  {
    id: "dest-5",
    slug: "hwange",
    name: "Hwange National Park",
    country: "Zimbabwe",
    countrySlug: "zimbabwe",
    description:
      "Zimbabwe's largest national park, Hwange is famous for its huge elephant herds and diverse predator population. The park's pumped waterholes provide excellent dry season game viewing.",
    shortDescription:
      "Zimbabwe's largest park with remarkable elephant herds and predators.",
    featuredImage: "/images/destinations/hwange.jpg",
    gallery: [
      "/images/destinations/hwange-1.jpg",
      "/images/destinations/hwange-2.jpg",
    ],
    camps: [],
    highlights: [
      "Elephant herds",
      "Waterhole game viewing",
      "Walking safaris",
      "Wild dog",
      "Night drives",
    ],
    bestTimeToVisit: "July to October",
    wildlife: [
      "Elephant",
      "Lion",
      "Leopard",
      "Wild dog",
      "Cheetah",
      "Sable antelope",
      "Giraffe",
    ],
  },
  {
    id: "dest-6",
    slug: "victoria-falls-zimbabwe",
    name: "Victoria Falls",
    country: "Zimbabwe",
    countrySlug: "zimbabwe",
    description:
      "Victoria Falls, known locally as 'The Smoke That Thunders,' is one of the Seven Natural Wonders of the World. The town offers adventure activities and serves as a gateway to Zimbabwean safari experiences.",
    shortDescription:
      "The spectacular 'Smoke That Thunders' - a Natural Wonder of the World.",
    featuredImage: "/images/destinations/victoria-falls.jpg",
    gallery: [
      "/images/destinations/vic-falls-1.jpg",
      "/images/destinations/vic-falls-2.jpg",
    ],
    camps: [],
    highlights: [
      "World's largest waterfall",
      "Adventure activities",
      "Zambezi River",
      "Rainforest walk",
      "Gateway to safari",
    ],
    bestTimeToVisit: "February to May (high water) / August to December (low water)",
    wildlife: [
      "Hippo",
      "Crocodile",
      "Elephant",
      "Vervet monkey",
      "Various birds",
    ],
  },
  {
    id: "dest-7",
    slug: "mana-pools",
    name: "Mana Pools National Park",
    country: "Zimbabwe",
    countrySlug: "zimbabwe",
    description:
      "Mana Pools is a UNESCO World Heritage Site on the Zambezi River, famous for its walking safaris and elephant that stand on hind legs to reach high acacia pods. It offers an exclusive, intimate safari experience.",
    shortDescription:
      "UNESCO site famed for walking safaris and elephants that stand on hind legs.",
    featuredImage: "/images/destinations/mana-pools.jpg",
    gallery: [
      "/images/destinations/mana-1.jpg",
      "/images/destinations/mana-2.jpg",
    ],
    camps: [],
    highlights: [
      "Walking safaris",
      "Canoe safaris",
      "Elephants feeding",
      "Wild dog",
      "Exclusive experience",
    ],
    bestTimeToVisit: "May to November",
    wildlife: [
      "Elephant",
      "Lion",
      "Wild dog",
      "Leopard",
      "Buffalo",
      "Hippo",
      "Crocodile",
    ],
  },
  {
    id: "dest-8",
    slug: "south-luangwa",
    name: "South Luangwa National Park",
    country: "Zambia",
    countrySlug: "zambia",
    description:
      "South Luangwa is the birthplace of the walking safari and one of Africa's greatest wildlife sanctuaries. The Luangwa River supports exceptional concentrations of wildlife, particularly during the dry season.",
    shortDescription:
      "Birthplace of the walking safari with exceptional wildlife concentrations.",
    featuredImage: "/images/destinations/south-luangwa.jpg",
    gallery: [
      "/images/destinations/luangwa-1.jpg",
      "/images/destinations/luangwa-2.jpg",
    ],
    camps: [],
    highlights: [
      "Walking safaris",
      "Night drives",
      "Leopard sightings",
      "Carmine bee-eaters",
      "Wild dog",
    ],
    bestTimeToVisit: "May to October",
    wildlife: [
      "Leopard",
      "Lion",
      "Wild dog",
      "Elephant",
      "Buffalo",
      "Hippo",
      "Thornicroft's giraffe",
    ],
  },
  {
    id: "dest-9",
    slug: "lower-zambezi",
    name: "Lower Zambezi National Park",
    country: "Zambia",
    countrySlug: "zambia",
    description:
      "The Lower Zambezi offers a diverse safari experience with excellent game viewing, canoeing, and fishing on the mighty Zambezi River. The escarpment backdrop creates a stunning setting.",
    shortDescription:
      "Exceptional multi-activity safari on the mighty Zambezi River.",
    featuredImage: "/images/destinations/lower-zambezi.jpg",
    gallery: [
      "/images/destinations/zambezi-1.jpg",
      "/images/destinations/zambezi-2.jpg",
    ],
    camps: [],
    highlights: [
      "Canoe safaris",
      "Tiger fishing",
      "Walking safaris",
      "Boat cruises",
      "Scenic escarpment",
    ],
    bestTimeToVisit: "April to November",
    wildlife: [
      "Elephant",
      "Lion",
      "Leopard",
      "Buffalo",
      "Hippo",
      "Crocodile",
      "Wild dog",
    ],
  },
  {
    id: "dest-10",
    slug: "victoria-falls-zambia",
    name: "Livingstone & Victoria Falls",
    country: "Zambia",
    countrySlug: "zambia",
    description:
      "The Zambian side of Victoria Falls offers unique perspectives including the famous Devil's Pool. The historic town of Livingstone provides a base for falls visits and adventure activities.",
    shortDescription:
      "The Zambian side of Victoria Falls featuring the famous Devil's Pool.",
    featuredImage: "/images/destinations/livingstone.jpg",
    gallery: [
      "/images/destinations/livingstone-1.jpg",
      "/images/destinations/livingstone-2.jpg",
    ],
    camps: [],
    highlights: [
      "Devil's Pool",
      "Falls views",
      "Adventure activities",
      "Historic Livingstone",
      "Zambezi sunset cruise",
    ],
    bestTimeToVisit: "Year-round (Devil's Pool: August to December)",
    wildlife: [
      "Hippo",
      "Crocodile",
      "Elephant",
      "Giraffe",
      "Zebra",
    ],
  },
];

export const getDestinationsByCountry = (country: string) =>
  mockDestinations.filter(
    (dest) => dest.countrySlug === country.toLowerCase()
  );

export const getDestinationBySlug = (slug: string) =>
  mockDestinations.find((dest) => dest.slug === slug);

export const getAllCountries = () => {
  const countries = [...new Set(mockDestinations.map((dest) => dest.country))];
  return countries.map((country) => ({
    name: country,
    slug: country.toLowerCase(),
    destinations: getDestinationsByCountry(country.toLowerCase()),
  }));
};
