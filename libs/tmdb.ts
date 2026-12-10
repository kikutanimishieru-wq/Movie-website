import { cache } from "react";
import { hallIds, SHOWTIMES } from "@/app/_constant/hall";

export const requestMovieData = async <T>(path: string): Promise<T> => {
  try {
    const apiKey = process.env.API_KEY;
    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`, { next: { revalidate: 3600 } });
    const result = await response.json();
    return result;
  } catch (error) {
    console.log(error);
  }
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

  return movies.results.map((movie, index) => ({
    ...movie,
    ...getSlot(index),
  }));
});

export const getMovieDetails = cache(async (movieId: number) => {
  try {
    const apiKey = process.env.API_KEY;
    const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}&append_to_response=videos,credits`, { next: { revalidate: 3600 } });
    const result = await response.json();
    return result as Movie;
  } catch (error) {
    console.log(error);
  }
});
