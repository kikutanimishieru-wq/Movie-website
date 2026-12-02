import { cache } from "react";
import { log } from "console";

export const requestMovie = async (path: string) => {
  try {
    const apiKey = process.env.API_KEY;
    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`, { next: { revalidate: 3600 } });

    const result = await response.json();
    return result;
  } catch (error) {
    console.log(error);
  }
};

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovie("now_playing");

  return movies.results;
});
