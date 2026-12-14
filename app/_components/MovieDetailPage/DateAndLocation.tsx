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
    <div className="max-w-7xl mx-auto">
          <div className="flex justify-between">
              <div className="flex gap-3.5 mb-6">
                   <div className="h-8 w-8 rounded-full text-xs bg-primary/10 flex justify-center items-center ">01</div>
                    <p className="text-xl font-semibold">Pick your Moment</p>
              </div>
       
              <div>
                    <p className="text-xs">Asia/Ulaanbaatar</p>
              </div>

      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
           {dates.map((date) => (
       
        <Button
          key={format(date, "yyyy-MM-dd")}
          type="button"
    
          className="rounded-xl border px-4 py-2 flex flex-col min-w-24 h-16"
               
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
