import { Badge } from '@/components/ui/badge'
import { Button } from '@base-ui/react'
import { ArmchairIcon } from 'lucide-react'
import { HallId } from '@/app/_constant/hall'



type SelectionSeatsProps = {
  time?: string
  hall?: HallId
  selectedDate: string
  selectedSeat: string[]
  totalPrice: number
  selectedSeatPrice: { seat: string; SeatPriceRow: number }[]
  onContinue:()=> void
}



export const SelectionSeats = ({time, hall, selectedDate, selectedSeat, totalPrice,  selectedSeatPrice,   onContinue}: SelectionSeatsProps) => {
 
  
  
  return (
  <div className="w-full self-start xl:sticky xl:top-[65px] xl:col-start-2 xl:row-start-2 xl:row-span-2">
    <div className="rounded-2xl border bg-background p-6">
      <div className="space-y-5">

        {/* Header */}
        <div className="flex items-center gap-2">
          <ArmchairIcon className="size-5" />
          <p className="text-sm font-semibold">
            Your selection
          </p>
        </div>

        {/* Date and time */}
        <p className="text-sm text-muted-foreground">
          {[
            selectedDate,
            time ? time : "Choose a showtime.",
            hall ? `Hall ${hall}` : "",
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>

        {/* Selected seats */}
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          {selectedSeat.length === 0
            ? "Your perfect seats are waiting."
            : selectedSeatPrice.map(({ seat, SeatPriceRow }) => (
                <div
                  key={seat}
                  className="w-27 rounded-lg border border-primary/30 px-3 py-2 text-xs text-primary dark:text-stone-200"
                >
                  {seat} · {SeatPriceRow.toLocaleString()} ₮
                </div>
              ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-border" />

        {/* Total price */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            {selectedSeat.length} seats
          </p>

          <div className="text-2xl font-semibold">
            ₮ {totalPrice.toLocaleString()}
          </div>
        </div>

        {/* Continue button */}
        <Button
          onClick={onContinue}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium disabled:opacity-60 text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Continue
          <span className="text-lg">→</span>
        </Button>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          Seats are reserved when you confirm your booking.
        </p>

      </div>
    </div>
  </div>
);
}
