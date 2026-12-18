import { MovieBannerCard } from "./MovieBannerCard";
import { GENRES } from "@/app/_constant/hall";

type MovieFeedProps = {
  MovieFeed2: Movie[];
};

export const MovieFeed = ({ MovieFeed2 }: MovieFeedProps) => {
  return (
    <div className="px-5 md:px-8">
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 [&>a]:min-w-0">
        {MovieFeed2.map((movie) => (
          <MovieBannerCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};
