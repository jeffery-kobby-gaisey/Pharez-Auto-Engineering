import Link from "next/link";
import { ArrowRight, MapPin, Phone, Clock, Mail } from "lucide-react";
import Hero from "@/components/Hero";
import Slideshow from "@/components/Slideshow";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import TestimonialCard from "@/components/TestimonialCard";
import BookingForm from "@/components/BookingForm";
import MapEmbed from "@/components/MapEmbed";
import EmergencyBanner from "@/components/EmergencyBanner";
import FaqAccordion from "@/components/FaqAccordion";
import Newsletter from "@/components/Newsletter";
import StarRating from "@/components/StarRating";
import { WHY_CHOOSE, SERVICES, TESTIMONIALS } from "@/lib/data";
import { SITE, telLink, whatsappLink } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* WORKSHOP SLIDESHOW */}
      <section className="section pb-0">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Workshop"
            title={
              <>
                Take a look around{" "}
                <span className="text-gradient">Pharez Auto</span>
              </>
            }
            subtitle="A modern, fully-equipped facility in Ofankor, Accra — purpose-built to give your vehicle the care it deserves."
          />
          <Reveal>
            <div className="mt-12">
              <Slideshow />
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="Why Choose Us"
            title={
              <>
                The workshop Accra drivers{" "}
                <span className="text-gradient">trust</span>
              </>
            }
            subtitle="We combine genuine expertise with honest pricing and a warm, professional welcome — so every visit leaves you confident on the road."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i}>
                  <div className="card-hover h-full">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-flame-500/10 text-flame-500">
                      <Icon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-silver-dark">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section bg-ink-800/50">
        <div className="container-px">
          <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
            <SectionHeading
              align="left"
              eyebrow="Our Services"
              title={
                <>
                  Complete auto care,{" "}
                  <span className="text-gradient">under one roof</span>
                </>
              }
              subtitle="From quick oil changes to full engine rebuilds, our skilled team handles it all with precision and care."
            />
            <Reveal>
              <Link href="/services" className="btn-secondary whitespace-nowrap">
                View all services <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((service, i) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.slug} delay={i % 3}>
                  <Link
                    href="/services"
                    className="card-hover group block h-full"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-flame-500/10 text-flame-500 transition-colors group-hover:bg-flame-500 group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-silver-dark">
                      {service.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-flame-400">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* EMERGENCY BANNER */}
      <div className="py-4">
        <EmergencyBanner />
      </div>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="Customer Testimonials"
            title={
              <>
                Loved by drivers across{" "}
                <span className="text-gradient">Accra</span>
              </>
            }
            subtitle="Don't just take our word for it — here's what our customers say about their experience at Pharez Auto."
          />
          <Reveal>
            <div className="mx-auto mt-8 flex w-fit items-center gap-4 rounded-2xl border border-navy/10 bg-charcoal/60 px-6 py-4">
              <span className="font-display text-4xl font-extrabold text-navy">
                {SITE.rating.toFixed(1)}
              </span>
              <div>
                <StarRating value={5} />
                <p className="mt-1 text-xs text-silver-dark">
                  Based on {SITE.reviewCount} Google reviews
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i % 3}>
                <TestimonialCard testimonial={t} index={i} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/reviews" className="btn-secondary">
              Read more reviews <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT + BOOKING */}
      <section id="booking" className="section bg-ink-800/50">
        <div className="container-px grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Quick Booking"
              title={
                <>
                  Book your service{" "}
                  <span className="text-gradient">in seconds</span>
                </>
              }
              subtitle="Tell us about your vehicle and we'll confirm your appointment right away via WhatsApp."
            />

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: MapPin,
                  label: "Visit us",
                  value: SITE.address,
                  href: SITE.mapsDirections,
                },
                {
                  icon: Phone,
                  label: "Call us",
                  value: SITE.phone,
                  href: telLink,
                },
                {
                  icon: Clock,
                  label: "Opening hours",
                  value: SITE.hours,
                },
                {
                  icon: Mail,
                  label: "Email us",
                  value: SITE.email,
                  href: `mailto:${SITE.email}`,
                },
              ].map((c) => {
                const Icon = c.icon;
                const inner = (
                  <div className="flex items-center gap-4 rounded-2xl border border-navy/10 bg-charcoal/40 p-4 transition hover:border-flame-500/40">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-flame-500/10 text-flame-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-silver-dark">
                        {c.label}
                      </div>
                      <div className="font-medium text-navy">{c.value}</div>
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

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1"
              >
                WhatsApp Us
              </a>
              <a
                href={SITE.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1"
              >
                Get Directions
              </a>
            </div>
          </div>

          <Reveal delay={1}>
            <div className="card">
              <h3 className="font-display text-xl font-bold text-navy">
                Request a booking
              </h3>
              <p className="mt-1 text-sm text-silver-dark">
                Fields marked are required. We'll be in touch quickly.
              </p>
              <div className="mt-6">
                <BookingForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="section pt-0">
        <div className="container-px">
          <SectionHeading
            eyebrow="Find Us"
            title={
              <>
                Located at <span className="text-gradient">Ofankor Spot-M</span>
              </>
            }
            subtitle="Easy to reach from the main road. Tap below for turn-by-turn directions."
          />
          <Reveal>
            <div className="mt-10">
              <MapEmbed className="h-[420px]" />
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
                Questions? We've got{" "}
                <span className="text-gradient">answers</span>
              </>
            }
          />
          <div className="mt-12">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section pt-0">
        <div className="container-px">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
