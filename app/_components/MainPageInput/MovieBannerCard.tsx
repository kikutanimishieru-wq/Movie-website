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
    <div className="mt-10 relative flex h-[445.3px] w-[227.19px] flex-col overflow-hidden rounded-4xl border-2 border-[#D6D3D1] bg-[#171717] text-left text-white">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="object-cover relative " />

      <Badge className="absolute left-3 top-3 bg-[#171717] text-white flex items-center justify-center ">{`Hall ${movie.hall}`}</Badge>
      
        <Badge className="absolute flex bottom-30 left-3 rounded-md bg-[#171717] gap-1.5 ">
          <Star className="text-sm text-white" />
          <h2 className="font-semibold text-white">{movie.vote_average}</h2>
        </Badge>  


      <span className="mx-3 mt-3 text-base font-semibold">{movie.title}</span>
      <span className="mx-3 mb-3 mt-1 text-xs">{GenreMatch.join(" ")}</span>
        
      <span className="mx-3 mt-auto text-xs text-[#A1A1A1]">Daily · {movie.time }</span>
    
      
    </div>
  </Link>
  );
};
