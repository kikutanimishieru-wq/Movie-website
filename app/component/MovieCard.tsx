import { Button } from "@base-ui/react";
import Image from "next/image";
import poster from "./poster.webp";

export const MovieCard = () => {
  return (
    <div className="relative mx-auto mt-3 h-124 w-full max-w-7xl overflow-hidden rounded-lg bg-neutral-900">
      <Image
        src={poster}
        alt=""
        fill

        className="object-cover absolute inset-0  max-w-7xl h-152"
      />

      <div className="relative z-10 flex h-full flex-wrap content-end gap-3 p-6">
        <Button
          type="button"
          className="h-11 w-40 rounded-lg bg-red-900 text-white hover:bg-red-800"
        >
          Get tickets
        </Button>

        <Button
          type="button"
          className="h-11 w-40 rounded-lg bg-white text-neutral-900 hover:bg-neutral-200"
        >
          Browse lineup
        </Button>
      </div>
    </div>
  );
};