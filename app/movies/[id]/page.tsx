import { DateAndLocation } from "@/app/_components/MovieDetailPage/DateAndLocation";
import { SeatAndHall } from "@/app/_components/MovieDetailPage/SeatAndHall";
import { GENRES } from "@/app/_constant/hall";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { getMovieDetails, getNowPlayingMovies } from "@/libs/tmdb";
import { ScreenSeat } from "@/app/_components/Seats/ScreenSeat";
import {BookingPanel} from "@/app/_components/MovieDetailPage/BookingPanel"

export const generateStaticParams = async () => {
  const movies = await getNowPlayingMovies();
  return movies.map((movie) => ({ id: movie.id.toString() }));
};

const MovieDetailPage = async ({ params }: PageProps<"/movies/[id]">) => {
  const { id } = await params;

  const foundMovie = await getMovieDetails(Number(id));
  
  const catalogMovie= await getBookableMovie(id)
  const movie = await getMovie(catalogMovie.id)



  if (!foundMovie) {
    notFound;
  }

  return (
    <div>
      <div className="relative mx-auto max-w-7xl flex">
        <div className="mt-10 relative  overflow-hidden rounded-xl w-44">
          <img src={`https://image.tmdb.org/t/p/w500${foundMovie.poster_path}`} alt={foundMovie.title}
            className="object-cover relative " />
          
        </div>

        <div className="flex flex-col">
         <Badge className="bg-[#171717] text-white flex items-center justify-center ">{`Hall ${foundMovie.hall}`}</Badge>
       

          <span className=" mt-4 text-4xl font-semibold">{foundMovie.title}</span>

          <div className="flex gap-2 items-center ">
            <Star className="text-sm" />
             <h2 className="font-semibold text-white">{foundMovie.vote_average}</h2>
            <span className="mx-3 mb-3 mt-1 text-xs">{foundMovie.time}</span>
            
            <span>{foundMovie.overview}</span>
            <span>{ foundMovie.character}</span>
            <span className="mx-3 mt-auto text-xs text-[#A1A1A1]">Daily · 10:00</span>

          </div>

  
       
      
        </div>
       
      </div>
        
      <DateAndLocation />
      <SeatAndHall />
      <BookingPanel
        key={catalogMovie.id}
        movieId={catalogMovie.id}
        title={catalogMovie.title}
        poster={catalogMovie.poster_path}
        hall={catalogMovie.hall}
        dailyTime= {catalogMovie.time}
      
      
      />
      <ScreenSeat/>
    </div>

  );
};

export default MovieDetailPage;
