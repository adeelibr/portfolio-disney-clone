import { Genre, Movie, SearchResults } from "@/type";

const TMDB_API = "https://api.themoviedb.org/3";
const ONE_DAY = 60 * 60 * 24;

// Returns null instead of throwing when TMDB is down, the key is missing or
// the request is bad, so one failed list never takes the whole page down.
async function tmdb<T>(url: URL): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
      },
      next: { revalidate: ONE_DAY },
    });

    if (!response.ok) {
      console.error(`TMDB ${response.status} for ${url.pathname}`);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error(`TMDB request failed for ${url.pathname}`, error);
    return null;
  }
}

async function fetchMovies(
  path: string,
  params: Record<string, string> = {}
): Promise<Movie[]> {
  const url = new URL(`${TMDB_API}${path}`);
  url.searchParams.set("include_adult", "false");
  url.searchParams.set("include_video", "false");
  url.searchParams.set("sort_by", "popularity.desc");
  url.searchParams.set("language", "en-US");
  url.searchParams.set("page", "1");

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const data = await tmdb<SearchResults>(url);
  return data?.results ?? [];
}

export function getUpcomingMovies() {
  return fetchMovies("/movie/upcoming");
}

export function getTopRatedMovies() {
  return fetchMovies("/movie/top_rated");
}

export function getPopularMovies() {
  return fetchMovies("/movie/popular");
}

export function getDiscoverMovies(id?: string, keywords?: string) {
  const params: Record<string, string> = {};
  if (keywords) params.with_keywords = keywords;
  if (id) params.with_genres = id;

  return fetchMovies("/discover/movie", params);
}

export function getSearchedMovies(term: string) {
  return fetchMovies("/search/movie", { query: term });
}

export async function getGenres(): Promise<Genre[]> {
  const url = new URL(`${TMDB_API}/genre/movie/list`);
  url.searchParams.set("language", "en");

  const data = await tmdb<{ genres: Genre[] }>(url);
  return data?.genres ?? [];
}
