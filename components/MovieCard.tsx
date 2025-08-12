import { Star } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Movie {
  id: number;
  title: string;
  type: "movie" | "series";
  genre: string;
  year: number;
  rating: number;
  poster: string;
  description: string;
}

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
}

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : i < rating
            ? "fill-yellow-200 text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-shadow duration-200 bg-white border-gray-200"
      onClick={() => onSelect(movie)}
    >
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <ImageWithFallback
              src={movie.poster}
              alt={movie.title}
              className="w-24 h-36 object-cover rounded-md"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h3 className="truncate pr-2">{movie.title}</h3>
              <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                {movie.type === "movie" ? "Película" : "Serie"}
              </Badge>
            </div>
            
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">{renderStars(movie.rating)}</div>
              <span className="text-sm text-gray-600">{movie.rating.toFixed(1)}</span>
            </div>
            
            <div className="flex items-center gap-3 mb-3 text-sm text-gray-600">
              <span>{movie.year}</span>
              <span>•</span>
              <span>{movie.genre}</span>
            </div>
            
            <p className="text-sm text-gray-700 line-clamp-3">
              {movie.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}