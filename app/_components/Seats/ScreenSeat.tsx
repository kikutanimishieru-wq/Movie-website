import { HALLS, HallId } from "@/app/_constant/hall";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { X } from "lucide-react";

type ScreenSeatProps = {
  hall: HallId;
  onSelectSeat: (seatId: string) => void;
  selectedSeat: string[];
  takenSeat: string[]
};

export const ScreenSeat = ({
  hall,
  onSelectSeat,
  selectedSeat,
  takenSeat
}: ScreenSeatProps) => {
  const hallshow = HALLS[hall];

  return (
    <div className="mt-12">
      <div className="space-y-2 overflow-x-auto border bg-card px-4 py-10 ">
        <div className="mb-10">
          <div className="h-8  rounded-full border-t-2 borrder-primary/60 bg-linear-to-b"></div>

          <p className="text-xs"> SCREEN THIS WAY</p>
        </div>

        {Array.from({ length: hallshow.rows }, (_, index) => {
          const rowLabel = String.fromCharCode(65 + index);

          const isViprow = hallshow.vipRows.includes(rowLabel);

          return (
            <div key={`row-${index}`} className="flex gap-2">
              {rowLabel}

              <div className="flex gap-2">
                {Array.from({ length: hallshow.columns }, (_, columnIndex) => {
                  const seatId = rowLabel + (columnIndex + 1);

                  const isTaken= takenSeat.includes(seatId)

                  const isSelected = selectedSeat.includes(seatId);

                  return (
                    <div key={`row-${columnIndex}`}>
                      <Button
                        disabled={isTaken}
                        className=
                        {`${isViprow ? "bg-yellow-300" : "bg-white"} 
                          ${isSelected ? "bg-card text-white ring ring-primary" : ""}
                          ${isTaken ? " bg-neutral-700 text-white ring ring-primary" : ""}`}
                        onClick={() => {
                          onSelectSeat(seatId);
                        }}
                      >
                        {isTaken ? <X className="size-4" /> : columnIndex + 1}
                        {" "}
                   
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
