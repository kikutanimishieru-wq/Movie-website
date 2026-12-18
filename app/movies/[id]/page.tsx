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
    <div className="xl:mx-20">
      <div className="flex items-end gap-10 bg-linear-to-r from-black to-zinc-800 px-5 pt-22 pb-10 text-white md:rounded-3xl md:px-8 xl:px-16">
        <div className="hidden h-66 w-44 shrink-0 overflow-hidden rounded-xl md:block">
          <img src={`https://image.tmdb.org/t/p/w500${foundMovie.poster_path}`} alt={foundMovie.title} className="size-full object-cover" />
        </div>

        <div className="flex min-w-0 flex-col">
          <Badge className="bg-[#171717] text-white flex items-center justify-center h-5 w-fit
          ">{`Hall ${scheduledMovie.hall}`}</Badge>

          <span className="mt-6 text-5xl font-black wrap-anywhere md:text-7xl">{foundMovie.title}</span>
          
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Star className="w-3.5 h-3.5" />
            <h2 className="font-semibold text-white text-xs">{foundMovie.vote_average}</h2>
            <span className="">|</span>
            <Clock className="w-3.5 h-3.5"/>

            <span className="text-xs font-semibold">{foundMovie.runtime} {`min`}</span>
            <span className="text-zinc-500">|</span>
            <span className="text-sm text-zinc-300">{foundMovie.genres.map(({ name }) => name).join("·")}</span>
          </div>

          <span className="mt-5 max-w-[488px] text-sm text-zinc-300">{foundMovie.overview}</span>

          <p className="mt-8 max-w-lg text-xs text-zinc-400">
           <span className="font-semibold text-zinc-200">{`Starring`} </span>



           <span>
                 {foundMovie.credits.cast
              .slice(0, 5)
              .map(({ name }) => name)
              .join(" · ")}
            </span> 
            
            
       
          </p>

          <p className="mt-4 flex w-fit items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-2.5 py-2 text-sm">
            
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
