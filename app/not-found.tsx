import Link from "next/link";
import { Home, Phone } from "lucide-react";
import { telLink, SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center pt-[72px]">
      <div className="container-px text-center">
        <p className="font-display text-8xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-navy">
          Looks like you took a wrong turn
        </h1>
        <p className="mx-auto mt-3 max-w-md text-silver-dark">
          The page you're looking for has been moved or doesn't exist. Let's get
          you back on the road.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" /> Back Home
          </Link>
          <a href={telLink} className="btn-secondary">
            <Phone className="h-4 w-4" /> Call {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
