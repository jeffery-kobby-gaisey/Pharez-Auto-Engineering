import { Quote } from "lucide-react";
import StarRating from "./StarRating";
import type { Testimonial } from "@/lib/data";

const AVATAR_COLORS = [
  "bg-flame-500",
  "bg-amber-500",
  "bg-sky-500",
  "bg-emerald-500",
  "bg-rose-500",
  "bg-violet-500",
];

export default function TestimonialCard({
  testimonial,
  index = 0,
}: {
  testimonial: Testimonial;
  index?: number;
}) {
  return (
    <figure className="card-hover flex h-full flex-col">
      <Quote className="h-8 w-8 text-flame-500/40" />
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-silver-light">
        “{testimonial.text}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-5">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full ${
            AVATAR_COLORS[index % AVATAR_COLORS.length]
          } font-bold text-white`}
          aria-hidden
        >
          {testimonial.initial}
        </span>
        <div>
          <div className="font-semibold text-navy">{testimonial.name}</div>
          <StarRating value={5} size={13} className="mt-0.5" />
        </div>
      </figcaption>
    </figure>
  );
}
