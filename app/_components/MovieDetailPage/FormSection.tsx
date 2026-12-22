import { HallId } from "@/app/_constant/hall";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { bookingSchema } from "@/lib/bookingSchema";
import { RegistrationPayLoad } from "@/app/_constant/hall";
import { saveValue } from "@/lib/cloud-storage";
import { useRouter } from "next/navigation";
import { DialogContent } from "@/components/ui/dialog";

type SelectionSeatsProps = {
  time: string;
  hall: any;
  selectedDate: string;
  selectedSeat: string[];
  totalPrice: number;
  title: string;
  movieId: number;
};

export const FormSection = ({ time, hall, selectedDate, selectedSeat, totalPrice, title, movieId }: SelectionSeatsProps) => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = bookingSchema.safeParse({ fullName, phoneNumber });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid booking details");
      return;
    }

    setError("");

    const values: RegistrationPayLoad = {
      movieId, title, selectedDate, time, hall,
      selectedSeat, totalPrice, ...result.data
    };
    setIsLoading(true);

    try {
      const bookingId = await saveValue(values);
      console.log("Booking ID:", bookingId);

      router.push(`/ticket/${bookingId}`, {
        scroll: true,
      });
    } catch (error) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to save booking."
          );
        } finally {
          setIsLoading(false);
        }
  };

  return (
<DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] gap-0 overflow-y-auto rounded-4xl border bg-background p-4 text-foreground sm:max-w-lg">
    <div className="pt-2">

      {/* Header */}
      <div className="space-y-2">
        <h2 className="pr-8 text-2xl font-medium">
          You’re almost there.
        </h2>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Add your details to reserve these seats. No payment is
          collected in this learning app.
        </p>
      </div>

      {/* Booking summary */}
      <div className="mt-4 rounded-2xl border p-3">
        <div className="space-y-2">
          <p className="text-base font-semibold">
            {title}
          </p>

          <p className="text-sm text-muted-foreground">
            {selectedDate} · {time} · Hall {hall}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {selectedSeat.map((seat) => (
              <span
                key={seat}
                className="rounded-md border bg-background px-3 py-1 text-xs font-medium"
              >
                {seat}
              </span>
            ))}
          </div>
        </div>

        {/* Total price */}
        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <p className="text-sm text-muted-foreground">
            {selectedSeat.length} tickets
          </p>

          <p className="text-xl font-semibold">
            ₮ {totalPrice.toLocaleString("en-US")}
          </p>
        </div>
      </div>

      {/* Booking form */}
      <form
        className="mt-6 space-y-5"
        onSubmit={handleSubmit}
      >
        {/* Full name */}
        <div className="space-y-2">
          <label
            htmlFor="fullName"
            className="text-sm font-medium"
          >
            Full name
          </label>

          <Input
            id="fullName"
            className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        {/* Phone number */}
        <div className="space-y-2">
          <label
            htmlFor="phoneNumber"
            className="text-sm font-medium"
          >
            Phone number
          </label>

          <Input
            id="phoneNumber"
            type="tel"
            inputMode="numeric"
            className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm placeholder:text-muted-foreground"
            placeholder="99112233"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </div>

        {/* Error message */}
        {error && (
          <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </p>
        )}

        {/* Confirm button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="h-12 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Booking..." : "Confirm booking"}
        </Button>
      </form>

      {/* Footer */}
      <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
        Keep your ticket link private. Your QR code is your entry pass.
      </p>

    </div>
 </DialogContent>
);
};
