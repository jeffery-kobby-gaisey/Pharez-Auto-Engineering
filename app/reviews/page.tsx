import type { Metadata } from "next";
import Link from "next/link";
import { Star, ShieldCheck, BadgeCheck, Users, ThumbsUp } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import TestimonialCard from "@/components/TestimonialCard";
import StarRating from "@/components/StarRating";
import { TESTIMONIALS } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews & Testimonials",
  description:
    "Read genuine 5-star reviews from Pharez Auto & Engineering customers in Accra. Rated 5.0 for quality service, affordability and professionalism.",
  alternates: { canonical: "/reviews" },
};

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "5.0 Google Rating" },
  { icon: BadgeCheck, label: "Verified Reviews" },
  { icon: Users, label: "Loyal Customers" },
  { icon: ThumbsUp, label: "Affordable Pricing" },
];

const RATING_BARS = [
  { label: "5 stars", pct: 100 },
  { label: "4 stars", pct: 0 },
  { label: "3 stars", pct: 0 },
  { label: "2 stars", pct: 0 },
  { label: "1 star", pct: 0 },
];

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Reviews"
        title="Reviews & Testimonials"
        subtitle="A perfect 5.0 rating — see why our customers say they're 'keeping us forever.'"
      />

      {/* OVERALL RATING */}
      <section className="section">
        <div className="container-px">
          <Reveal>
            <div className="grid gap-8 rounded-3xl border border-navy/10 bg-charcoal/40 p-8 sm:p-10 lg:grid-cols-3 lg:items-center">
              <div className="text-center lg:border-r lg:border-navy/10">
                <div className="font-display text-6xl font-extrabold text-gradient">
                  {SITE.rating.toFixed(1)}
                </div>
                <StarRating value={5} size={22} className="mt-3 justify-center" />
                <p className="mt-2 text-sm text-silver-dark">
                  Based on {SITE.reviewCount} Google reviews
                </p>
              </div>
              <div className="space-y-2.5 lg:col-span-2">
                {RATING_BARS.map((bar) => (
                  <div key={bar.label} className="flex items-center gap-3">
                    <span className="w-14 text-xs text-silver-dark">
                      {bar.label}
                    </span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-navy/10">
                      <div
                        className="h-full rounded-full bg-flame-500"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                    <span className="w-9 text-right text-xs text-silver-dark">
                      {bar.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* TRUST BADGES */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {TRUST_BADGES.map((badge, i) => {
              const Icon = badge.icon;
              return (
                <Reveal key={badge.label} delay={i}>
                  <div className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-charcoal/40 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-flame-500/10 text-flame-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-navy">
                      {badge.label}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section pt-0">
        <div className="container-px">
          <SectionHeading
            eyebrow="What Customers Say"
            title={
              <>
                Real words from{" "}
                <span className="text-gradient">real customers</span>
              </>
            }
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i % 3}>
                <TestimonialCard testimonial={t} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="container-px">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-flame-gradient p-10 text-center shadow-flame">
              <div className="relative">
                <Star className="mx-auto h-10 w-10 fill-white text-white" />
                <h2 className="mt-4 font-display text-3xl font-extrabold text-white">
                  Ready to experience 5-star service?
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-white/90">
                  Join the drivers who trust Pharez Auto with their vehicles.
                  Book your service today.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 font-bold text-white transition hover:scale-105"
                >
                  Book Your Service
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
