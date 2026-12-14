import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Clock, Play, Star } from "lucide-react";
import { getMovieDetails, getNowPlayingMovies } from "@/libs/tmdb";
import { BookingPanel } from "@/app/_components/MovieDetailPage/BookingPanel";
import WatchTrailer from "./WatchTrailer";

export const generateStaticParams = async () => {
  const movies = await getNowPlayingMovies();

  return movies.map((movie) => ({ id: movie.id.toString() }));
};

const MovieDetailPage = async ({ params }: PageProps<"/movies/[id]">) => {
  const { id } = await params;

  const movies = await getNowPlayingMovies();
  const scheduledMovie = movies.find((movie) => movie.id === Number(id));

  if (!scheduledMovie) {
    notFound();
  }

  const foundMovie = await getMovieDetails(scheduledMovie.id);
  if (!foundMovie) {
    notFound();
  }

  const video = foundMovie.videos?.results.find((video) => video.site === "YouTube" && video.type === "Trailer");

  return (
    <div>
      <div className="relative mx-auto max-w-7xl flex">
        <div className="mt-10 relative  overflow-hidden rounded-xl w-44">
          <img src={`https://image.tmdb.org/t/p/w500${foundMovie.poster_path}`} alt={foundMovie.title} className="object-cover relative " />
        </div>

        <div className="flex flex-col mt-10 ml-3">
          <Badge className="bg-[#171717] text-white flex items-center justify-center h-5 w-fit
          ">{`Hall ${scheduledMovie.hall}`}</Badge>

          <span className=" mt-4 text-4xl font-semibold">{foundMovie.title}</span>
          
          <div className="flex gap-3 items-center mt-5">
            <Star className="w-3.5 h-3.5" />
            <h2 className="font-semibold text-white text-xs">{foundMovie.vote_average}</h2>
            <span className="">|</span>
            <Clock className="w-3.5 h-3.5"/>

            <span className="font-semibold text-white text-xs">{foundMovie.runtime} {`min`}</span>
            <span className="">|</span>
            <span className="font-semibold text-white text-xs">{foundMovie.genres.map(({ name }) => name).join("·")}</span>
          </div>

          <span className="mt-5 text-sm">{foundMovie.overview}</span>

          <p className="mt-4 text-xs">
           <span className="font-semibold">{`Starring`} </span>



           <span>
                 {foundMovie.credits.cast
              .slice(0, 5)
              .map(({ name }) => name)
              .join(" · ")}
            </span> 
            
            
       
          </p>

          <p className="mt-5 flex shrink-0 items-center rounded-lg">
            
            <span>
              <Play/>
            </span>
            
            
            <span>
            {video && <WatchTrailer title={foundMovie.title} VideoId={video.key} />}

            </span>
            
           
            
            
            </p>
        </div>
      </div>

      <BookingPanel time={scheduledMovie.time} hall={scheduledMovie.hall} title={scheduledMovie.title}   movieId= {scheduledMovie.id} />
    </div>
  );
};

export default MovieDetailPage;
