import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos of the Pharez Auto & Engineering workshop — our mechanics at work, tools, equipment, repairs and customer vehicles in Accra.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumb="Gallery"
        title="Workshop Gallery"
        subtitle="Take a look inside Pharez Auto — our team, our tools and the quality work we're proud of."
      />

      <section className="section">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Work"
            title={
              <>
                Skilled hands,{" "}
                <span className="text-gradient">quality results</span>
              </>
            }
            subtitle="Filter by category and tap any photo to view it full screen."
          />
          <div className="mt-12">
            <GalleryGrid />
          </div>

          <div className="mt-14 text-center">
            <p className="text-silver-dark">
              Like what you see? Let us take care of your vehicle next.
            </p>
            <Link href="/contact" className="btn-primary mt-5">
              Book a Service
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
