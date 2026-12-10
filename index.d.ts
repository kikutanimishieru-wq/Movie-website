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
  hall: ReactNode;
  vote_average: ReactNode;
  adult: false;
  backdrop_path: string;
  genre_ids: [];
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
      site: string;
      type: string
    }[]
  };
  overview: string;
  poster_path: string;
  release_date: string;
};
