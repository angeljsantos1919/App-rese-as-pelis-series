import { Star } from "lucide-react";
import { useState } from "react";

interface StarRatingProps {
  initialRating?: number;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
}

export function StarRating({ 
  initialRating = 0, 
  onRatingChange, 
  readonly = false,
  size = "md" 
}: StarRatingProps) {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);

  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6"
  };

  const handleClick = (value: number) => {
    if (readonly) return;
    setRating(value);
    onRatingChange?.(value);
  };

  const handleMouseEnter = (value: number) => {
    if (readonly) return;
    setHoverRating(value);
  };

  const handleMouseLeave = () => {
    if (readonly) return;
    setHoverRating(0);
  };

  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => {
        const value = i + 1;
        const filled = (hoverRating || rating) >= value;
        
        return (
          <Star
            key={i}
            className={`${sizeClasses[size]} ${
              readonly ? "cursor-default" : "cursor-pointer"
            } transition-colors ${
              filled 
                ? "fill-yellow-400 text-yellow-400" 
                : "text-gray-300 hover:text-yellow-400"
            }`}
            onClick={() => handleClick(value)}
            onMouseEnter={() => handleMouseEnter(value)}
            onMouseLeave={handleMouseLeave}
          />
        );
      })}
    </div>
  );
}