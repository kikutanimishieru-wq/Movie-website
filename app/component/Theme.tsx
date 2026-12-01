"use client";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export const ThemeChanger = () => {
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  return (
    <div>
      <button type="button" onClick={() => setTheme(isDark ? "light" : "dark")} className="size-5 shrink-0">
        <MoonIcon className="hidden dark:block" />
        <SunIcon className="dark:hidden" />
      </button>
    </div>
  );
};
