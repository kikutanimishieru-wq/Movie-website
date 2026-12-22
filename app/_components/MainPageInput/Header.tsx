"use client"

import React from "react";
import { ScanLine, Moon } from "lucide-react";
import { ThemeChanger } from "@/app/_components/Theme";
import { Clapperboard } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import path from "path";
import { usePathname } from "next/navigation";
export const Header = () => {


  const path = usePathname()
  
  return (
    <div className="sticky top-0 z-50 flex h-16.25 items-center justify-between bg-background px-5 xl:mx-20 gap-10">
      <div className="flex items-center gap-2">
        <div className="rounded-xl bg-[#9F0712] p-2">
          <Clapperboard className="size-6 text-white" />
        </div>

        <p className="text-2xl font-black  text-[#171717] dark:text-white">Box Office</p>
      </div>

      <div className="flex items-center gap-5">
        
        <Link href="/"
          className={cn("hidden text-sm sm:block", path === "/" ? "text-primary dark:text-stone-200" : "text-muted-foreground")}>
            Now showing
        </Link>
        <Link href={"/scan"}>

          <ScanLine className="size-9 rounded-lg border border-current p-2" />
          
        </Link>

        <ThemeChanger />
      </div>
    </div>
  );
};
