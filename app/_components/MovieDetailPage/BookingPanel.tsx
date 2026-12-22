"use client";

import { useEffect, useState } from "react";
import { ScreenSeat } from "../Seats/ScreenSeat";
import { DateAndLocation } from "./DateAndLocation";
import { SelectionSeats } from "./SelectionSeats";
import { SeatAndHall } from "./SeatAndHall";
import { SeatAndHallHeading } from "./SeatAndHallHeading";
import { price, vipPrice } from "@/app/_constant/hall";
import { HALLS, HallId } from "@/app/_constant/hall";
import { FormSection } from "./FormSection";
import { SavedSeats } from "@/lib/cloud-storage";
import { Dialog } from "@/components/ui/dialog";

type BookingPanelProps = {
  time?: string;
  hall?: HallId;
  title: string;
  movieId: number;
};
const showHasStarted = (date: string, time: string) => Date.now() >= new Date(`${date}T${time}:00+08:00`).getTime();


export const BookingPanel = ({ time, hall, title, movieId }: BookingPanelProps) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [takenSeats, setTakenSeats] = useState<string[]>([]);

  const onDateSelect = (date: string) => {
    setSelectedDate(date);
    setSelectedTime("");
    setSelectedSeat([]);
    setHasStarted(time ? showHasStarted(date, time) : false);
  };
  const [selectedTime, setSelectedTime] = useState("");

  const onTimeSelect = (time: string) => {
    if (showHasStarted(selectedDate, time)) {
      setHasStarted(true);
      return;
    }
    setSelectedTime(time);
  };

  const [selectedSeat, setSelectedSeat] = useState<string[]>([]);

  const onSelectSeat = (seatId: string) => {
    setSelectedSeat((previousSeat) => {
      const result = previousSeat.includes(seatId);

      if (result === true) {
        return previousSeat.filter((seat) => seat !== seatId);
      }

      return [...previousSeat, seatId];
    });
  };

  const hallConfig = hall ? HALLS[hall] : undefined;

  let totalPrice = 0;

  if (hallConfig) {
    totalPrice = selectedSeat.reduce((sum, seatId) => {
      const rowlabel = seatId[0];
      const isVip = hallConfig.vipRows.includes(rowlabel);
      const seatPrice = isVip ? vipPrice : price;

      return sum + seatPrice;
    }, 0);
  }

  const selectedSeatPrice = hallConfig
    ? selectedSeat.map((seat) => {
        const isViprow = hallConfig.vipRows.includes(seat[0]);

        const SeatPriceRow = isViprow ? vipPrice : price;
        return { seat, SeatPriceRow };
      })
    : [];

  const [step, setStep] = useState<1 | 2 | 3>(1);

  const handleContinue = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

useEffect(() => {
  if (!selectedDate || !selectedTime) return;

  let cancelled = false;

  const loadSeats = async () => {
    try {
      const seats = await SavedSeats({
        movieId,
        selectedDate,
        time: selectedTime,
      });

      if (cancelled) return;

      setTakenSeats(seats);

      setSelectedSeat((previous) =>
        previous.filter(
          (seat) => !seats.includes(seat)
        )
      );
    } catch (error) {
      console.error("Failed to load seats", error);
    }
  };

  loadSeats();

  const interval = setInterval(loadSeats, 10000);

  return () => {
    cancelled = true;
    clearInterval(interval);
  };
}, [movieId, selectedDate, selectedTime]);

  return (
    <div className="w-full px-4 py-12">
      {step === 1 && (
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 xl:grid-cols-[minmax(0,1fr)_18.75rem] [&>:first-child]:col-span-full">
          <DateAndLocation time={time} selectedDate={selectedDate} onDateSelect={onDateSelect} onTimeSelect={onTimeSelect} hasStarted={hasStarted} />
          {hall && <SeatAndHallHeading hall={hall} />}

          <div className="min-w-0 empty:hidden xl:col-start-1 xl:row-start-3">{hall && selectedDate && selectedTime && !hasStarted && <ScreenSeat
            hall={hall}
            selectedSeat={selectedSeat}
            onSelectSeat={onSelectSeat}
            takenSeat={takenSeats}/>}</div>

          <div className="contents">
            {!selectedTime && <SeatAndHall />}

            <SelectionSeats time={selectedTime} hall={hall} selectedDate={selectedDate} selectedSeat={selectedSeat} totalPrice={totalPrice} selectedSeatPrice={selectedSeatPrice} onContinue={handleContinue} />
          </div>
        </div>
      )}

      <Dialog
  open={step === 2}
  onOpenChange={(open) => {
    if (!open) {
      setStep(1);
    }
  }}
>
  <FormSection
    time={selectedTime}
    hall={hall}
    selectedDate={selectedDate}
    selectedSeat={selectedSeat}
    totalPrice={totalPrice}
    title={title}
    movieId={movieId}
  />
</Dialog>
    </div>
  );
};
