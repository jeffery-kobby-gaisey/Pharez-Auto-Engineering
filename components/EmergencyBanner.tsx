import { AlertTriangle, Phone } from "lucide-react";
import { SITE, telLink } from "@/lib/site";

export default function EmergencyBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-px">
        <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-3xl bg-flame-gradient p-8 text-center shadow-flame sm:flex-row sm:justify-between sm:text-left">
          <div className="relative flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
              <AlertTriangle className="h-7 w-7 text-white" />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                Broken down? Need emergency help?
              </h3>
              <p className="text-sm text-white/90">
                Roadside assistance & urgent repairs near Ofankor — call us now.
              </p>
            </div>
          </div>
          <a
            href={telLink}
            className="relative inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 font-bold text-white shadow-lg transition hover:scale-105"
          >
            <Phone className="h-5 w-5" />
            {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
