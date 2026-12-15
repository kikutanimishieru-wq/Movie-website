import React from "react";
import { ScanLine, Moon } from "lucide-react";
import { ThemeChanger } from "@/app/_components/Theme";
import { Clapperboard } from "lucide-react";
import Link from "next/link";
export const Header = () => {
  return (
    <div className="sticky top-0 z-50 flex justify-between items-center   px-5  h-18 bg-[white] dark:bg-[#171717]">
      <div className="flex gap-5 items-center ml-5">
        <div className=" size-9.5  dark:bg-[white] bg-[#171717] flex items-center justify-center rounded-lg   ">
          <Clapperboard className="size-5.5 shrink-0 dark:text-[#171717] text-white" />
        </div>

        <p className="text-2xl font-black  text-[#171717] dark:text-white">Box Office</p>
      </div>

      <div className=" flex gap-6 items-center">
        <p className="text-[#171717] dark:text-white text-[14px]">Now Showing</p>
       
        <Link href={"/scan"}>

          <ScanLine className="size-5 shrink-0 text-[#171717] dark:text-white" />
          
        </Link>

        <ThemeChanger />
      </div>
    </div>
  );
};
