/**
 * Imagery registry.
 * `authentic: true`  → supplied by / for The Kishan Group.
 * `authentic: false` → DEMONSTRATION ASSET (Unsplash). Replace with licensed company photography before launch.
 * Every slot falls back to a branded navy plate if the image fails to load.
 */
export type Media = { src: string; alt: string; authentic: boolean };

const u = (id: string, w = 2000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const media = {
  heroTower: { src: "/images/architecture-tower.webp", alt: "High-rise hotel tower with glass balconies at dusk", authentic: true },
  heroExterior: { src: "/images/best-western-exterior.webp", alt: "Hotel exterior with palm trees and warm evening lighting", authentic: true },
  resortPool: { src: u("1566073771259-6a8506099945"), alt: "Hotel pool terrace at twilight", authentic: false },
  hotelExterior: { src: u("1542314831-068cd1dbfeeb"), alt: "Luxury hotel exterior and pool", authentic: false },
  lobby: { src: u("1578683010236-d716f9a3f461"), alt: "Refined hotel lobby interior", authentic: false },
  guestRoom: { src: u("1590490360182-c33d57733427"), alt: "Contemporary hotel guest room", authentic: false },
  suite: { src: u("1611892440504-42a792e24d32"), alt: "Hotel suite with soft natural light", authentic: false },
  officeTowers: { src: u("1486406146926-c627a92ad1ab"), alt: "Glass office towers viewed from below", authentic: false },
  officeInterior: { src: u("1497366216548-37526070297c"), alt: "Bright executive office interior", authentic: false },
  architecture: { src: u("1600607687939-ce8a6c25118c"), alt: "Modern architectural interior", authentic: false },
} satisfies Record<string, Media>;
