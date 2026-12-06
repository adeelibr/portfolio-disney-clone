import CarouselBanner from "@/components/CarouselBanner";
import { getDiscoverMovies } from "@/lib/getMovies";

async function CarouselBannerWrapper() {
  const movies = await getDiscoverMovies();

  return <CarouselBanner movies={movies} />;
}

export default CarouselBannerWrapper;
