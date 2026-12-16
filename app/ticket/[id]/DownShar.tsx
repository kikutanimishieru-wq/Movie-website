"use client";

import { Button } from "@/components/ui/button";
import { Download, Film, Share2 } from "lucide-react";
import { useRef } from "react";
import { toPng } from "html-to-image";
import { RegistrationPayLoad } from "@/app/_constant/hall";
import { QRCodeSVG } from "qrcode.react";
import { url } from "inspector";


type DownShareProps = {
  booking: RegistrationPayLoad & { id: string };
  movie: Movie;
};

export const DownShare = ({ booking, movie }: DownShareProps) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!ticketRef.current) {
      return;
    }
 const handleShare = async () => {
  const url = window.location.href;

if (typeof navigator.share === "function") {
  console.log("Share supported");
} else {
  console.log("Share not supported");
}

    const dataUrl = await toPng(ticketRef.current, { cacheBust: true, pixelRatio: 2 });

    const link = document.createElement("a");

    link.download = "movie-ticket.png";
    link.href = dataUrl;
    console.log(link);
    link.click();
  };
        
    
    const handleShare = async () => {
    const url = window.location.href;

        try {
            if (typeof navigator.share === "function") {
            await navigator.share({
                title: movie.title,
                text: "My cinema ticket",
                url,
            });
            } else {
            await navigator.clipboard.writeText(url);
            alert("Link copied!");
            }
        } catch (error) {
            if (error instanceof Error && error.name === "AbortError") {
                return;
            }

            console.error(error);
}
    };

  return (
      <div className="mx-auto max-w-sm px-4 py-10">
          
      <h1 className="mb-6 text-xl font-semibold">Booking confirmed</h1>

      <div ref={ticketRef} className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 text-white">
        {/* Header */}
        <div className="flex items-center justify-between bg-neutral-200 px-4 py-2 text-neutral-900">
          <div className="flex items-center gap-2">
            <Film className="size-4" />
            <span className="text-sm font-semibold">Box Office</span>
          </div>

          <span className="font-mono text-xs">ADMIT {booking.selectedSeat.length}</span>
        </div>

        {/* Movie information */}
        <div className="flex items-center gap-4 p-4">
          <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="h-30 w-20 shrink-0 rounded-md border border-neutral-700 object-cover" />

          <div>
            <h2 className="text-lg font-semibold">{movie.title}</h2>

            <p className="mt-2 text-sm text-neutral-400">{booking.selectedDate}</p>
          </div>
        </div>

        {/* Seat information */}
        <div className="flex gap-6 border-t border-neutral-800 px-4 py-3">
          <div>
            <p className="text-xs text-neutral-400">Showtime</p>
            <p className="mt-1 text-lg font-semibold">{booking.time}</p>
          </div>

          <div>
            <p className="text-xs text-neutral-400">Hall</p>
            <p className="mt-1 text-lg font-semibold">{booking.hall}</p>
          </div>

          <div>
            <p className="text-xs text-neutral-400">Seats</p>

            <div className="mt-1 flex flex-wrap gap-1">
              {booking.selectedSeat.map((seat: string) => (
                <span key={seat} className="rounded-md border border-neutral-700 bg-neutral-800 px-2 py-1 font-mono text-sm">
                  {seat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Customer information */}
        <div className="border-t border-dashed border-neutral-700 bg-neutral-800/50 p-4">
          <p className="text-xs text-neutral-400">Ticket holder</p>

          <p className="mt-1 font-semibold">{booking.fullName}</p>

          <p className="text-sm text-neutral-400">••••••{booking.phoneNumber.slice(-2)}</p>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <span>Total</span>
            <span className="font-bold">₮ {booking.totalPrice.toLocaleString("en-US")}</span>
          </div>

          <p className="mt-2 break-all font-mono text-xs text-neutral-400">{booking.id}</p>

          {/* QR Code */}
          <div className="mt-4 flex flex-col items-center border-t border-neutral-700 pt-3">
            <div className="flex size-40 items-center justify-center bg-white">
              <span className="text-black">
                <QRCodeSVG value={`/ticket/${booking.id}?qr=1`} size={140} />
              </span>
            </div>

            <p className="mt-2 text-xs">Scan at the entrance</p>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Save your ticket before you leave.</p>
      <p className="mt-2 text-sm leading-relaxed">Download it or take a screenshot with the QR code visible</p>

      <div className="flex w-full items-center gap-3">
        <Button onClick={handleDownload} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-neutral-300 text-sm font-medium text-neutral-900 hover:bg-neutral-200 mt-4">
          <Download className="size-4" />
          Download ticket
        </Button>

              <Button
                onClick={handleShare}
                  variant="outline" className="flex h-12 items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-4 text-sm font-medium text-white hover:bg-neutral-800 mt-4">
          <Share2 className="size-4" />
          Share
              </Button>
              
        
      </div>
    </div>
  );
}
