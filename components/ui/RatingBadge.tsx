interface RatingBadgeProps {
  rating: number; // 1-5
  maxRating?: number;
  size?: "sm" | "md" | "lg";
}

export default function RatingBadge({ rating, maxRating = 5, size = "md" }: RatingBadgeProps) {
  const sizeClass = { sm: "text-sm gap-0.5", md: "text-base gap-1", lg: "text-xl gap-1" }[size];
  const colorClass =
    rating >= 4 ? "text-gold" : rating >= 3 ? "text-gold-dim" : "text-muted";

  return (
    <div className={`flex items-center ${sizeClass}`}>
      {Array.from({ length: maxRating }, (_, i) => (
        <span key={i} className={i < rating ? colorClass : "text-border"}>
          ★
        </span>
      ))}
      <span className={`text-xs font-medium mr-1 ${colorClass}`}>
        {rating}/{maxRating}
      </span>
    </div>
  );
}
