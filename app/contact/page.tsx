import type { Metadata } from "next";
import { Phone, MapPin, Clock, Mail, Navigation, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import BookingForm from "@/components/BookingForm";
import MapEmbed from "@/components/MapEmbed";
import FaqAccordion from "@/components/FaqAccordion";
import { SITE, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Contact Pharez Auto & Engineering in Ofankor, Accra. Call +233 24 635 9543, WhatsApp us, get directions, or book your service online.",
  alternates: { canonical: "/contact" },
};

const CONTACT_CARDS = [
  {
    icon: Phone,
    label: "Call Us",
    value: SITE.phone,
    href: telLink,
  },
  {
    icon: MapPin,
    label: "Location",
    value: SITE.address,
    href: SITE.mapsDirections,
  },
  {
    icon: Clock,
    label: "Opening Hours",
    value: SITE.hours,
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        title="Get In Touch"
        subtitle="Call, WhatsApp, visit or book online — whatever's easiest for you. We're open every day until 8 PM."
      />

      {/* QUICK ACTION BUTTONS */}
      <section className="pt-12">
        <div className="container-px">
          <div className="grid gap-4 sm:grid-cols-3">
            <a href={telLink} className="btn-primary py-4 text-base">
              <Phone className="h-5 w-5" /> Call Now
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn py-4 text-base bg-[#25D366] text-white hover:scale-[1.02] active:scale-95"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp Us
            </a>
            <a
              href={SITE.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary py-4 text-base"
            >
              <Navigation className="h-5 w-5" /> Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT INFO + FORM */}
      <section className="section">
        <div className="container-px grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Contact Details"
              title={
                <>
                  We'd love to{" "}
                  <span className="text-gradient">hear from you</span>
                </>
              }
              subtitle="Reach us through any of the channels below — our friendly team is always happy to help."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CONTACT_CARDS.map((c) => {
                const Icon = c.icon;
                const inner = (
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-navy/10 bg-charcoal/40 p-5 transition hover:border-flame-500/40">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-flame-500/10 text-flame-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-silver-dark">
                        {c.label}
                      </div>
                      <div className="mt-0.5 font-medium text-navy">
                        {c.value}
                      </div>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={c.label}>{inner}</div>
                );
              })}
            </div>

            <div className="mt-6 overflow-hidden">
              <MapEmbed className="h-[300px]" />
            </div>
          </div>

          <Reveal delay={1}>
            <div className="card lg:sticky lg:top-24">
              <h3 className="font-display text-2xl font-bold text-navy">
                Book a Service
              </h3>
              <p className="mt-1 text-sm text-silver-dark">
                Fill in your details below and we'll confirm your appointment via
                WhatsApp right away.
              </p>
              <div className="mt-6">
                <BookingForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-ink-800/50">
        <div className="container-px">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Before you{" "}
                <span className="text-gradient">visit</span>
              </>
            }
          />
          <div className="mt-12">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
