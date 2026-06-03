import { SITE } from "@/lib/site";

export default function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-navy/10 shadow-card ${className}`}
    >
      <iframe
        title={`Map showing ${SITE.name} at ${SITE.address}`}
        src={SITE.mapsEmbed}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: 320, filter: "grayscale(0.3) invert(0.92) hue-rotate(180deg)" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
