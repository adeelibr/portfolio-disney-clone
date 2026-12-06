import { Movie } from "@/type";
import MovieCard from "@/components/MovieCard";
import { cn } from "@/lib/utils";

type MoviesCarouselProps = {
  title?: string;
  movies: Movie[];
  isVertical?: boolean;
};

function MoviesCarousel({ title, movies, isVertical = false }: MoviesCarouselProps) {
  if (movies.length === 0) {
    return isVertical ? (
      <p className="px-10 py-5 text-gray-400">No movies found.</p>
    ) : null;
  }

  return (
    <div className="z-50">
      <h2 className="text-xl font-bold px-10 py-2">{title}</h2>

      <div
        className={cn(
          "flex space-x-4 overflow-scroll scrollbar-hide px-5 lg:px-10 py-5",
          isVertical && "flex-col space-x-0 space-y-12"
        )}
      >
        {!isVertical &&
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}

        {isVertical &&
          movies.map((movie) => (
            <div
              key={movie.id}
              className="flex flex-col space-y-5 mb-5 items-center lg:flex-row lg:space-y-0 lg:space-x-5"
            >
              <MovieCard movie={movie} />
              <div className="max-w-2xl">
                <p className="font-bold">
                  {movie.title}
                  {movie.release_date && ` (${movie.release_date.split("-")[0]})`}
                </p>
                <hr className="mb-3" />
                <p>{movie.overview}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default MoviesCarousel;
