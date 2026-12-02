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
    <button
      type="button"
      onClick={onClick}
      className="mt-10 flex h-[445.3px] w-[227.19px] flex-col overflow-hidden rounded-4xl border-2 border-[#D6D3D1] bg-[#171717] text-left text-white"
    >
      <span className="mx-3 mt-3 text-base font-semibold">{movie.title}</span>
      <span className="mx-3 mb-3 mt-1 text-xs">{GenreMatch.join(" ")}</span>
      <span className="mx-3 mt-auto text-xs text-[#A1A1A1]">Daily · 10:00</span>
    </button>
  );
};
