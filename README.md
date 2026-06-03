# Pharez Auto & Engineering — Website

A modern, premium, mobile-first website for **Pharez Auto & Engineering**, a professional auto repair and engineering workshop in **Ofankor Spot-M, Accra, Ghana**.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **lucide-react** (icons)

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

## Project Structure

```
app/
  layout.tsx          # Root layout, SEO metadata, fonts, schema
  page.tsx            # Home
  about/page.tsx      # About Us
  services/page.tsx   # Services
  reviews/page.tsx    # Reviews & Testimonials
  gallery/page.tsx    # Gallery (with lightbox)
  contact/page.tsx    # Contact & Booking
  sitemap.ts          # Auto-generated sitemap
  robots.ts           # robots.txt
  not-found.tsx       # Custom 404
components/            # Reusable UI (Navbar, Footer, Hero, forms, etc.)
lib/
  site.ts             # Business info & helpers (phone, WhatsApp, address)
  data.ts             # Services, testimonials, values, FAQs
  gallery.ts          # Gallery images
```

## Customising Business Details

All business information lives in **`lib/site.ts`** — phone number, WhatsApp,
address, hours, social links and Google Maps embed. Update once and it
propagates across the whole site.

Services, testimonials, core values and FAQs live in **`lib/data.ts`**.
Gallery images live in **`lib/gallery.ts`** (swap the Unsplash URLs for your
own workshop photos placed in `/public`).

## Features

- Sticky animated navigation + mobile menu
- Hero with CTAs (Book Service / Call Now)
- Why Choose Us, Services, Testimonials, Booking, Map, FAQ sections
- Service request **modal** with instant WhatsApp booking
- Gallery with category filters + **lightbox**
- Floating **WhatsApp** button + **back-to-top**
- Emergency roadside assistance banner
- Newsletter signup
- Contact/booking forms that open a pre-filled WhatsApp message
- **SEO**: meta titles/descriptions, Open Graph, Twitter cards,
  JSON-LD structured data (AutoRepair + FAQPage), sitemap & robots
- Fully responsive, dark premium theme, accessible markup

## Notes

- Forms submit by opening a pre-filled WhatsApp chat (no backend required).
  To collect submissions server-side, wire `components/BookingForm.tsx` to an
  API route or service like Formspree.
- Replace placeholder Unsplash imagery with real workshop photos for launch.
- Update `SITE.url` in `lib/site.ts` to your production domain before deploy.
