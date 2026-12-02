import { Button } from "@base-ui/react";
import React from "react";
import { GENRES } from "@/app/constant/hall";

type MoviesProps = {
  movie: Movie;
  onClick: () => void;
};
// const [query, setQuery] = useState("");
// const search= query.trim().toLowerCase()

export const MovieBannerCard = ({ movie, onClick }: MoviesProps) => {
  const GenreMatch = movie.genre_ids.map((id) => GENRES[id]);

  return (
    <div className="w-[227.19px] h-[445.3px] rounded-4xl border border-2 border-[#D6D3D1] flex flex-col overflow-hidden bg-[#171717] mt-10">
      <div></div>
      <button type="button" onClick={onClick}></button>
      <p className="mx-3 mt-3  text-base font-semibold ">{movie.title}</p>
      <p className="mx-3 mb-3 mt-1 text-xs ">{GenreMatch.join(" ")}</p>

      <p className="text-[#A1A1A1] mx-3 mt-auto flex items-center gap-1.5 text-xs">
        Daily · 10:00
      </p>
    </div>
  );
};
