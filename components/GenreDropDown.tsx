import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getGenres } from "@/lib/getMovies";

async function GenreDropDown() {
  const genres = await getGenres();

  if (genres.length === 0) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="text-white flex items-center justify-center">
        Genre <ChevronDown className="ml-1" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Select a genre</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {genres.map((genre) => (
          <DropdownMenuItem key={genre.id} asChild>
            <Link href={`/genre/${genre.id}`} prefetch={false}>
              {genre.name}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default GenreDropDown;
