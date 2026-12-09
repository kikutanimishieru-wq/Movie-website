"use client"

import { useState } from "react"
import { ScreenSeat } from "../Seats/ScreenSeat"
import { DateAndLocation } from "./DateAndLocation"


type BookingPanelProps = {
  time?: string
}
export const BookingPanel = ({time}: BookingPanelProps) => {

  const [selectedDate, setSelectedDate] = useState("")
  
  const onDateSelect = (date:string) => {
    setSelectedDate(date)
    setSelectedTime("")
  }
  const [selectedTime, setSelectedTime] = useState("")
  
    
  const onTimeSelect = (time:string) => {
    setSelectedTime(time)
  }

 let hasStarted = false
  
  if (selectedDate && time) {
  
    const showStart = new Date (`${selectedDate}T${time}:00+08:00`)
    hasStarted= Date.now() >= showStart.getTime()
  }
 

    
  return (
      <div>
      <DateAndLocation
        time={time}
        selectedDate={selectedDate}


        onDateSelect={onDateSelect}
        onTimeSelect={onTimeSelect}
        
        hasStarted= {hasStarted}
    
      
      />
      {selectedDate && selectedTime&& !hasStarted&& < ScreenSeat />}
          
    </div>
  )
}
