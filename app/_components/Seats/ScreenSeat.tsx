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
    <div className="w-full overflow-x-auto rounded-2xl border">
      <div className="min-w-max bg-background px-6 py-10">

        {/* Screen */}
        <div className="mb-12 px-20">
          <div className="h-10 rounded-t-full border-t-2 border-primary/60" />
          <p className="text-center text-sm tracking-widest text-muted-foreground">
            SCREEN THIS WAY
          </p>
        </div>

        {/* Seats */}
        <div className="space-y-3">
          {Array.from({ length: hallshow.rows }, (_, index) => {
            const rowLabel = String.fromCharCode(65 + index);
            const isViprow = hallshow.vipRows.includes(rowLabel);

            return (
              <div
                key={rowLabel}
                className={`flex items-center gap-5 rounded-2xl px-3 py-2 ${isViprow ? "bg-yellow-500/10" : ""
                  }`}
              >
                {/* Left row label */}
                <div className="flex w-8 shrink-0 flex-col items-center">
                  <span className="text-sm text-muted-foreground">
                    {rowLabel}
                  </span>

                  {isViprow && (
                    <span className="text-xs font-bold text-yellow-400">
                      VIP
                    </span>
                  )}
                </div>

                {/* Seats */}
                <div className="flex flex-1 items-center justify-center gap-2">
                  {Array.from(
                    { length: hallshow.columns },
                    (_, columnIndex) => {
                      const seatId = rowLabel + (columnIndex + 1);

                      const isTaken = takenSeat.includes(seatId);
                      const isSelected = selectedSeat.includes(seatId);

                      return (
                        <div
                          key={seatId}
                          className="flex shrink-0 items-center gap-2"
                        >
                          <Button
                            disabled={isTaken}
                            className={`
                            size-9 rounded-t-lg rounded-b border-b-4
                            ${isTaken
                                ? "border-neutral-800 bg-neutral-700 text-white disabled:opacity-60"
                                : isSelected
                                  ? "border-black bg-black text-white ring-2 ring-primary hover:bg-black"
                                  : isViprow
                                    ? "border-yellow-600 bg-yellow-500 text-black hover:bg-yellow-400"
                                    : "border-gray-400 bg-gray-300 text-black hover:bg-gray-400"
                              }
                          `}
                            onClick={() => onSelectSeat(seatId)}
                          >
                            {isTaken ? (
                              <X className="size-4" />
                            ) : (
                              columnIndex + 1
                            )}
                          </Button>
                        </div>
                      );
                    }
                  )}
                </div>

                {/* Right row label */}
                <div className="flex w-8 shrink-0 flex-col items-center">
                  <span className="text-sm text-muted-foreground">
                    {rowLabel}
                  </span>

                  {isViprow && (
                    <span className="text-xs font-bold text-yellow-400">
                      VIP
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}