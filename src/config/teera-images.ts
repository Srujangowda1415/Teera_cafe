/**
 * Central Image Configuration for TEERA RESTO CAFE.
 *
 * NOTE: The external Unsplash URLs below are high-resolution illustrative
 * stock references representing rooftop lakeview dining, golden-hour water,
 * ambience, and cuisine. Replace these paths with verified Teera venue
 * photographs (e.g. in /public/images/...) before final brand launch.
 */

export interface TeeraImageAsset {
  src: string;
  alt: string;
  isStockReference: boolean;
}

export const teeraImages = {
  hero: {
    desktop: {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1920&h=1080&q=85",
      alt: "Open-air lakeside rooftop dining terrace overlooking calm water at golden hour (illustrative reference)",
      isStockReference: true,
    },
    mobile: {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&h=1600&q=85",
      alt: "Open-air lakeside rooftop dining terrace overlooking calm water at golden hour (illustrative reference)",
      isStockReference: true,
    },
  },

  story: {
    primary: {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&h=1125&q=85",
      alt: "Serene lake waters and distant trees bathed in warm evening light (illustrative reference)",
      isStockReference: true,
    },
    secondary: {
      src: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=700&h=875&q=85",
      alt: "Warm candlelit outdoor table setting prepared for evening dining (illustrative reference)",
      isStockReference: true,
    },
  },

  experience: {
    rooftopLakeview: {
      src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&h=1000&q=80",
      alt: "Expansive water horizon and open sky at golden hour (illustrative reference)",
      isStockReference: true,
    },
    goldenHourDining: {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&h=1000&q=80",
      alt: "Thoughtfully plated evening dish in warm ambient light (illustrative reference)",
      isStockReference: true,
    },
    relaxedAmbience: {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&h=1000&q=80",
      alt: "Warm restaurant interior and soft evening lighting (illustrative reference)",
      isStockReference: true,
    },
    memorableGatherings: {
      src: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=800&h=1000&q=80",
      alt: "Friends and family sharing dinner and conversation at dusk (illustrative reference)",
      isStockReference: true,
    },
  },

  menu: {
    starters:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&h=400&q=80",
    mainCourse:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&h=400&q=80",
    indianCuisine:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&h=400&q=80",
    indianCurry:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&h=400&q=80",
    continental:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=400&h=400&q=80",
    desserts:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&h=400&q=80",
    beverages:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&h=400&q=80",
  },

  gallery: [
    {
      id: "gal-1",
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&h=1200&q=85",
      alt: "Outdoor lakeside dining terrace at dusk (illustrative reference)",
      caption: "Lakeside Terrace at Golden Hour",
      tag: "Rooftop View",
      span: "tall" as const,
      isStockReference: true,
    },
    {
      id: "gal-2",
      src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&h=900&q=85",
      alt: "Handcrafted botanical sunset beverage (illustrative reference)",
      caption: "Sunset Botanical Pours",
      tag: "Beverages",
      span: "square" as const,
      isStockReference: true,
    },
    {
      id: "gal-3",
      src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&h=900&q=85",
      alt: "Warm ambient evening lighting in the dining space (illustrative reference)",
      caption: "Warm Evening Ambience",
      tag: "Atmosphere",
      span: "square" as const,
      isStockReference: true,
    },
    {
      id: "gal-4",
      src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1400&h=875&q=85",
      alt: "Artisanal Indian dining spread for sharing (illustrative reference)",
      caption: "Shared Plates & Indian Classics",
      tag: "Cuisine",
      span: "wide" as const,
      isStockReference: true,
    },
    {
      id: "gal-5",
      src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&h=900&q=85",
      alt: "Intimate candlelit table setting (illustrative reference)",
      caption: "Unrushed Conversations",
      tag: "Dining",
      span: "square" as const,
      isStockReference: true,
    },
    {
      id: "gal-6",
      src: "https://images.unsplash.com/photo-1547991476-3ac613673c46?auto=format&fit=crop&w=900&h=1200&q=85",
      alt: "Golden hour reflections over tranquil lake water (illustrative reference)",
      caption: "Nadi Teera — Where the City Slows Down",
      tag: "Golden Hour",
      span: "tall" as const,
      isStockReference: true,
    },
  ],
} as const;
