import { Input } from "@base-ui/react";

import { Search } from "lucide-react";

type SearchingProps = {
  value: string;
  onSearchChange: (value: string) => void;
  MovieCount: number
};

export const Searching = ({ value, onSearchChange, MovieCount }: SearchingProps) => {
  return (
    <div className="flex flex-wrap items-start justify-between gap-5 px-5 pt-12 md:px-8">
      <div className="flex items-baseline gap-2.5">
        <p className="text-3xl font-bold">Now showing</p>
        <p className="text-sm text-muted-foreground">{MovieCount }</p>
      </div>

      <div className="relative w-full md:w-72">
        <Search className="absolute top-3.5 left-3 size-4 text-muted-foreground" />
        <Input placeholder="Find your next movie..." type="text" value={value} onChange={(event) => onSearchChange(event.target.value)} className="h-11 w-full rounded-3xl border border-stone-300 pr-4 pl-10 text-sm dark:border-neutral-600" />
      </div>
    </div>
  );
};
