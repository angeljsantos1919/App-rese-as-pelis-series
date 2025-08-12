import { useState } from "react";
import { User, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { StarRating } from "./StarRating";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewSectionProps {
  movieTitle: string;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

export function ReviewSection({ movieTitle, reviews, onAddReview }: ReviewSectionProps) {
  const [newReview, setNewReview] = useState({ rating: 0, comment: '', user: '' });
  const [showForm, setShowForm] = useState(false);

  const handleSubmitReview = () => {
    if (newReview.rating === 0 || !newReview.comment.trim() || !newReview.user.trim()) {
      return;
    }

    onAddReview({
      user: newReview.user,
      rating: newReview.rating,
      comment: newReview.comment
    });

    setNewReview({ rating: 0, comment: '', user: '' });
    setShowForm(false);
  };

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="mb-4">Reseñas de "{movieTitle}"</h2>
        
        {reviews.length > 0 && (
          <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-3xl font-medium text-gray-900 mb-1">
                {averageRating.toFixed(1)}
              </div>
              <StarRating initialRating={averageRating} readonly size="sm" />
            </div>
            <div className="text-sm text-gray-600">
              Basado en {reviews.length} {reviews.length === 1 ? 'reseña' : 'reseñas'}
            </div>
          </div>
        )}

        {!showForm ? (
          <Button 
            onClick={() => setShowForm(true)}
            className="mb-6 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Escribir reseña
          </Button>
        ) : (
          <Card className="mb-6 border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-lg">Escribir nueva reseña</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Tu nombre</label>
                <input
                  type="text"
                  value={newReview.user}
                  onChange={(e) => setNewReview({ ...newReview, user: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingresa tu nombre"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2">Calificación</label>
                <StarRating
                  initialRating={newReview.rating}
                  onRatingChange={(rating) => setNewReview({ ...newReview, rating })}
                  size="lg"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2">Tu reseña</label>
                <Textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Comparte tu opinión sobre esta película/serie..."
                  rows={4}
                  className="resize-none"
                />
              </div>
              
              <div className="flex gap-2">
                <Button 
                  onClick={handleSubmitReview}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={!newReview.rating || !newReview.comment.trim() || !newReview.user.trim()}
                >
                  Publicar reseña
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowForm(false);
                    setNewReview({ rating: 0, comment: '', user: '' });
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>Aún no hay reseñas. ¡Sé el primero en escribir una!</p>
            </div>
          ) : (
            reviews.map((review) => (
              <Card key={review.id} className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-blue-100 text-blue-700">
                        {review.user.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm">{review.user}</span>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          {review.date}
                        </div>
                      </div>
                      
                      <div className="mb-2">
                        <StarRating initialRating={review.rating} readonly size="sm" />
                      </div>
                      
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}