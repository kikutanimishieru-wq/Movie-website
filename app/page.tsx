import { getNowPlayingMovies, getMovieDetails  } from "@/libs/tmdb";
import { MainPage } from "@/app/_components/Step/MainPage";

export default async function Page() {
  const movies = await getNowPlayingMovies();

  console.log(movies);


  return <MainPage movies={movies} />;
}
