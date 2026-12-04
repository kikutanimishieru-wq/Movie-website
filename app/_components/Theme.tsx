"use client";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export const ThemeChanger = () => {
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";
  
  const handleThemeChange = () => 
     setTheme(isDark ? "light" : "dark")
  

  return (
    <div>
      <button type="button"
        onClick={handleThemeChange}
        className="size-5 shrink-0">
        <MoonIcon className="hidden dark:block" />
        <SunIcon className="dark:hidden" />
      </button>
    </div>
  );
};
