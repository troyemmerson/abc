import { NavigationItem } from "@/types";

export const navigationItems: NavigationItem[] = [
  {
    id: "safaris",
    label: "Safaris",
    href: "/safaris",
    description: "Discover our curated safari experiences",
    children: [
      {
        id: "all-safaris",
        label: "All Safaris",
        href: "/safaris",
        description: "Browse our complete collection",
      },
      {
        id: "expedition",
        label: "Expedition Safaris",
        href: "/safaris?category=expedition",
        description: "Adventure-focused journeys",
      },
      {
        id: "signature",
        label: "Signature Safaris",
        href: "/safaris?category=signature",
        description: "Our most popular experiences",
      },
      {
        id: "icon",
        label: "Icon Safaris",
        href: "/safaris?category=icon",
        description: "Ultimate luxury adventures",
      },
    ],
    featured: [
      {
        id: "emerald-season",
        title: "Emerald Season Special",
        description: "Experience Africa's green season",
        href: "/safaris/emerald-season",
        image: "/images/featured/emerald-season.jpg",
      },
    ],
  },
  {
    id: "experiences",
    label: "Experiences",
    href: "/experiences",
    description: "Unique activities and adventures",
    children: [
      {
        id: "all-experiences",
        label: "All Experiences",
        href: "/experiences",
        description: "Explore all activities",
      },
      {
        id: "game-drives",
        label: "Game Drives",
        href: "/experiences/game-drives",
        description: "Classic safari experience",
      },
      {
        id: "walking-safaris",
        label: "Walking Safaris",
        href: "/experiences/walking-safaris",
        description: "On foot in the wild",
      },
      {
        id: "water-activities",
        label: "Water Activities",
        href: "/experiences/water-activities",
        description: "Canoe, boat & mokoro trips",
      },
      {
        id: "cultural",
        label: "Cultural Experiences",
        href: "/experiences/cultural",
        description: "Meet local communities",
      },
      {
        id: "photography",
        label: "Photography Safaris",
        href: "/experiences/photography",
        description: "Capture the wild",
      },
    ],
  },
  {
    id: "destinations",
    label: "Destinations",
    href: "/destinations",
    description: "Explore our African destinations",
    children: [
      {
        id: "botswana",
        label: "Botswana",
        href: "/destinations/botswana",
        description: "Okavango Delta & beyond",
      },
      {
        id: "zimbabwe",
        label: "Zimbabwe",
        href: "/destinations/zimbabwe",
        description: "Victoria Falls & Hwange",
      },
      {
        id: "zambia",
        label: "Zambia",
        href: "/destinations/zambia",
        description: "South Luangwa & more",
      },
    ],
    featured: [
      {
        id: "okavango-delta",
        title: "Okavango Delta",
        description: "A UNESCO World Heritage Site",
        href: "/destinations/botswana/okavango-delta",
        image: "/images/featured/okavango.jpg",
      },
    ],
  },
  {
    id: "specials",
    label: "Specials",
    href: "/specials",
    description: "Current offers and promotions",
    children: [
      {
        id: "all-specials",
        label: "All Specials",
        href: "/specials",
        description: "View all current offers",
      },
      {
        id: "last-minute",
        label: "Last Minute Deals",
        href: "/specials?type=last-minute",
        description: "Book now and save",
      },
      {
        id: "early-bird",
        label: "Early Bird Offers",
        href: "/specials?type=early-bird",
        description: "Plan ahead and save",
      },
      {
        id: "honeymoon",
        label: "Honeymoon Specials",
        href: "/specials?type=honeymoon",
        description: "Romantic getaways",
      },
    ],
  },
  {
    id: "the-collective",
    label: "The Collective",
    href: "/the-collective",
    description: "Our camps and lodges",
    children: [
      {
        id: "about-collective",
        label: "About The Collective",
        href: "/the-collective",
        description: "Our story and values",
      },
      {
        id: "camps",
        label: "Our Camps",
        href: "/the-collective/camps",
        description: "Explore our properties",
      },
      {
        id: "sustainability",
        label: "Sustainability",
        href: "/the-collective/sustainability",
        description: "Our commitment to conservation",
      },
      {
        id: "community",
        label: "Community Impact",
        href: "/the-collective/community",
        description: "Supporting local communities",
      },
    ],
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    description: "Learn more about us",
    children: [
      {
        id: "our-story",
        label: "Our Story",
        href: "/about",
        description: "How we began",
      },
      {
        id: "team",
        label: "Our Team",
        href: "/about/team",
        description: "Meet the people behind ABC",
      },
      {
        id: "awards",
        label: "Awards & Recognition",
        href: "/about/awards",
        description: "Industry accolades",
      },
      {
        id: "blog",
        label: "Blog",
        href: "/blog",
        description: "Stories from the bush",
      },
      {
        id: "contact",
        label: "Contact Us",
        href: "/contact",
        description: "Get in touch",
      },
    ],
  },
];

export const secondaryNavItems = [
  { id: "contact", label: "Contact", href: "/contact" },
  { id: "blog", label: "Blog", href: "/blog" },
];
