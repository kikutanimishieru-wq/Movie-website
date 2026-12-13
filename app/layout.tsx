import { ThemeProvider } from "next-themes";
import type { PropsWithChildren, ReactNode } from "react";
import "./globals.css";
import "tailwindcss";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Header } from "./_components/MainPageInput/Header";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export default function Layout({ children }: PropsWithChildren) {
  return (
    <html suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body>
   
       <ThemeProvider attribute="class" defaultTheme="dark">
        <Header /> 
        {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
