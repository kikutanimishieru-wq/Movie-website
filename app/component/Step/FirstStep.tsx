import React from "react";
import { Header } from "../FirstStepInput/Header";
import { HallFilter } from "../FirstStepInput/HallFilter";
import { MovieCard } from "../FirstStepInput/MovieCard";
import { Searching } from "../FirstStepInput/Searching";
import { MovieFeed } from "../FirstStepInput/MovieFeed";
import { getNowPlayingMovies } from "@/libs/tmdb";
import { error } from "console";


type FirstStepProps = {
  movies: Movie[];
  onMovieSelect: () => void;
};

export const FirstStep =  ({ movies, onMovieSelect }: FirstStepProps) => {

  
  return (
    <div>
      <Header />
      <MovieCard />
  
      <HallFilter />
      <MovieFeed MovieFeed2={movies} onMovieSelect={onMovieSelect} />
    </div>
  );
};
