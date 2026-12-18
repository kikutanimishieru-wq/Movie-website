import { Armchair } from "lucide-react";

export const SeatAndHall = () => {
  return (
    <div className="min-w-0 xl:col-start-1 xl:row-start-3">
         
         <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border px-4 py-20 text-center">
        <Armchair/>
        <p className="text-base font-semibold">First, choose your showtime.</p>
        <p className="text-xs text-muted-foreground">Then make yourself comfortable.</p>
        </div>
       
    </div>
  );
};
