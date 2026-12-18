import { HallId } from "@/app/_constant/hall";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { bookingSchema } from "@/lib/bookingSchema";
import { RegistrationPayLoad } from "@/app/_constant/hall";
import { saveValue } from "@/lib/cloud-storage";
import { useRouter } from "next/navigation";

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
    } catch {
      console.error(error);
      setError("Failed to save booking. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Badge className="w-lg h-139.75 gap-4 rounded-xl bg-popover flex flex-col items-start">
        <p className="text-2xl text-white">You’re almost there.</p>
        <p className="w-120 h-10 text-sm text-muted-foreground ">Add your details to reserve these seats. No payment is collected in this learning app.</p>
        <Badge className="w-120 h-30.75 flex flex-col rounded-xl border bg-muted/30 p-4">
          <div className="flex flex-col justify-start">
            <p className="font-semibold text-white">{title}</p>
            <p className="mt-2 text-base text-muted-foreground">
              {selectedDate} {time} {selectedSeat}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
            <p className="text-white text-lg">{selectedSeat.length} {`tickets` }</p>
            <p className="font-semibold text-white text-2xl ">{totalPrice}</p>
          </div>
        </Badge>

        <form className="space-y-4 mt-8 flex flex-col gap-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <p className="text-white flex items-center text-sm">Full name</p>

            <Input className="h-14 rounded-xl border border-white/30 bg-[#222222] px-5 text-lg text-white" placeholder="Your full name" value={fullName} onChange={(e) => setFullName(e.target.value)}></Input>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-white">Phone number</p>

            <Input className="h-14 rounded-xl border border-white/30 bg-[#222222] px-5 text-lg text-white"
              value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="99112233"></Input>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Booking..." : "Confirm booking"}
          </Button>
        </form>

        <p className="text-center text-xs text-muted-foreground">Keep your ticket link private. Your QR code is your entry pass.</p>
      </Badge>
    </div>
  );
};
