import React from "react";
import { ScanLine, Moon } from "lucide-react";
import { ThemeChanger } from "@/app/component/Theme";
import { Clapperboard } from "lucide-react";
export const Header = () => {
  return (
    <div className="sticky top-0 z-50 flex justify-between items-center gap-3  px-5 mx-auto h-18 bg-[white] dark:bg-[#171717]">
      <div className="flex gap-5 items-center ml-5">
        <div className=" size-9.5  dark:bg-[white] bg-[#171717] flex items-center justify-center rounded-lg   ">
            <Clapperboard
                className="size-5.5 shrink-0 dark:text-[#171717] text-white" />
        </div>

        <p className="text-2xl font-black  text-[#171717] dark:text-white">Box Office</p>
      </div>

      <div className=" flex gap-4 items-center">
        <p className="text-[#171717] dark:text-white text-[14px]">Now Showing</p>
        <ScanLine className="size-5 shrink-0 text-[#171717] dark:text-white" />
        <ThemeChanger />
      </div>
    </div>
  );
};
