import { teeraImages } from "@/config/teera-images";

export type DietaryType = "veg" | "non-veg";

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: string;
  dietary: DietaryType;
  tag?: string;
  image?: string;
  isSample?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
}

export interface ExperiencePillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const teeraConfig = {
  brand: {
    name: "TEERA",
    fullName: "TEERA RESTO CAFE",
    kannadaName: "ತೀರ",
    kannadaPhrase: "ನದಿ ತೀರ",
    kannadaTransliteration: "Nadi Teera",
    eyebrow: "ROOFTOP LAKEVIEW DINING · BENGALURU",
    heroHeading: "A Little Closer to the View.",
    heroSubheading:
      "Discover beautiful evenings, delicious food, and unforgettable moments at Teera.",
    primaryConcept: "Where the city slows down, and the view takes over.",
    supportingTagline: "Good Food. Golden Hours. Lakeside Views.",
    closingLine: "Some places are meant to be experienced, not just visited.",
  },

  colors: {
    forestGreen: "#182D29",
    warmIvory: "#F5F0E6",
    mutedSand: "#D8C7A3",
    earthBrown: "#9B7652",
    sunsetCopper: "#B77C53",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "Our Story", href: "#story" },
    { label: "Experience", href: "#experience" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Location", href: "#location" },
    { label: "Reservations", href: "#reserve" },
  ],

  hero: {
    mobileImage: teeraImages.hero.mobile.src,
    desktopImage: teeraImages.hero.desktop.src,
    imageAlt: teeraImages.hero.desktop.alt,
    primaryCta: { label: "Explore Our Menu", href: "#menu" },
    secondaryCta: { label: "Reserve a Table", href: "#reserve" },
  },

  story: {
    eyebrow: "OUR STORY",
    heading: "More Than Just a Place to Eat.",
    paragraphs: [
      "Teera takes inspiration from the Kannada expression Nadi Teera (ನದಿ ತೀರ) — the shore of a river or lake. It reflects a simple idea: stepping away from the rush of the city to a place where water, open sky and unhurried dining come together.",
      "Above the lake, the rooftop is shaped around golden-hour light, natural textures and warm hospitality — a calm setting made for lingering conversations, shared plates and memorable evenings.",
    ],
    primaryImage: teeraImages.story.primary,
    secondaryImage: teeraImages.story.secondary,
    caption: "ನದಿ ತೀರ — Inspired by the quiet edge of the water",
  },

  experience: {
    eyebrow: "THE TEERA EXPERIENCE",
    heading: "Crafted Around the Water.",
    subheading:
      "Four quiet pillars shape every evening at Teera — from the first golden reflection to the last conversation.",
    pillars: [
      {
        number: "01",
        title: "Rooftop Lakeview",
        subtitle: "Open Horizon",
        description:
          "An open-air rooftop overlooking tranquil water, framed by sky and soft evening breeze.",
        image: teeraImages.experience.rooftopLakeview.src,
        alt: teeraImages.experience.rooftopLakeview.alt,
      },
      {
        number: "02",
        title: "Golden Hour Dining",
        subtitle: "Sunset to Dusk",
        description:
          "Arrive as the sky turns warm copper and stay as lantern light settles over the terrace.",
        image: teeraImages.experience.goldenHourDining.src,
        alt: teeraImages.experience.goldenHourDining.alt,
      },
      {
        number: "03",
        title: "Relaxed Ambience",
        subtitle: "Warm Hospitality",
        description:
          "Natural wood, soft lighting and unhurried service designed to help you slow down.",
        image: teeraImages.experience.relaxedAmbience.src,
        alt: teeraImages.experience.relaxedAmbience.alt,
      },
      {
        number: "04",
        title: "Memorable Gatherings",
        subtitle: "Dates & Celebrations",
        description:
          "A welcoming setting for intimate dinners, catch-ups with friends and family evenings.",
        image: teeraImages.experience.memorableGatherings.src,
        alt: teeraImages.experience.memorableGatherings.alt,
      },
    ] as ExperiencePillar[],
  },

  menu: {
    eyebrow: "FOOD & MENU",
    heading: "Something for Every Craving.",
    isSampleNotice:
      "Editable sample menu — replace these sample dishes and prices in src/config/teera.ts with Teera's official menu.",
    categories: [
      {
        id: "starters",
        label: "Starters",
        subtitle: "Small plates crafted for sharing",
      },
      {
        id: "main-course",
        label: "Main Course",
        subtitle: "Hearty, unhurried evening plates",
      },
      {
        id: "indian-cuisine",
        label: "Indian Cuisine",
        subtitle: "Regional warmth & familiar classics",
      },
      {
        id: "continental",
        label: "Continental",
        subtitle: "Comforting plates with fresh herbs",
      },
      {
        id: "desserts",
        label: "Desserts",
        subtitle: "Sweet finishes after dusk",
      },
      {
        id: "beverages",
        label: "Beverages",
        subtitle: "Sunset coolers & slow-brewed pours",
      },
    ] as MenuCategory[],
    items: [
      {
        id: "sample-st-1",
        categoryId: "starters",
        name: "Sample: Herb-Roasted Flatbread",
        description:
          "Stone-baked flatbread brushed with infused oil, sea salt and fresh herbs. (Sample item)",
        price: "₹ —",
        dietary: "veg",
        image: teeraImages.menu.starters,
        isSample: true,
      },
      {
        id: "sample-st-2",
        categoryId: "starters",
        name: "Sample: Crispy Pepper Lotus Stem",
        description:
          "Crisp lotus stem tossed in cracked black pepper, curry leaf and warm glaze. (Sample item)",
        price: "₹ —",
        dietary: "veg",
        image: teeraImages.menu.indianCuisine,
        isSample: true,
      },
      {
        id: "sample-st-3",
        categoryId: "starters",
        name: "Sample: Charred Coastal Skewers",
        description:
          "Marinated skewers finished over open flame with citrus and cooling herb dip. (Sample item)",
        price: "₹ —",
        dietary: "non-veg",
        image: teeraImages.menu.mainCourse,
        isSample: true,
      },
      {
        id: "sample-mc-1",
        categoryId: "main-course",
        name: "Sample: Lakeside Harvest Bowl",
        description:
          "Warm grain and roasted seasonal vegetables with toasted seeds and house dressing. (Sample item)",
        price: "₹ —",
        dietary: "veg",
        image: teeraImages.menu.mainCourse,
        isSample: true,
      },
      {
        id: "sample-mc-2",
        categoryId: "main-course",
        name: "Sample: Slow-Roasted Herb Platter",
        description:
          "Chef's signature evening main served with warm artisan bread and greens. (Sample item)",
        price: "₹ —",
        dietary: "non-veg",
        image: teeraImages.menu.starters,
        isSample: true,
      },
      {
        id: "sample-in-1",
        categoryId: "indian-cuisine",
        name: "Sample: Classic Paneer & Spice Curry",
        description:
          "Simmered in a rich tomato-cashew gravy, served with flaky artisanal naan. (Sample item)",
        price: "₹ —",
        dietary: "veg",
        image: teeraImages.menu.indianCuisine,
        isSample: true,
      },
      {
        id: "sample-in-2",
        categoryId: "indian-cuisine",
        name: "Sample: Coastal Pepper Roast",
        description:
          "Slow-cooked regional preparation with roasted spices and curry leaves. (Sample item)",
        price: "₹ —",
        dietary: "non-veg",
        image: teeraImages.menu.indianCurry,
        isSample: true,
      },
      {
        id: "sample-co-1",
        categoryId: "continental",
        name: "Sample: Hand-Rolled Herb Pasta",
        description:
          "Al dente pasta tossed in garlic confit, olive oil, cherry tomatoes and basil. (Sample item)",
        price: "₹ —",
        dietary: "veg",
        image: teeraImages.menu.continental,
        isSample: true,
      },
      {
        id: "sample-co-2",
        categoryId: "continental",
        name: "Sample: Pan-Seared Herb Chicken",
        description:
          "Served over creamy mash with charred seasonal greens and jus. (Sample item)",
        price: "₹ —",
        dietary: "non-veg",
        image: teeraImages.menu.mainCourse,
        isSample: true,
      },
      {
        id: "sample-de-1",
        categoryId: "desserts",
        name: "Sample: Warm Jaggery & Cardamom Tart",
        description:
          "Delicate baked tart with roasted nuts and vanilla bean cream. (Sample item)",
        price: "₹ —",
        dietary: "veg",
        image: teeraImages.menu.desserts,
        isSample: true,
      },
      {
        id: "sample-bv-1",
        categoryId: "beverages",
        name: "Sample: Sunset Botanical Cooler",
        description:
          "Chilled citrus, rosemary and sparkling botanicals crafted for golden hour. (Sample item)",
        price: "₹ —",
        dietary: "veg",
        image: teeraImages.menu.beverages,
        isSample: true,
      },
      {
        id: "sample-bv-2",
        categoryId: "beverages",
        name: "Sample: Estate Pour-Over Coffee",
        description:
          "Single-origin South Indian coffee brewed to order, served hot or iced. (Sample item)",
        price: "₹ —",
        dietary: "veg",
        image: teeraImages.menu.beverages,
        isSample: true,
      },
    ] as MenuItem[],
  },

  gallery: {
    eyebrow: "PHOTO GALLERY",
    heading: "Evenings Written in Gold & Water.",
    subheading:
      "Illustrative hospitality & lakeside photography. Replace with authentic Teera photos in src/config/teera-images.ts.",
    images: teeraImages.gallery,
  },

  reservation: {
    eyebrow: "RESERVATIONS",
    heading: "Your Table Is Waiting.",
    subheading:
      "Planning an evening at Teera? Let us help you make it special.",
    endpoint: process.env.NEXT_PUBLIC_RESERVATION_ENDPOINT ?? "",
    isDemoMode: !process.env.NEXT_PUBLIC_RESERVATION_ENDPOINT,
    maxGuests: 16,
    timeSlots: [
      "4:30 PM — Golden Hour",
      "5:30 PM — Sunset",
      "6:30 PM — Dusk",
      "7:30 PM — Evening",
      "8:30 PM — Late Evening",
      "9:30 PM — Night",
    ],
  },

  location: {
    eyebrow: "LOCATION & HOURS",
    heading: "Find Your Way to Teera.",
    subheading:
      "A beautiful escape by the lake. We'd love to welcome you.",
    city: "Bengaluru, Karnataka",
    address: {
      isConfigured: false,
      lines: [
        "Teera Resto Cafe — Rooftop Lakeview",
        "Exact street address & landmark to be configured in src/config/teera.ts",
      ],
      landmark: "Nearby landmark to be added",
    },
    contact: {
      isConfigured: false,
      phoneDisplay: "+91 (Phone number to be added)",
      phoneHref: null as string | null,
      whatsappUrl: null as string | null,
      emailDisplay: "reservations@teera.example (placeholder)",
    },
    hours: {
      isConfigured: false,
      schedule: [
        { days: "Monday – Sunday", time: "Opening hours to be confirmed" },
      ],
    },
    social: {
      instagramHandle: "@teerarestocafe (placeholder)",
      instagramUrl: null as string | null,
      isConfigured: false,
    },
    maps: {
      isConfigured: false,
      // Keyless Google Maps embed defaulting to Bengaluru; replace `q=` with Teera's exact coordinates or place name in src/config/teera.ts
      embedUrl:
        "https://maps.google.com/maps?q=Bengaluru,+Karnataka&t=&z=12&ie=UTF8&iwloc=&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=Bengaluru,+Karnataka",
    },
  },
} as const;
