"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight } from "lucide-react";
import { SERVICES, type Service } from "@/lib/data";
import BookingForm from "./BookingForm";

export default function ServicesExplorer() {
  const [active, setActive] = useState<Service | null>(null);
  const [booking, setBooking] = useState(false);

  const close = () => {
    setActive(null);
    setBooking(false);
  };

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.button
              key={service.slug}
              onClick={() => setActive(service)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="card-hover group text-left"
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
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={close}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-navy/10 bg-white p-7 shadow-card sm:rounded-3xl"
            >
              <button
                onClick={close}
                aria-label="Close"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-navy/5 text-silver-dark transition hover:bg-navy/10 hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-flame-500 text-white shadow-flame">
                <active.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-navy">
                {active.title}
              </h3>

              {!booking ? (
                <>
                  <p className="mt-3 leading-relaxed text-silver-dark">
                    {active.description}
                  </p>
                  <h4 className="mt-6 text-sm font-bold uppercase tracking-wider text-navy">
                    Benefits
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {active.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-sm text-silver-light"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-flame-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setBooking(true)}
                    className="btn-primary mt-7 w-full"
                  >
                    Request This Service
                  </button>
                </>
              ) : (
                <div className="mt-5">
                  <p className="mb-4 text-sm text-silver-dark">
                    Book <span className="text-flame-400">{active.title}</span> —
                    fill in your details and we'll confirm via WhatsApp.
                  </p>
                  <BookingForm
                    defaultService={active.title}
                    compact
                    showMessage
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
