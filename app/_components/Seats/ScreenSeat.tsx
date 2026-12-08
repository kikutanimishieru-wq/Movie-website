import { HALLS } from "@/app/_constant/hall";
import { Button } from "@/components/ui/button";

export const ScreenSeat = () => {
  const hall = HALLS.A;

  return (
    <div className="space-y-2">
      {Array.from({ length: hall.rows }, (_, index) => {
        const rowLabel = String.fromCharCode(65 + index);

        return (
          <div key={`row-${index}`} className="bg-red-500 flex">
            {rowLabel}
          
            
        
          <div className="flex">
              {Array.from({ length: hall.columns }, (_, columnIndex) => {
                   
                const seatId = rowLabel + (columnIndex + 1);

              return (
                <div key={`row-${columnIndex}`} className="bg-red-500">
                  
                  <Button>   {columnIndex}</Button>
               
                </div>
              );
            })}

          </div>
         
          </div>
        );
      })}
    </div>
  );
};