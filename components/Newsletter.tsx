"use client";

import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-navy/10 bg-ink-800 p-8 sm:p-12">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-flame-500/20 blur-3xl" />
      <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">Stay in the loop</span>
          <h2 className="heading-lg mt-4 text-navy">
            Service tips &amp; exclusive offers
          </h2>
          <p className="mt-3 max-w-md text-silver-dark">
            Join our newsletter for car care advice, seasonal maintenance
            reminders and special discounts from Pharez Auto.
          </p>
        </div>
        {done ? (
          <div className="flex items-center gap-3 rounded-2xl border border-flame-500/30 bg-flame-50 p-6 text-navy">
            <CheckCircle2 className="h-8 w-8 shrink-0 text-flame-500" />
            <p>You're subscribed! Watch your inbox for car care tips & offers.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-dark" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="input pl-11"
              />
            </div>
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
