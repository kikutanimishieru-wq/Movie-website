import { Input } from "@base-ui/react";

import { Search } from "lucide-react";

type SearchingProps = {
  value: string;
  onSearchChange: (value: string) => void;
  MovieCount: number
};

export const Searching = ({ value, onSearchChange, MovieCount }: SearchingProps) => {
  return (
    <div className="flex justify-between mb-8 mt-8 max-w-7xl mx-auto ">
      <div className="flex gap-3.5">
        <p className="text-4xl text-[#171717] dark:text-white">Now showing</p>
        <p className="text-sm font-normal">{MovieCount }</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3.5 top-3 size-4" />
        <Input placeholder="Find your next movie..." type="text" value={value} onChange={(event) => onSearchChange(event.target.value)} className="px-10 w-full h-10 min-w-0 border border-input rounded-2xl" />
      </div>
    </div>
  );
};
