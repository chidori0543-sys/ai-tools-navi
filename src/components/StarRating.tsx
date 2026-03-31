type StarRatingProps = {
  rating: number;
  size?: "sm" | "md" | "lg";
};

const sizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
};

export default function StarRating({ rating, size = "md" }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <span className={`inline-flex items-center gap-1 ${sizeClasses[size]}`}>
      <span style={{ color: "var(--warning)" }}>
        {"★".repeat(fullStars)}
        {hasHalf && "★"}
        {"☆".repeat(emptyStars)}
      </span>
      <span
        className="text-sm font-semibold ml-1"
        style={{ color: "var(--text-primary)" }}
      >
        {rating.toFixed(1)}
      </span>
    </span>
  );
}
