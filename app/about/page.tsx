import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Target, Eye, Check, Wrench, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Newsletter from "@/components/Newsletter";
import { CORE_VALUES } from "@/lib/data";
import { GALLERY } from "@/lib/gallery";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Pharez Auto & Engineering — a professional auto repair workshop in Ofankor, Accra built on reliability, integrity and customer satisfaction.",
  alternates: { canonical: "/about" },
};

const TEAM = [
  {
    name: "Lead Engineer",
    role: "Engine & Diagnostics Specialist",
    img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Master Mechanic",
    role: "Brakes, Suspension & Transmission",
    img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Auto Electrician",
    role: "Electrical & A/C Systems",
    img: "https://images.unsplash.com/photo-1622030411594-c11c4f5a7d9b?auto=format&fit=crop&w=600&q=80",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        title="About Pharez Auto & Engineering"
        subtitle="A professional workshop built on trust, skill and genuine care for every customer who drives through our gate."
      />

      {/* STORY */}
      <section className="section">
        <div className="container-px grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-navy/10">
                <Image
                  src="https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e2e?auto=format&fit=crop&w=1000&q=80"
                  alt="Inside the Pharez Auto workshop"
                  width={1000}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-navy/10 bg-ink-800 p-5 shadow-card sm:block">
                <div className="font-display text-4xl font-extrabold text-gradient">
                  5.0★
                </div>
                <div className="text-xs text-silver-dark">
                  Rated by {SITE.reviewCount} customers
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title={
                <>
                  Built on a passion for{" "}
                  <span className="text-gradient">honest auto care</span>
                </>
              }
            />
            <div className="mt-6 space-y-4 text-silver-dark">
              <p>
                Pharez Auto &amp; Engineering was founded with one simple goal:
                to give Accra's drivers a workshop they can genuinely trust.
                Based at Ofankor Spot-M, we've grown through word of mouth and a
                reputation for doing the job right.
              </p>
              <p>
                What sets us apart isn't just our technical skill — it's the way
                we treat people. Honest advice, transparent pricing and a team
                that's "professional and full of smiles," as our customers like
                to say.
              </p>
              <p>
                From everyday maintenance to complex engine work, we bring the
                same commitment to quality and the same friendly service to
                every single vehicle.
              </p>
            </div>
            <Link href="/contact" className="btn-primary mt-8">
              Visit our workshop
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section bg-ink-800/50">
        <div className="container-px grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card h-full">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-flame-500 text-white shadow-flame">
                <Target className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                Our Mission
              </h3>
              <p className="mt-3 text-silver-dark">
                To deliver reliable, professional and affordable auto repair and
                engineering services that keep our customers safely on the road
                — backed by honesty and exceptional care.
              </p>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="card h-full">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-flame-500 text-white shadow-flame">
                <Eye className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                Our Vision
              </h3>
              <p className="mt-3 text-silver-dark">
                To be Accra's most trusted auto engineering workshop — the first
                name drivers think of when they want quality work done right,
                the first time, at a fair price.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Core Values"
            title={
              <>
                The principles we{" "}
                <span className="text-gradient">work by</span>
              </>
            }
            subtitle="Our commitment to quality service shows in everything we do — and in every customer who keeps coming back."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i}>
                <div className="card-hover h-full">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-flame-500/10 text-flame-500">
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver-dark">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section bg-ink-800/50">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Team"
            title={
              <>
                The professionals behind{" "}
                <span className="text-gradient">the wrench</span>
              </>
            }
            subtitle="Skilled, friendly and dedicated — our engineers bring years of hands-on experience to every repair."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, i) => (
              <Reveal key={member.role} delay={i}>
                <div className="group overflow-hidden rounded-2xl border border-navy/10 bg-charcoal/40">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={member.img}
                      alt={member.role}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-flame-400">
                      <Wrench className="h-4 w-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        Pharez Team
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy">
                      {member.name}
                    </h3>
                    <p className="text-sm text-silver-dark">{member.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORKSHOP GALLERY PREVIEW */}
      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="Workshop Gallery"
            title={
              <>
                A look inside our{" "}
                <span className="text-gradient">workshop</span>
              </>
            }
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {GALLERY.slice(0, 8).map((img, i) => (
              <Reveal key={img.src} delay={i % 4}>
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-navy/10">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/gallery" className="btn-secondary">
              <Users className="h-4 w-4" /> View full gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-px">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
