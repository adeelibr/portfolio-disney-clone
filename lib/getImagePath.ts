// Images are served straight from TMDB (images.unoptimized), so pick a TMDB
// size close to the slot: "original" backdrops are ~1 MB each, w1280 ~130 KB.
function getImagePath(path?: string | null, fullSize?: boolean) {
  if (!path) return "/placeholder.jpg";

  const size = fullSize ? "w1280" : "w500";
  const file = path.startsWith("/") ? path : `/${path}`;
  return `https://image.tmdb.org/t/p/${size}${file}`;
}

export default getImagePath;
