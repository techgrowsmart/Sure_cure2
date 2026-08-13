import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  className?: string;
}

const Rating = ({ rating, reviewCount, size = "md", showCount = true, className }: RatingProps) => {
  const sizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  const textSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn(
              sizes[size],
              i < Math.floor(rating) ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[#C8CAC5]"
            )}
          />
        ))}
      </div>
      {showCount && reviewCount !== undefined && (
        <span className={cn(textSizes[size], "text-[#68645C]")}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
};

export default Rating;
