import { Button } from "@base-ui/react";
import React from "react";
import { GENRES } from "@/app/_constant/hall";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import Link  from "next/link"



type MoviesProps = {
  movie: Movie;
};

export const MovieBannerCard = ({ movie }: MoviesProps) => {
  const GenreMatch = movie.genre_ids.map((id) => GENRES[id]);

  return (
   <Link href={`/movies/${movie.id}`}>
    <div className="relative grid grid-cols-1 grid-rows-[auto_auto_auto_auto] overflow-hidden rounded-2xl border border-stone-300 bg-white dark:border-neutral-600 dark:bg-neutral-900">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="col-start-1 row-start-1 aspect-2/3 w-full rounded-2xl object-cover" />

      <Badge className="absolute top-4 left-3 rounded-xl border-white/20 bg-black/50 px-2.5 py-1 text-white">{`Hall ${movie.hall}`}</Badge>
      
        <Badge className="z-10 col-start-1 row-start-1 mb-4 ml-3 gap-1 self-end rounded-md bg-black/60 text-white">
          <Star className="text-sm text-white" />
          <h2 className="text-xs font-normal text-white">{movie.vote_average}</h2>
        </Badge>  


      <span className="mx-3 mt-4 truncate text-base font-semibold">{movie.title}</span>
      <span className="mx-3 mt-1.5 truncate text-xs text-muted-foreground">{GenreMatch.join(" ")}</span>
        
      <span className="mx-3 mt-3 mb-4 text-xs text-muted-foreground">Daily · {movie.time }</span>
    
      
    </div>
  </Link>
  );
};
