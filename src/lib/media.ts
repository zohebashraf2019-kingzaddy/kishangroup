/**
 * Imagery registry.
 * `authentic: true`  → supplied by / for The Kishan Group.
 * `authentic: false` → DEMONSTRATION ASSET (Unsplash). Replace with licensed company photography before launch.
 * Every slot falls back to a branded navy plate if the image fails to load.
 */
export type Media = { src: string; alt: string; authentic: boolean };

const u = (id: string, w = 2000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const media = {
  // Portfolio photography (official property / brand imagery of Kishan Group hotels)
  baranof: { src: "/images/properties/baranof.webp", alt: "Baranof Hotel, BW Signature Collection, in downtown Juneau at dusk", authentic: true },
  fourPointsAnchorage: { src: "/images/properties/four-points-anchorage.webp", alt: "Four Points by Sheraton Anchorage Downtown entrance at twilight", authentic: true },
  fourPointsJuneau: { src: "/images/properties/four-points-juneau.webp", alt: "Four Points by Sheraton Juneau with mountains behind at dusk", authentic: true },
  aidenCourtyard: { src: "/images/properties/aiden-courtyard.webp", alt: "Aiden by Best Western South Reno courtyard and fire pit at sunset", authentic: true },
  aidenPool: { src: "/images/properties/aiden-pool.webp", alt: "Aiden by Best Western South Reno pool deck", authentic: true },
  travelodgeJuneau: { src: "/images/properties/travelodge-juneau.webp", alt: "Travelodge by Wyndham Juneau beneath forested mountains", authentic: true },
  westonInn: { src: "/images/properties/weston-inn.webp", alt: "Best Western Weston Inn in West Yellowstone at sunset", authentic: true },
  bayfront: { src: "/images/properties/hotel-bayfront.webp", alt: "Hotel Bayfront tower on North Water Street, Corpus Christi", authentic: true },
  fpJuneauLobby: { src: "/images/properties/four-points-juneau-lobby.webp", alt: "Lobby with stone fireplace at Four Points by Sheraton Juneau", authentic: true },
  fpJuneauKing: { src: "/images/properties/four-points-juneau-king-room.webp", alt: "King guest room with mountain and water views at Four Points by Sheraton Juneau", authentic: true },
  fpJuneauFrontDesk: { src: "/images/properties/four-points-juneau-front-desk.webp", alt: "Front desk and pantry at Four Points by Sheraton Juneau", authentic: true },
  fpJuneauLounge: { src: "/images/properties/four-points-juneau-lounge.webp", alt: "Lobby lounge at Four Points by Sheraton Juneau", authentic: true },
  lakeside: { src: "/images/properties/lakeside-executive-suites.webp", alt: "Lakeside Executive Suites office building in Reno", authentic: true },
  resortPool: { src: u("1566073771259-6a8506099945"), alt: "Hotel pool terrace at twilight", authentic: false },
  hotelExterior: { src: u("1542314831-068cd1dbfeeb"), alt: "Luxury hotel exterior and pool", authentic: false },
  guestRoom: { src: u("1590490360182-c33d57733427"), alt: "Contemporary hotel guest room", authentic: false },
  suite: { src: u("1611892440504-42a792e24d32"), alt: "Hotel suite with soft natural light", authentic: false },
  officeTowers: { src: u("1486406146926-c627a92ad1ab"), alt: "Glass office towers viewed from below", authentic: false },
  officeInterior: { src: u("1497366216548-37526070297c"), alt: "Bright executive office interior", authentic: false },
  architecture: { src: u("1600607687939-ce8a6c25118c"), alt: "Modern architectural interior", authentic: false },
} satisfies Record<string, Media>;
