/**
 * Property portfolio — sourced from the official Property Directory
 * (thekishangroup.com/property-directory), Dec 11, 2026.
 *
 * `published: false` keeps a record in the codebase without showing it on the site.
 * Only publish entries the company has confirmed as current holdings.
 */
export type PropertyCategory = "Hospitality" | "Commercial Real Estate";
export type PropertyStatus = "Operating" | "Coming Soon";

export type Property = {
  slug: string;
  name: string;
  category: PropertyCategory;
  status: PropertyStatus;
  brand?: string; // parent brand family
  flag?: string; // specific brand / collection
  street: string;
  city: string;
  state: string; // 2-letter
  stateName: string;
  zip: string;
  lat: number;
  lng: number;
  summary: string;
  destination?: string;
  officialUrl?: string; // official brand page — reservations route here
  image?: string; // authentic property photo (local path). Omit until supplied.
  gallery?: { src: string; alt: string }[]; // extra property photos for the detail page
  published: boolean;
  note?: string; // internal verification note, never rendered
};

export const properties: Property[] = [
  {
    slug: "aiden-by-best-western-south-reno",
    name: "Aiden by Best Western South Reno",
    category: "Hospitality",
    status: "Operating",
    brand: "Best Western",
    flag: "Aiden by Best Western",
    street: "5851 S Virginia St",
    city: "Reno",
    state: "NV",
    stateName: "Nevada",
    zip: "89502",
    lat: 39.4688,
    lng: -119.7853,
    summary:
      "A lifestyle hotel under Best Western’s Aiden collection on South Virginia Street, at the address that also serves as The Kishan Group’s corporate home.",
    destination:
      "South Reno, with direct access to Interstate 580 and a short drive to Lake Tahoe and the Sierra Nevada.",
    officialUrl: "https://www.bestwestern.com/en-us/book/hotel/reno/aiden-by-best-western-south-reno/29093",
    image: "/images/properties/aiden-courtyard.webp",
    gallery: [{ src: "/images/properties/aiden-pool.webp", alt: "Aiden by Best Western South Reno pool and courtyard" }],
    published: true,
  },
  {
    slug: "four-points-by-sheraton-anchorage-downtown",
    name: "Four Points by Sheraton Anchorage Downtown",
    category: "Hospitality",
    status: "Operating",
    brand: "Marriott",
    flag: "Four Points by Sheraton",
    street: "325 W 8th Ave",
    city: "Anchorage",
    state: "AK",
    stateName: "Alaska",
    zip: "99501",
    lat: 61.2161,
    lng: -149.8926,
    summary:
      "A Four Points by Sheraton hotel in downtown Anchorage, part of the Marriott Bonvoy portfolio.",
    destination: "Downtown Anchorage, Alaska’s largest city and gateway to Southcentral Alaska.",
    officialUrl: "https://www.marriott.com/en-us/hotels/ancfp-four-points-anchorage-downtown/overview/",
    image: "/images/properties/four-points-anchorage.webp",
    published: true,
  },
  {
    slug: "best-western-weston-inn",
    name: "Best Western Weston Inn",
    category: "Hospitality",
    status: "Operating",
    brand: "Best Western",
    flag: "Best Western",
    street: "103 Gibbon Ave",
    city: "West Yellowstone",
    state: "MT",
    stateName: "Montana",
    zip: "59758",
    lat: 44.6607,
    lng: -111.1009,
    summary: "A Best Western hotel in the town of West Yellowstone, Montana.",
    destination: "West Yellowstone, the town at the West Entrance of Yellowstone National Park.",
    officialUrl: "https://www.bestwestern.com/en-us/book/hotel/west-yellowstone/best-western-weston-inn/27042",
    image: "/images/properties/weston-inn.webp",
    published: true,
  },
  {
    slug: "travelodge-by-wyndham-juneau",
    name: "Travelodge by Wyndham Juneau",
    category: "Hospitality",
    status: "Operating",
    brand: "Wyndham",
    flag: "Travelodge by Wyndham",
    street: "9200 Glacier Highway",
    city: "Juneau",
    state: "AK",
    stateName: "Alaska",
    zip: "99801",
    lat: 58.3597,
    lng: -134.5853,
    summary: "A Travelodge by Wyndham hotel on Glacier Highway in Juneau, Alaska.",
    destination: "Juneau’s Mendenhall Valley area, near Juneau International Airport.",
    officialUrl: "https://www.wyndhamhotels.com/travelodge/juneau-alaska/travelodge-hotel-juneau",
    image: "/images/properties/travelodge-juneau.webp",
    published: true,
  },
  {
    slug: "baranof-hotel-bw-signature-collection",
    name: "Baranof Hotel, BW Signature Collection",
    category: "Hospitality",
    status: "Operating",
    brand: "Best Western",
    flag: "BW Signature Collection",
    street: "127 N Franklin St",
    city: "Juneau",
    state: "AK",
    stateName: "Alaska",
    zip: "99801",
    lat: 58.3015,
    lng: -134.4078,
    summary: "The Baranof Hotel in downtown Juneau, part of Best Western’s BW Signature Collection.",
    destination: "Downtown Juneau, Alaska’s capital city.",
    officialUrl: "https://www.bestwestern.com/en-us/book/rooms/02019",
    image: "/images/properties/baranof.webp",
    published: true,
  },
  {
    slug: "four-points-by-sheraton-juneau",
    name: "Four Points by Sheraton Juneau",
    category: "Hospitality",
    status: "Operating",
    brand: "Marriott",
    flag: "Four Points by Sheraton",
    street: "51 Egan Dr",
    city: "Juneau",
    state: "AK",
    stateName: "Alaska",
    zip: "99801",
    lat: 58.2992,
    lng: -134.4047,
    summary: "A Four Points by Sheraton hotel on Egan Drive in Juneau, part of the Marriott Bonvoy portfolio.",
    destination: "Juneau’s downtown waterfront, Alaska’s capital city.",
    officialUrl: "https://www.marriott.com/en-us/hotels/jnufp-four-points-juneau/overview/",
    image: "/images/properties/four-points-juneau.webp",
    published: true,
    note: "Directory lists it as 'Four Points at Sheraton Juneau' — corrected to the brand's name.",
  },
  {
    slug: "best-western-helena",
    name: "Best Western Helena/Capitol Hotel",
    category: "Hospitality",
    status: "Operating",
    brand: "Best Western",
    flag: "Best Western",
    street: "1714 Eleventh Avenue",
    city: "Helena",
    state: "MT",
    stateName: "Montana",
    zip: "59601",
    lat: 46.5884,
    lng: -112.0124,
    summary: "A Best Western hotel on Eleventh Avenue in Helena, Montana, near the State Capitol and historic Last Chance Gulch.",
    destination: "Helena, Montana’s capital city.",
    officialUrl: "https://www.bestwestern.com/en-us/book/hotel/helena/best-western-helena-capitol-hotel/27086",
    image: "/images/properties/helena.webp",
    published: true,
    note: "Name matches the official Best Western listing (Dec 2026). Kishan directory says 'Best Western Helena'.",
  },
  {
    slug: "hotel-bayfront-corpus-christi",
    name: "Hotel Bayfront",
    category: "Hospitality",
    status: "Coming Soon",
    street: "601 N Water St",
    city: "Corpus Christi",
    state: "TX",
    stateName: "Texas",
    zip: "78401",
    lat: 27.8006,
    lng: -97.3949,
    summary:
      "A hotel project on North Water Street in Corpus Christi, listed by the company as coming soon.",
    destination: "Downtown Corpus Christi near the city’s bayfront.",
    image: "/images/properties/hotel-bayfront.webp",
    published: true,
    note: "Official directory still reads 'COMING SOON 2025' — confirm current opening timeline.",
  },
  {
    slug: "lakeside-executive-suites",
    name: "Lakeside Executive Suites",
    category: "Commercial Real Estate",
    status: "Operating",
    street: "3500 Lakeside Ct",
    city: "Reno",
    state: "NV",
    stateName: "Nevada",
    zip: "89509",
    lat: 39.4939,
    lng: -119.8117,
    summary: "Executive office suites on Lakeside Court in southwest Reno.",
    destination: "Southwest Reno, near Virginia Lake.",
    image: "/images/properties/lakeside-executive-suites.webp",
    published: true,
    note: "Leasing contact/availability not published — inquiries route to the corporate form.",
  },
  {
    slug: "hotel-arya-miami",
    name: "Hotel Arya",
    category: "Hospitality",
    status: "Operating",
    street: "",
    city: "Miami",
    state: "FL",
    stateName: "Florida",
    zip: "",
    lat: 25.728,
    lng: -80.239,
    summary: "",
    published: false,
    note: "From the historical list in the brief; not on the current property directory. Do not publish until confirmed.",
  },
];

export const publishedProperties = properties.filter((p) => p.published);
export const getProperty = (slug: string) => publishedProperties.find((p) => p.slug === slug);

export const portfolioStats = (() => {
  const list = publishedProperties;
  return {
    properties: list.length,
    hotels: list.filter((p) => p.category === "Hospitality").length,
    states: new Set(list.map((p) => p.state)).size,
    brandFamilies: new Set(list.map((p) => p.brand).filter(Boolean)).size,
  };
})();
