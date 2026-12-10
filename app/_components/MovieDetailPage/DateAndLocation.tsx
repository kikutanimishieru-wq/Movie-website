"use client";
import React, { useState } from "react";

import { addDays, format } from 'date-fns'
import { Button } from "@/components/ui/button";


type DateAndLocationProps = {
  time?: string
  onDateSelect : (date:string) => void
  onTimeSelect: (date: string) => void
  selectedDate: string
  hasStarted: boolean
    
}

const today = new Date(2026, 11, 7);

const dates= Array.from({length:7}, (_, index)=> addDays(today,index))

export const DateAndLocation = ({ time, onDateSelect, onTimeSelect, hasStarted, selectedDate}: DateAndLocationProps) => {

    
  
  return (
    <div className="max-w-7xl mx-auto">
          <div className="flex justify-between">
              <div className="flex gap-3.5">
                   <div className="h-8 w-8 rounded-full text-xs bg-primary/10 flex justify-center items-center">01</div>
                    <p className="text-xl font-semibold">Pick your Moment</p>
              </div>
       
              <div>
                    <p className="text-xs">Asia/Ulaanbaatar</p>
              </div>

      </div>

      <div className="flex flex-wrap gap-3">
           {dates.map((date) => (
       
        <Button
          key={format(date, "yyyy-MM-dd")}
          type="button"
    
          className="rounded-full border px-4 py-2 flex flex-col w-20 h-15"
               
            onClick={()=>{onDateSelect (format(date, "EEE, LLL, dd"))}}
        >
              <span>{format(date, "MMM dd")}</span>
              <span>{format(date, "EEE")}</span>
        </Button>
          ))}        

        {selectedDate&&time && <Button 
          
          disabled={hasStarted}
          onClick={() => { onTimeSelect(time) }}>
          
          {hasStarted && <span className="flex flex-col">Started</span>}
           {time}
        </Button>}

      </div>
    </div>
  );
};
