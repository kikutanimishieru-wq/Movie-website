import { Button } from "@base-ui/react";
import { type MouseEvent } from "react";
import { GENRES } from "@/app/_constant/hall";
import { SearchAlertIcon, Star } from "lucide-react";
import Link from "next/link";

type MoviesCardProps = {
  movie: Movie;
};

export const MovieHero = ({ movie }: MoviesCardProps) => {
  const GenreMatch = movie.genre_ids.map((id) => GENRES[id]);
  return (
    <div className="relative overflow-hidden bg-neutral-900 px-6 pt-14 pb-12 text-white md:rounded-3xl md:px-12 md:pt-31 md:pb-16 xl:px-16">
      <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} className="absolute inset-0 size-full object-cover" />

      <div className="absolute inset-0 bg-black/40 bg-linear-to-r from-black/55 to-transparent"></div>

      <div className="relative max-w-3xl">
        <div className="mb-6 flex items-center gap-2">
          <span className="h-0.5 w-8 bg-red-800 " ></span>
          <span className="text-xs font-bold">FEATURED SCREENING</span>
        </div>
        <h1 className="text-5xl font-black wrap-anywhere md:text-7xl">{movie.title}</h1>

        <div className="flex gap-3 mt-5 items-center">
          <Star className="size-4" />
          <h2 className="font-semibold text-white">{movie.vote_average}</h2>
          <h2>|</h2>
          <h2 className="text-sm text-zinc-300">{GenreMatch.join(" ")}</h2>
        </div>

        <p className="mt-5 max-w-lg text-sm text-zinc-300">{movie.overview}</p>

        <div className="mt-8 flex flex-wrap gap-3">
         
          <Link href={`/movies/${movie.id}`}
            
            className="flex items-center justify-center rounded-xl border border-black bg-[#82181A] px-7.5 py-4 text-sm font-medium hover:bg-[#490d0e]" >
     
            Get tickets
          </Link>


          <Link href="#now-showing">
            <Button type="button" className="rounded-xl border border-white/20 px-3 py-4 text-sm font-medium hover:bg-white/10">
                Browse lineup
              
              </Button>
             </Link>
        </div>
      </div>
    </div>
  );
};
