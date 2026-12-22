"use client";

import { Button } from "@base-ui/react";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useZxing } from "react-zxing";
import { ArrowLeft, CircleCheck, CircleX, RotateCcw, ScanLine } from "lucide-react";
import Link from "next/link";

export default function ScanPage() {


  const [active, setActive] = useState(false);
  const [error, setError] = useState("");

  const handled = useRef(false);


  const [bookingId, setBookingId] = useState("");
  const { push } = useRouter();
  const { ref } = useZxing({
    formats: ["qr_code"],
    paused: !active,

   onDecodeResult(result) {
    if (handled.current) return;

    try {
      const url = new URL(
        result.rawValue,
        window.location.origin
      );

      const isValidTicket =
        url.origin === window.location.origin &&
        /^\/ticket\/[a-f0-9-]{36}$/i.test(
          url.pathname
        );

      if (!isValidTicket) {
        setError("Invalid cinema ticket QR");
        return;
      }

      handled.current = true;

      setActive(false);
      setError("");

      push(`${url.pathname}?qr=1`);   

    } catch {
      setError("Invalid QR code");
    }
  },

  onError() {
    setError("Unable to access camera");
    setActive(false);
  },
});

const startScanner = () => {
  if (!window.isSecureContext) {
    setError("Camera requires HTTPS");
    return;
  }

  handled.current = false;
  setError("");
  setActive(true);
};
  
  return (
    <div className="mx-auto max-w-lg px-5 py-12">
      <div className="mt-8 space-y-2">
        <h1 className="text-xs font-bold tracking-tight">CINEMA ENTRANCE</h1>

        <h1 className="text-3xl font-bold tracking-tight">Scan. Check. Enjoy.</h1>

        <p className="text-sm text-muted-foreground">Scan a guest’s ticket to view their booking. Staff PIN is required to check in.</p>
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border bg-card">
        <div className="relative aspect-square overflow-hidden bg-black">
          <video ref={ref} muted playsInline className="size-full object-cover" />

          {!bookingId && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative aspect-square w-3/5 rounded-2xl shadow-[0_0_0_9999px_rgba(0,0,0,0.5)]">
                <div className="absolute left-0 top-0 size-10 rounded-tl-2xl border-l-4 border-t-4 border-white" />

                <div className="absolute right-0 top-0 size-10 rounded-tr-2xl border-r-4 border-t-4 border-white" />

                <div className="absolute bottom-0 left-0 size-10 rounded-bl-2xl border-b-4 border-l-4 border-white" />

                <div className="absolute bottom-0 right-0 size-10 rounded-br-2xl border-b-4 border-r-4 border-white" />

                {active && (
                  <div className="absolute inset-x-2 top-1/2 h-0.5 animate-pulse bg-red-500" />
                )}
                </div>
            </div>
          )}

          {bookingId && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-neutral-950">
              <p className="animate-pulse text-white">Checking ticket...</p>

              <>
                <CircleCheck className="size-16 text-green-500" />

                <h2 className="text-2xl font-bold text-green-500">Booking found</h2>
              </>

              <>
                <CircleX className="size-16 text-red-500" />

                <h2 className="text-2xl font-bold text-red-500">Booking not found</h2>
              </>
            </div>
          )}
        </div>

        <div className="space-y-4 p-6">
          {!bookingId && (
            <div className="flex items-center justify-center gap-2">
              <ScanLine className="size-5" />

              <p className="text-sm text-muted-foreground">
                {active
                  ? "Looking for a QR code..."
                  : "Start camera to scan a ticket"}
              </p>
            </div>
          )}

          <p className="text-center text-sm text-red-500"></p>

          <Button className="h-12 w-full rounded-xl"
          onClick={startScanner}>
            <RotateCcw className="size-4" />
            {active ? "Scan again" : "Start camera"}
          </Button>

          {error && (
          <p className="text-sm text-red-500">
            {error}
          </p>
        )}
        </div>
      </div>
    </div>
  );
}
