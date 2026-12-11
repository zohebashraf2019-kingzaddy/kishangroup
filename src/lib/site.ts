/**
 * Central site configuration.
 * Every fact here was taken from the current official website (thekishangroup.com)
 * on Dec 11, 2026. Update here and the whole site follows.
 */
export const site = {
  name: "The Kishan Group",
  shortName: "Kishan Group",
  tagline: "A Lodging Company",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thekishangroup.com",
  description:
    "The Kishan Group is a family-owned hotel management and development company headquartered in Reno, Nevada, operating premium select-service and lifestyle hotels from Alaska to Texas.",
  address: {
    street: "5851 S. Virginia St.",
    city: "Reno",
    state: "NV",
    zip: "89502",
    country: "United States",
  },
  phone: "775.829.4611",
  phoneHref: "tel:+17758294611",
  // Business hours are not published on the official site. Leave null until confirmed.
  hours: null as string | null,
  social: [] as { label: string; href: string }[], // add verified profiles only
  /** Development credit — set NEXT_PUBLIC_SHOW_DEV_CREDIT=false to hide in the final build. */
  devCredit: {
    show: process.env.NEXT_PUBLIC_SHOW_DEV_CREDIT !== "false",
    label: "Designed & Developed by Nexora Digital LLC",
    href: "https://www.nexoradigital.live/",
  },
};

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
export const mapsQuery = encodeURIComponent(`The Kishan Group ${fullAddress}`);

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Portfolio", href: "/portfolio" },
  { label: "Hospitality", href: "/hospitality" },
  { label: "Real Estate", href: "/real-estate" },
  { label: "Investment & Development", href: "/development" },
  { label: "Leadership", href: "/leadership" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/**
 * Brand relationships stated on the official About page
 * ("premium brands licensed by Marriott, Hilton, Radisson and Best Western")
 * plus Wyndham, which flags a current portfolio hotel.
 * Shown as typographic wordmarks — swap for official logo files once brand-usage approval is in hand.
 * `portfolioBrand` matches the `brand` field in properties.ts; tiles with matching properties
 * link to the portfolio filtered to that brand (keeps visitors on-site instead of sending them to brand sites).
 */
export const brands = [
  { name: "Marriott", sub: "Bonvoy", portfolioBrand: "Marriott" },
  { name: "Hilton", sub: "Hotels & Resorts" },
  { name: "Best Western", sub: "Hotels & Resorts", portfolioBrand: "Best Western" },
  { name: "Radisson", sub: "Hotel Group" },
  { name: "Wyndham", sub: "Hotels & Resorts", portfolioBrand: "Wyndham" },
] as { name: string; sub: string; portfolioBrand?: string }[];
