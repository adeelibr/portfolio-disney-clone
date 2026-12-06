import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MoviesCarousel from "@/components/MoviesCarousel";
import SuggestionsAI from "@/components/SuggestionsAI";
import { getDiscoverMovies, getGenres } from "@/lib/getMovies";

type GenrePageProps = {
  params: Promise<{ id: string }>;
};

// The heading and AI prompt use TMDB's own genre name, looked up by id,
// instead of trusting a ?genre= query string.
async function findGenre(id: string) {
  const genres = await getGenres();
  return genres.find((genre) => String(genre.id) === id);
}

export async function generateMetadata({
  params,
}: GenrePageProps): Promise<Metadata> {
  const genre = await findGenre((await params).id);
  return { title: genre ? `${genre.name} | Disney 2.0` : "Disney 2.0" };
}

async function GenrePage({ params }: GenrePageProps) {
  const { id } = await params;
  const genre = await findGenre(id);

  if (!genre) notFound();

  const movies = await getDiscoverMovies(id);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col space-y-4 mt-32">
        <h1 className="text-6xl font-bold px-10">Results for {genre.name}</h1>
        <SuggestionsAI term={genre.name} />
        <MoviesCarousel title="Genre" movies={movies} isVertical />
      </div>
    </div>
  );
}

export default GenrePage;
