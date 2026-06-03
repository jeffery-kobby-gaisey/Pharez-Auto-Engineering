import { Star } from "lucide-react";

export default function StarRating({
  value = 5,
  size = 16,
  className = "",
}: {
  value?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-0.5 ${className}`}
      aria-label={`${value} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={
            i < Math.round(value)
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-silver-dark/50"
          }
        />
      ))}
    </div>
  );
}
