type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};

type Movie = {
  time?: string;
  hall?: import("@/app/_constant/hall").HallId;
  vote_average: number;
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  title: string;
  credits: {
    cast: {
      name:string
    }[];
  };
  runtime: number;
  genres: {
      name:string
  }[];
  videos:{
    results: {
      key: string;
      site: string;
      type: string
    }[]
  };
  overview: string;
  poster_path: string;
  release_date: string;
};
