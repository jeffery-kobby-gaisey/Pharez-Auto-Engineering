import Link from "next/link";
import {
  Wrench,
  Phone,
  MapPin,
  Clock,
  Mail,
  Facebook,
  Instagram,
  Star,
} from "lucide-react";
import { NAV_LINKS, SITE, telLink, whatsappLink } from "@/lib/site";
import { SERVICES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-navy/10 bg-ink-800">
      <div className="container-px grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-flame-500 shadow-flame">
              <Wrench className="h-5 w-5 text-white" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold text-navy">
                Pharez<span className="text-flame-500">.</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-silver-dark">
                Auto &amp; Engineering
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-silver-dark">
            {SITE.tagline} Your trusted auto repair and engineering workshop in
            Accra.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-navy/10 bg-navy/5 px-3 py-1.5">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-navy">
              {SITE.rating.toFixed(1)}
            </span>
            <span className="text-xs text-silver-dark">
              ({SITE.reviewCount} Google reviews)
            </span>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-silver-dark transition-colors hover:text-flame-400"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
            Popular Services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href="/services"
                  className="text-sm text-silver-dark transition-colors hover:text-flame-400"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
            Get In Touch
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm text-silver-dark">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-flame-500" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-flame-500" />
              <a href={telLink} className="hover:text-flame-400">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-flame-500" />
              <a href={`mailto:${SITE.email}`} className="hover:text-flame-400">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-flame-500" />
              <span>{SITE.hours}</span>
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy/10 bg-navy/5 text-silver-dark transition hover:border-flame-500/50 hover:text-flame-600"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy/10 bg-navy/5 text-silver-dark transition hover:border-flame-500/50 hover:text-flame-600"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy/10 bg-navy/5 text-silver-dark transition hover:border-flame-500/50 hover:text-flame-600"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.2-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.9-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.1-.5-.2zM12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.5A10 10 0 1 0 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-navy/10">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-6 text-center text-xs text-silver-dark sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>
            Auto Repair Shop in Accra · Car Mechanic · Auto Engineering Services
            Ghana
          </p>
        </div>
      </div>
    </footer>
  );
}
