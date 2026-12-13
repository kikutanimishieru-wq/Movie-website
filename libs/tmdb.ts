import { cache } from "react";
import { hallIds, SHOWTIMES } from "@/app/_constant/hall";

const fetchMovieData = (path: string, params = new URLSearchParams()) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("Set API_KEY to your TMDB API key.");
  }

  params.set("api_key", apiKey);
  return fetch(`https://api.themoviedb.org/3/movie/${path}?${params}`, { next: { revalidate: 3600 } });
};

const readMovieData = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    throw new Error(`TMDB request failed with HTTP ${response.status}.`);
  }

  return response.json();
};

export const requestMovieData = async <T>(path: string): Promise<T> =>
  readMovieData<T>(await fetchMovieData(path));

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
  const response = await fetchMovieData(
    String(movieId),
    new URLSearchParams({ append_to_response: "videos,credits" }),
  );

  return response.status === 404 ? null : readMovieData<Movie>(response);
});
