"use client"

import { useState } from "react"
import { ScreenSeat } from "../Seats/ScreenSeat"
import { DateAndLocation } from "./DateAndLocation"
import { SelectionSeats } from "./SelectionSeats"
import { SeatAndHall } from "./SeatAndHall"
import { SeatAndHallHeading } from "./SeatAndHallHeading"
import { price, vipPrice } from "@/app/_constant/hall"
import { HALLS, HallId } from "@/app/_constant/hall"
import { FormSection } from "./FormSection"

type BookingPanelProps = {
  time?: string
  hall?: HallId
}
export const BookingPanel = ({time, hall}: BookingPanelProps) => {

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

  const [selectedSeat, setSelectedSeat] = useState<string[]>([])

  const onSelectSeat = (seatId:string) => {

    setSelectedSeat((previousSeat) => {
      
    
     const result= previousSeat.includes(seatId)
      
      if (result === true) {
        return previousSeat.filter((seat) => seat !== seatId)
      }
        
       return [...previousSeat, seatId]
    })
  }
 

 
  const hallConfig = hall ? HALLS[hall] : undefined;
  
  let totalPrice = 0;


  if (hallConfig) {
    totalPrice = selectedSeat.reduce((sum, seatId) => {
      const rowlabel = seatId[0]
      const isVip = hallConfig.vipRows.includes(rowlabel)
      const seatPrice = isVip ? vipPrice : price
    
    
      return sum + seatPrice
      
    }, 0)

  
  }

  const selectedSeatPrice =
    hallConfig ? selectedSeat.map((seat)=> { 
   
    const isViprow =  hallConfig.vipRows.includes(seat[0])
   
    const SeatPriceRow = isViprow ? vipPrice : price
    return {seat, SeatPriceRow}
   
 }): []


    
  return (
      <div>
      <DateAndLocation
        time={time}
        selectedDate={selectedDate}


        onDateSelect={onDateSelect}
        onTimeSelect={onTimeSelect}
        
        hasStarted= {hasStarted}
    
      
      />
      <SeatAndHallHeading hall={hall} />

      { !selectedTime&&  < SeatAndHall />}
      

      <div className="flex justify-between">
        {selectedDate && selectedTime && !hasStarted && < ScreenSeat
          hall={hall}
          selectedSeat={selectedSeat}
          onSelectSeat={onSelectSeat}
        
        />}
       
         <SelectionSeats
          time={time}
          hall={hall}
          selectedDate={selectedDate}
          selectedSeat={selectedSeat}

          totalPrice={totalPrice}
          selectedSeatPrice= {selectedSeatPrice}

          
        
        
        />

        {/* <FormSection
          time={time}
          hall={hall}
          selectedDate={selectedDate}
          selectedSeat={selectedSeat}

          totalPrice={totalPrice}

        
        /> */}
        
      </div>
    
    </div>
  )
}
