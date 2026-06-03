"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Star, MapPin, Clock, ShieldCheck } from "lucide-react";
import { SITE, telLink } from "@/lib/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-[72px]">
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-white/85" />
      </div>

      <div className="container-px grid w-full gap-12 py-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <span className="eyebrow">
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-flame-500" />
              Trusted Auto Workshop in Accra
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="heading-xl mt-6 text-navy"
          >
            Expert Auto Repairs
            <br />
            You Can <span className="text-gradient">Trust</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-xl text-lg leading-relaxed text-silver-dark"
          >
            Professional diagnostics, maintenance, and repair services in Accra.
            Reliable workmanship and affordable pricing — every vehicle, every
            time.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/contact" className="btn-primary text-base">
              Book Service
            </Link>
            <a href={telLink} className="btn-secondary text-base">
              <Phone className="h-5 w-5" />
              Call Now
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-silver-dark"
          >
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <strong className="text-navy">{SITE.rating.toFixed(1)}</strong> ·{" "}
              {SITE.reviewCount} reviews
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-flame-500" /> Ofankor Spot-M
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-flame-500" /> {SITE.hours}
            </span>
          </motion.div>
        </div>

        {/* Floating glass card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative ml-auto max-w-md animate-float rounded-3xl border border-navy/10 bg-white p-7 shadow-card">
            <div className="absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full bg-flame-500 px-4 py-1.5 text-xs font-bold text-white shadow-flame">
              <ShieldCheck className="h-4 w-4" /> 5★ RATED
            </div>
            <h3 className="font-display text-xl font-bold text-navy">
              Why drivers choose Pharez
            </h3>
            <ul className="mt-5 space-y-4">
              {[
                { v: "5.0", l: "Google rating from happy customers" },
                { v: "12+", l: "Specialist auto services offered" },
                { v: "Daily", l: "Open every day until 8 PM" },
              ].map((s) => (
                <li key={s.l} className="flex items-center gap-4">
                  <span className="font-display text-3xl font-extrabold text-gradient">
                    {s.v}
                  </span>
                  <span className="text-sm text-silver-dark">{s.l}</span>
                </li>
              ))}
            </ul>
            <a
              href={telLink}
              className="btn-primary mt-6 w-full"
            >
              <Phone className="h-4 w-4" /> {SITE.phone}
            </a>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-navy/20 p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-2 w-1 rounded-full bg-flame-500"
          />
        </div>
      </div>
    </section>
  );
}
