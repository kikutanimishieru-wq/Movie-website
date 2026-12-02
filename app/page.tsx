import { getNowPlayingMovies } from "@/libs/tmdb";
import { Stepper } from "./component/Step/Stepper";

export default async function Page() {
  const movies = await getNowPlayingMovies();

  return <Stepper movies={movies} />;
}