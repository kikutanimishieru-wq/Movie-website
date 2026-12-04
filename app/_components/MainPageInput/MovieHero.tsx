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
    <div className="relative mt-3 h-124 w-full max-w-7xl mx-auto overflow-hidden rounded-lg bg-neutral-900">
      <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} className="absolute object-cover min-h-full min-w-screen inset-0 opacity-90 bg-linear-90" />

      <div className="absolute inset-0 bg-linear-to-t from-neutral-950/95 via-transparent to-transparent"></div>

      <div className="relative mx-auto max-w-3xl mt-18 ">
        <div className="mb-6 flex items-center gap-2">
          <span className="h-0.5 w-8 bg-red-800 " ></span>
          <span className="text-xs font-bold">FEATURED SCREENING</span>
        </div>
        <h1 className="font-black text-5xl max-w-2xl">{movie.title}</h1>

        <div className="flex gap-3 mt-5 items-center">
          <Star className="text-sm" />
          <h2 className="font-semibold text-white">{movie.vote_average}</h2>
          <h2>|</h2>
          <h2 className="text-sm">{GenreMatch.join(" ")}</h2>
        </div>

        <p className="text-sm mt-5">{movie.overview}</p>

        <div className="flex gap-3 mt-8">
         
          <Link href={`/movies/${movie.id}`}
            
            className=" h-11 w-40 rounded-lg bg-red-900 text-white hover:bg-red-800 flex justify-center items-center" >
     
            Get tickets
          </Link>

          <Button type="button" className="h-11 w-40 rounded-lg bg-white text-neutral-900 hover:bg-neutral-200">
            Browse lineup
          </Button>
        </div>
      </div>
    </div>
  );
};
