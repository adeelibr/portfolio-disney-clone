"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import getImagePath from "@/lib/getImagePath";

import { Movie } from "@/type";

const plugins = [Autoplay({ delay: 8000 })];

function CarouselBanner({ movies }: { movies: Movie[] }) {
  const [emblaRef] = useEmblaCarousel({ loop: true, duration: 100 }, plugins);

  if (movies.length === 0) return null;

  return (
    <div
      className="overflow-hidden lg:-mt-40 relative cursor-pointer"
      ref={emblaRef}
    >
      <div className="flex">
        {movies.map((movie, index) => (
          <div key={movie.id} className="flex-[0_0_100%] min-w-0 relative">
            <Image
              src={getImagePath(movie.backdrop_path, true)}
              alt={movie.title}
              width={1280}
              height={720}
              className="w-full h-auto"
              // The first slide is the largest image above the fold.
              priority={index === 0}
            />

            <div className="hidden lg:inline absolute mt-0 top-0 pt-40 xl:pt-52 left-0 lg:mt-40 bg-transparent z-20 h-full w-full bg-gradient-to-r from-gray-900/90 via-transparent to-transparent p-10 space-y-5 text-white ">
              <h2 className="text-5xl font-bold max-w-xl z-50">
                {movie.title}
              </h2>
              <p className="max-w-xl line-clamp-3">{movie.overview}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-gray-200/0 via-gray-900/25 to-gray-300 dark:to-[#1A1C29]" />
    </div>
  );
}

export default CarouselBanner;
