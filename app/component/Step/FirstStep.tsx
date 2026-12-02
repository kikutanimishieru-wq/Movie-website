import React, { useState } from "react";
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
  onMovieGuide:()=> void
};

export const FirstStep =  ({ movies, onMovieSelect,   onMovieGuide }: FirstStepProps) => {
const [showMovieFeed, setShowMovieFeed] = useState(false);
  
  return (
    <div>
      <Header />
      <MovieCard onClick={onMovieSelect}  Shift={ () => setShowMovieFeed(true)} />
  
      <HallFilter />

       {showMovieFeed && (
      <MovieFeed MovieFeed2={movies} onMovieSelect={onMovieSelect} />
       )}
      </div>
  );
};
