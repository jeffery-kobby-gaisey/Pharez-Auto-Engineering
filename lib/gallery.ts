export interface GalleryImage {
  src: string;
  alt: string;
  category: "Exterior" | "Service Bays" | "Showroom";
}

// Real photos of the Pharez Auto & Engineering workshop in Ofankor, Accra.
export const GALLERY: GalleryImage[] = [
  {
    src: "/gallery/pharez-frontage.jpg",
    alt: "Front view of the Pharez Auto & Engineering two-storey workshop in Ofankor, Accra",
    category: "Exterior",
  },
  {
    src: "/gallery/pharez-bays.jpg",
    alt: "Wide view of the Pharez Auto covered service bays and main workshop building",
    category: "Service Bays",
  },
  {
    src: "/gallery/pharez-showroom.jpg",
    alt: "Customer vehicles parked under the illuminated Pharez Auto showroom canopy",
    category: "Showroom",
  },
  {
    src: "/gallery/pharez-canopy.jpg",
    alt: "Vehicles under the yellow service canopy at the Pharez Auto workshop",
    category: "Service Bays",
  },
  {
    src: "/gallery/pharez-entrance.jpg",
    alt: "Secure gated entrance and perimeter wall of the Pharez Auto workshop",
    category: "Exterior",
  },
];
