import { MovieBannerCard } from "./MovieBannerCard";




export const MovieFeed = () => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[1,2,3,4,5,6].map((id) => (
        <MovieBannerCard key={id}  />
      ))}
    </div>
  );
};