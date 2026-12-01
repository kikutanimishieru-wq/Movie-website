import { ThemeProvider } from "next-themes";
import type { PropsWithChildren, ReactNode } from "react";
import "./globals.css";
import "tailwindcss";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function Layout({ children }: PropsWithChildren) {
  return (
    <html suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <head />
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
