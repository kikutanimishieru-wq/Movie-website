import React from "react";
import { ScanLine, Moon } from "lucide-react";
import { ThemeChanger } from "@/app/_components/Theme";
import { Clapperboard } from "lucide-react";
import Link from "next/link";
export const Header = () => {
  return (
    <div className="sticky top-0 z-50 flex h-[65px] items-center justify-between bg-background px-5 xl:mx-20">
      <div className="flex items-center gap-2">
        <div className="rounded-xl bg-[#9F0712] p-2">
          <Clapperboard className="size-6 text-white" />
        </div>

        <p className="text-2xl font-black  text-[#171717] dark:text-white">Box Office</p>
      </div>

      <div className="flex items-center gap-1">
        
        
       <Link
            href="/"
            className="mr-2 hidden text-sm text-muted-foreground md:block"
          >
            Now Showing
          </Link>
        <Link href={"/scan"}>

          <ScanLine className="size-9 rounded-lg border border-current p-2" />
          
        </Link>

        <ThemeChanger />
      </div>
    </div>
  );
};
