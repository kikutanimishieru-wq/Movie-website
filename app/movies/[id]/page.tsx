import { DateAndLocation } from "@/app/_components/MovieDetailPage/DateAndLocation";
import { SeatAndHall } from "@/app/_components/MovieDetailPage/SeatAndHall";
import { GENRES } from "@/app/_constant/hall";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { getMovieDetails, getNowPlayingMovies } from "@/libs/tmdb";
import { ScreenSeat } from "@/app/_components/Seats/ScreenSeat";
import { BookingPanel } from "@/app/_components/MovieDetailPage/BookingPanel";
import WatchTrailer from "./WatchTrailer";
import { time } from "console";





export const generateStaticParams = async () => {
  const movies = await getNowPlayingMovies();

  console.log(movies)
  return movies.map((movie) => ({ id: movie.id.toString() }));
};

const MovieDetailPage = async ({ params }: PageProps<"/movies/[id]">) => {
  const { id } = await params;

  const foundMovie = await getMovieDetails(Number(id));

  if (!foundMovie) {
    notFound;
  }

  const video = foundMovie.videos.results.find((video: { site: string; type: string; }) => video.site === "YouTube" && video.type === "Trailer")
  

  const movies = await getNowPlayingMovies();
    
  const scheduledMovie= movies.find(movie=>movie.id === foundMovie.id)
  


  return (
    <div>
      <div className="relative mx-auto max-w-7xl flex">
        <div className="mt-10 relative  overflow-hidden rounded-xl w-44">
          <img src={`https://image.tmdb.org/t/p/w500${foundMovie.poster_path}`} alt={foundMovie.title} className="object-cover relative " />
        </div>

        <div className="flex flex-col mt-10 ml-3">
          <Badge className="bg-[#171717] text-white flex items-center justify-center ">{`Hall ${foundMovie.hall}`}</Badge>

          <span className=" mt-4 text-4xl font-semibold">{foundMovie.title}</span>

          <div className="flex gap-2 items-center ">
            <Star className="text-sm" />
            <h2 className="font-semibold text-white">{foundMovie.vote_average}</h2>
            <span className="mx-3 mb-3 mt-1 text-xs">{foundMovie.time}</span>
            <span>{foundMovie.runtime}</span>
            <span>{foundMovie.genres.map(({ name }) => name).join("·")}</span>
          </div>

          <span>{foundMovie.overview}</span>

          <span>
            {foundMovie.credits.cast
              .splice(0, 5)
              .map(({ name }) => name)
              .join(" · ")}
          </span>

          <span>      
            {video && <WatchTrailer title={foundMovie.title} VideoId={video.key} />}
          </span>
          
        </div>
      </div>

    
     
      <BookingPanel time= {scheduledMovie?.time}/>
     
    </div>
  );
};

export default MovieDetailPage;
