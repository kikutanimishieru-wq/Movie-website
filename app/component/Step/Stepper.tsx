"use client";

import { useState } from "react";
import { FirstStep } from "./FirstStep";
import { SecondStep } from "./SecondStep";

type StepperProps = {
  movies: Movie[];
};

export const Stepper = ({ movies }: StepperProps) => {
  const [step, setStep] = useState<1 | 2>(1);

  if (step === 1) {
    return (
      <FirstStep
        movies={movies}
        onMovieSelect={() => setStep(2)}
      />
    );
  }

  return (
    <div>
      <button type="button" onClick={() => setStep(1)}>
        Back
      </button>
      <SecondStep />
    </div>
  );
};