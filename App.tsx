import { useState } from "react";
import { Search, Film, Tv, Star } from "lucide-react";
import { MovieCard } from "./components/MovieCard";
import { ReviewSection } from "./components/ReviewSection";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";

// Datos mock para películas y series
const mockMovies = [
  {
    id: 1,
    title: "Avatar: El Camino del Agua",
    type: "movie" as const,
    genre: "Ciencia Ficción",
    year: 2022,
    rating: 4.2,
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=450&fit=crop",
    description: "Jake Sully vive con su nueva familia formada en el planeta de Pandora. Una vez que una amenaza familiar regresa para terminar lo que se empezó anteriormente, Jake debe trabajar con Neytiri y el ejército de la raza Na'vi para proteger su hogar."
  },
  {
    id: 2,
    title: "Stranger Things",
    type: "series" as const,
    genre: "Ciencia Ficción",
    year: 2016,
    rating: 4.7,
    poster: "https://images.unsplash.com/photo-1486919820779-41066c3b4275?w=300&h=450&fit=crop",
    description: "Cuando un niño desaparece, su madre, el jefe de policía y sus amigos deben enfrentarse a fuerzas terroríficas para recuperarlo. Durante la búsqueda, descubren los extraordinarios misterios que rodean a la ciudad."
  },
  {
    id: 3,
    title: "Top Gun: Maverick",
    type: "movie" as const,
    genre: "Acción",
    year: 2022,
    rating: 4.5,
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=450&fit=crop&sat=0",
    description: "Después de más de 30 años de servicio como uno de los mejores aviadores de la Armada, Pete 'Maverick' Mitchell se encuentra donde pertenece, empujando los límites como un valiente piloto de prueba."
  },
  {
    id: 4,
    title: "The Crown",
    type: "series" as const,
    genre: "Drama",
    year: 2016,
    rating: 4.4,
    poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=450&fit=crop",
    description: "La serie sigue la vida política rivalidades y romances del reinado de la Reina Isabel II, así como los eventos que dieron forma a la segunda mitad del siglo XX."
  },
  {
    id: 5,
    title: "Dune",
    type: "movie" as const,
    genre: "Ciencia Ficción",
    year: 2021,
    rating: 4.3,
    poster: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=300&h=450&fit=crop",
    description: "Paul Atreides, un joven brillante y talentoso nacido con un gran destino más allá de su comprensión, debe viajar al planeta más peligroso del universo para asegurar el futuro de su familia y su pueblo."
  },
  {
    id: 6,
    title: "Wednesday",
    type: "series" as const,
    genre: "Comedia",
    year: 2022,
    rating: 4.1,
    poster: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=300&h=450&fit=crop",
    description: "Wednesday Addams navega por sus años como estudiante en la Academia Nevermore, intentando dominar su habilidad psíquica emergente, frustrar una monstruosa ola de asesinatos y resolver el misterio."
  }
];

const mockReviews: { [key: number]: any[] } = {
  1: [
    {
      id: 1,
      user: "María González",
      rating: 4,
      comment: "Visualmente impresionante, aunque la historia se siente un poco predecible. Los efectos especiales son espectaculares y la cinematografía submarina es realmente hermosa.",
      date: "15 Dic 2024"
    },
    {
      id: 2,
      user: "Carlos Rodríguez",
      rating: 5,
      comment: "Una obra maestra visual. Cameron ha creado un mundo submarino increíblemente detallado. La historia familiar es emotiva y los temas ambientales están bien integrados.",
      date: "10 Dic 2024"
    }
  ],
  2: [
    {
      id: 3,
      user: "Ana Martín",
      rating: 5,
      comment: "Una de las mejores series de ciencia ficción que he visto. La nostalgia de los 80s, los personajes entrañables y las situaciones de suspenso están perfectamente equilibradas.",
      date: "8 Dic 2024"
    }
  ]
};

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [reviews, setReviews] = useState(mockReviews);

  const filteredMovies = mockMovies.filter(movie => {
    const matchesFilter = filter === "all" || movie.type === filter;
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movie.genre.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const addReview = (movieId: number, review: any) => {
    const newReview = {
      ...review,
      id: Date.now(),
      date: new Date().toLocaleDateString('es-ES', { 
        day: 'numeric', 
        month: 'short',
        year: 'numeric'
      })
    };

    setReviews(prev => ({
      ...prev,
      [movieId]: [...(prev[movieId] || []), newReview]
    }));
  };

  if (selectedMovie) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <Button 
              variant="outline" 
              onClick={() => setSelectedMovie(null)}
              className="mb-4"
            >
              ← Volver a la lista
            </Button>
            <div className="flex gap-6">
              <img
                src={selectedMovie.poster}
                alt={selectedMovie.title}
                className="w-32 h-48 object-cover rounded-lg shadow-md"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <h1>{selectedMovie.title}</h1>
                  <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                    {selectedMovie.type === "movie" ? "Película" : "Serie"}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(selectedMovie.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-lg">{selectedMovie.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-gray-600">{selectedMovie.year}</span>
                  <span className="text-gray-600">•</span>
                  <span className="text-gray-600">{selectedMovie.genre}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {selectedMovie.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          <ReviewSection
            movieTitle={selectedMovie.title}
            reviews={reviews[selectedMovie.id] || []}
            onAddReview={(review) => addReview(selectedMovie.id, review)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2">
              <Film className="w-8 h-8 text-blue-600" />
              <h1 className="text-blue-600">CineReseñas</h1>
            </div>
          </div>

          {/* Búsqueda y filtros */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Buscar películas o series..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-gray-300"
              />
            </div>
            
            <div className="flex gap-2">
              <Button
                variant={filter === "all" ? "default" : "outline"}
                onClick={() => setFilter("all")}
                className={filter === "all" ? "bg-blue-600 hover:bg-blue-700 text-white" : ""}
              >
                Todo
              </Button>
              <Button
                variant={filter === "movie" ? "default" : "outline"}
                onClick={() => setFilter("movie")}
                className={filter === "movie" ? "bg-blue-600 hover:bg-blue-700 text-white" : ""}
              >
                <Film className="w-4 h-4 mr-2" />
                Películas
              </Button>
              <Button
                variant={filter === "series" ? "default" : "outline"}
                onClick={() => setFilter("series")}
                className={filter === "series" ? "bg-blue-600 hover:bg-blue-700 text-white" : ""}
              >
                <Tv className="w-4 h-4 mr-2" />
                Series
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {filteredMovies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No se encontraron resultados para "{searchTerm}"
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onSelect={setSelectedMovie}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}