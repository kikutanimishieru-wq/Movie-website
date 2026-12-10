import { Armchair } from "lucide-react";

export const SeatAndHall = () => {
  return (
    <div className="max-w-7xl mx-auto">
         
         <div className="border-[white]
            w-full min-h-72 border border-dashed px-4 py-6 flex flex-col justify-center items-center cursor-pointer rounded-2xl mb-4">
        <Armchair/>
        <p className="text-xl font-medium">First, choose your showtime.</p>
        <p className="mt-2 text-sm">Then make yourself comfortable.</p>
        </div>
       
    </div>
  );
};
