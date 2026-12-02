"use client";

import { useState } from "react";
import { FirstStep } from "./FirstStep";
import { SecondStep } from "./SecondStep";

type StepperProps = {
  movies: Movie[];
};

export const Stepper = ({ movies }: StepperProps) => {
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  const selectedMovie = movies.find((movie) => movie.id === selectedMovieId);

  if (!selectedMovie) {
    return (
      <FirstStep
        movies={movies}
        onMovieSelect={setSelectedMovieId}
      />
    );
  }

  return (
    <div>
      <button type="button" onClick={() => setSelectedMovieId(null)}>
        Back
      </button>
      <SecondStep movie={selectedMovie} />
    </div>
  );
};