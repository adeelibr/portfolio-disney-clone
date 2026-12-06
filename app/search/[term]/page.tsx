import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MoviesCarousel from "@/components/MoviesCarousel";
import SuggestionsAI from "@/components/SuggestionsAI";
import { getPopularMovies, getSearchedMovies } from "@/lib/getMovies";

type SearchPageProps = {
  params: Promise<{ term: string }>;
};

// A malformed escape such as "/search/%E0" made decodeURI throw a 500.
function decodeTerm(raw: string) {
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return "";
  }
}

export async function generateMetadata({
  params,
}: SearchPageProps): Promise<Metadata> {
  const term = decodeTerm((await params).term);
  return { title: `Results for ${term} | Disney 2.0` };
}

async function SearchPage({ params }: SearchPageProps) {
  const term = decodeTerm((await params).term);

  if (!term || term.length > 100) notFound();

  const [movies, popularMovies] = await Promise.all([
    getSearchedMovies(term),
    getPopularMovies(),
  ]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col space-y-4 mt-32">
        <h1 className="text-6xl font-bold px-10 break-words">
          Results for {term}
        </h1>
        <SuggestionsAI term={term} />
        <MoviesCarousel title="Movies" movies={movies} isVertical />
        <MoviesCarousel title="You may also like" movies={popularMovies} />
      </div>
    </div>
  );
}

export default SearchPage;
