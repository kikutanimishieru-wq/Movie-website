"use client";

import { useState } from "react";
import { HallFilter } from "../MainPageInput/HallFilter";
import { Searching } from "../MainPageInput/Searching";
import { MovieFeed } from "../MainPageInput/MovieFeed";
import { MovieHero } from "../MainPageInput/MovieHero";

type MainPageProps = {
  movies: Movie[];
};

export const MainPage = ({ movies }: MainPageProps) => {
  const [filter, setFilter] = useState("All Hall");
  const [searchTerm, setSearchTerm] = useState("");

  const SearchMovie = searchTerm.trim().toLowerCase();

  const filteredMovies = movies?.filter((movie) => {
    return (filter === "All Hall" || `Hall ${movie.hall}` === filter) && movie.title.toLowerCase().includes(SearchMovie);
  });

  const movieCount = filteredMovies?.length;

  return (
    <div className="pb-20 xl:mx-20">
      {movies[0] && <MovieHero movie={movies[0]} />}
      <Searching value={searchTerm} onSearchChange={setSearchTerm} MovieCount= {movieCount} />
      <HallFilter onCategoryChange={setFilter} selectedCategory={filter} />
      
      <MovieFeed MovieFeed2={filteredMovies} />
    </div>
  );
};
