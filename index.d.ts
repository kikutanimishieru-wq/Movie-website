type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};

type Movie = {
  time: ReactNode;
  length: any;
  include(searchTerm: string): unknown;
  hall: ReactNode;
  vote_average: ReactNode;
  GenreMatch: any;
  adult: false;
  backdrop_path: string;
  genre_ids: [];
  id: number;
  title: string;

  overview: string;
  poster_path: string;
  release_date: string;
};
