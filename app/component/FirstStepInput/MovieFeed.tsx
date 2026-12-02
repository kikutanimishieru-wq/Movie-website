import { MovieBannerCard } from "./MovieBannerCard";
import { GENRES } from "@/app/constant/hall";
import { MovieCard } from "./MovieCard";
import { SecondStep } from "../Step/SecondStep";

type MovieFeedProps = {
MovieFeed2: Movie[]
onMovieSelect: (movieId:number) => void;


}


export const MovieFeed = ({ MovieFeed2, onMovieSelect, }: MovieFeedProps) => {



  return (
    <div className="max-w-7xl mx-auto">
       <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-5">
     {MovieFeed2.map((movie) => (
         <MovieBannerCard key={movie.id} movie={movie} onClick={() => onMovieSelect(movie.id)}/>

       
         
      ))}
    
    </div>
    </div>
  );
};
