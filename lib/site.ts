export const SITE = {
  name: "Pharez Auto & Engineering",
  shortName: "Pharez Auto",
  tagline: "Reliable Auto Repairs. Professional Service. Affordable Pricing.",
  description:
    "Pharez Auto & Engineering is a professional auto repair and engineering workshop in Ofankor Spot-M, Accra, Ghana. Expert diagnostics, engine repairs, brakes, suspension, electrical and more.",
  url: "https://pharezauto.com",
  phone: "+233 24 635 9543",
  phoneRaw: "+233246359543",
  whatsappRaw: "233246359543",
  email: "info@pharezauto.com",
  address: "Ofankor Spot-M, Accra, Ghana",
  city: "Accra",
  country: "Ghana",
  hours: "Open Daily – Closes 8 PM",
  rating: 5.0,
  reviewCount: 8,
  // Approx coordinates for Ofankor, Accra
  geo: { lat: 5.7167, lng: -0.2667 },
  mapsEmbed:
    "https://www.google.com/maps?q=Ofankor,Accra,Ghana&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Ofankor+Spot-M+Accra+Ghana",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Reviews", href: "/reviews" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(
    message ??
      "Hello Pharez Auto & Engineering, I'd like to book a service for my vehicle.",
  );
  return `https://wa.me/${SITE.whatsappRaw}?text=${text}`;
}

export const telLink = `tel:${SITE.phoneRaw}`;
