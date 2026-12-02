import React from "react";
import { Header } from "../FirstStepInput/Header";
import { HallFilter } from "../FirstStepInput/HallFilter";
import { MovieCard } from "../FirstStepInput/MovieCard";
import { Searching } from "../FirstStepInput/Searching";
import { MovieFeed } from "../FirstStepInput/MovieFeed";
import { getNowPlayingMovies } from "@/libs/tmdb";
import { error } from "console";
export const FirstStep = async () => {
  const movies = await getNowPlayingMovies();

  return (
    <div>
      <Header />
      <MovieCard />
      <Searching />
      <HallFilter />
      <MovieFeed MovieFeed2={movies} />
    </div>
  );
};
