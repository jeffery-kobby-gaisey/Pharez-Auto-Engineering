import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Check, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ServicesExplorer from "@/components/ServicesExplorer";
import EmergencyBanner from "@/components/EmergencyBanner";
import FaqAccordion from "@/components/FaqAccordion";
import { SITE, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Auto Repair Services",
  description:
    "Engine diagnostics & repairs, brakes, suspension, electrical, A/C, transmission, oil changes, fleet maintenance and more — professional auto services in Accra.",
  alternates: { canonical: "/services" },
};

const PROCESS = [
  {
    step: "01",
    title: "Book or Drop By",
    text: "Call, WhatsApp or use our form. Walk-ins welcome too.",
  },
  {
    step: "02",
    title: "Diagnose",
    text: "We inspect and run diagnostics to find the real issue.",
  },
  {
    step: "03",
    title: "Transparent Quote",
    text: "You get a clear price before any work begins — no surprises.",
  },
  {
    step: "04",
    title: "Quality Repair",
    text: "Our engineers fix it right and you drive away with confidence.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        title="Professional Auto Services"
        subtitle="Thirteen specialist services covering everything your vehicle needs — all delivered with expert care and affordable, transparent pricing."
      />

      {/* SERVICES GRID */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="What We Offer"
            title={
              <>
                Everything your vehicle needs,{" "}
                <span className="text-gradient">done right</span>
              </>
            }
            subtitle="Tap any service to see the details, benefits and book it instantly."
          />
          <div className="mt-14">
            <ServicesExplorer />
          </div>
        </div>
      </section>

      {/* EMERGENCY */}
      <div className="pb-4">
        <EmergencyBanner />
      </div>

      {/* PROCESS */}
      <section className="section bg-ink-800/50">
        <div className="container-px">
          <SectionHeading
            eyebrow="How It Works"
            title={
              <>
                Simple, transparent{" "}
                <span className="text-gradient">process</span>
              </>
            }
            subtitle="Getting your vehicle serviced at Pharez is quick and stress-free."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i}>
                <div className="relative card-hover h-full">
                  <span className="font-display text-5xl font-extrabold text-flame-500/20">
                    {p.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver-dark">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="section">
        <div className="container-px">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-navy/10 bg-ink-800 p-8 sm:p-12">
              <Sparkles className="absolute -right-6 -top-6 h-32 w-32 text-flame-500/10" />
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <h2 className="heading-lg text-navy">
                    Not sure what your car needs?
                  </h2>
                  <p className="mt-3 max-w-md text-silver-dark">
                    Bring it in for a diagnostic check, or chat with us — we'll
                    tell you honestly what's wrong and what it'll cost.
                  </p>
                  <ul className="mt-5 space-y-2">
                    {[
                      "Free, friendly advice",
                      "Honest, transparent quotes",
                      "Quality parts & workmanship",
                    ].map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-silver-light"
                      >
                        <Check className="h-4 w-4 text-flame-500" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                  <a href={telLink} className="btn-primary">
                    <Phone className="h-4 w-4" /> {SITE.phone}
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    WhatsApp Us
                  </a>
                </div>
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
                Common <span className="text-gradient">questions</span>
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
