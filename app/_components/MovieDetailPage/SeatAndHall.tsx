import { Armchair } from "lucide-react";
import React from "react";

export const SeatAndHall = () => {
  return (
    <div className="max-w-7xl mx-auto">
          <div className="flex justify-between">
        
        
              <div className="flex gap-3.5">
                    <div className="h-8 w-8 rounded-full text-xs bg-primary/10 flex justify-center items-center">02</div>
                    <p className="text-xl font-semibold">Find your favorite seat</p>
              </div>
              
             <div>
                    <p className="text-xs">Hall A</p>
            </div>
      </div>
         <div className="border-[white]
            w-full min-h-72 border border-dashed px-4 py-6 flex flex-col justify-center items-center cursor-pointer rounded-2xl mb-4">
        <Armchair/>
        <p className="text-xl font-medium">First, choose your showtime.</p>
        <p className="mt-2 text-sm">Then make yourself comfortable.</p>
        </div>
       
    </div>
  );
};
