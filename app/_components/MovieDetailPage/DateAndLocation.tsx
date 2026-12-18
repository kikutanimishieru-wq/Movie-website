"use client";

import { addDays, format } from 'date-fns'
import { Button } from "@/components/ui/button";


type DateAndLocationProps = {
  time?: string
  onDateSelect : (date:string) => void
  onTimeSelect: (date: string) => void
  selectedDate: string
  hasStarted: boolean
    
}

const today = new Date();

const dates= Array.from({length:7}, (_, index)=> addDays(today,index))

export const DateAndLocation = ({ time, onDateSelect, onTimeSelect, hasStarted, selectedDate}: DateAndLocationProps) => {

    
  
  return (
    <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <div className="mb-6 flex items-center gap-3">
                   <div className="h-8 w-8 rounded-full text-xs bg-primary/10 flex justify-center items-center ">01</div>
                    <p className="text-xl font-semibold">Pick your Moment</p>
              </div>
       
              <div>
                    <p className="text-xs">Asia/Ulaanbaatar</p>
              </div>

      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
           {dates.map((date) => (
       
        <Button
          key={format(date, "yyyy-MM-dd")}
          type="button"
    
          className="flex h-16 min-w-24 flex-col rounded-xl border px-4 py-2"
               
            onClick={()=>{onDateSelect (format(date, "EEE, MMM dd,  YYY"))}}
             >
                      <span>{format(date, "EEE")}</span>
              <span className='text-xs'>{format(date, "MMM dd")}</span>
       
        </Button>
          ))}        


      </div>

        {selectedDate&&time && 
        <Button 
          
          disabled={hasStarted}
          onClick={() => { onTimeSelect(time) }}>
          
          {hasStarted && <span className="flex flex-col">Started</span>}
           {time}
        </Button>}

    </div>
  );
};
