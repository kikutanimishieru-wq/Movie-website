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
  title: string
  movieId: number;
}
const showHasStarted = (date: string, time: string) =>
  Date.now() >= new Date(`${date}T${time}:00+08:00`).getTime()

export const BookingPanel = ({time, hall, title, movieId}: BookingPanelProps) => {

  const [selectedDate, setSelectedDate] = useState("")
  const [hasStarted, setHasStarted] = useState(false)
  
  const onDateSelect = (date:string) => {
    setSelectedDate(date)
    setSelectedTime("")
    setSelectedSeat([])
    setHasStarted(time ? showHasStarted(date, time) : false)
  }
  const [selectedTime, setSelectedTime] = useState("")
  
    
  const onTimeSelect = (time:string) => {
    if (showHasStarted(selectedDate, time)) {
      setHasStarted(true)
      return
    }
    setSelectedTime(time)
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
   
    }) : []
  
  

  const [step, setStep] = useState<1|2|3>(1)
  
      const handleContinue = () => {
        if (step === 1) {
        setStep(2)
        }
        else if (step === 2) {
          setStep(3)
        }
      }

  



    
  return (
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      
      
      {step === 1 && (
        <div>
              <DateAndLocation 
                  time={time}
                  selectedDate={selectedDate}


                  onDateSelect={onDateSelect}
                  onTimeSelect={onTimeSelect}
                  
                  hasStarted= {hasStarted}
              
                
                />
          {hall && <SeatAndHallHeading hall={hall} />}
          


              <div className="flex justify-between">
                  {hall && selectedDate && selectedTime && !hasStarted && <ScreenSeat
                  hall={hall}
                  selectedSeat={selectedSeat}
                  onSelectSeat={onSelectSeat}
              />}
             </div>
          
                <div className="flex">
              {!selectedTime && < SeatAndHall />}
        
             <SelectionSeats
              time={selectedTime}
              hall={hall}
              selectedDate={selectedDate}
              selectedSeat={selectedSeat}

              totalPrice={totalPrice}
              selectedSeatPrice={selectedSeatPrice}
              onContinue={handleContinue}

              
            
            
             />
            </div>


        </div>
      )}
  

      

 
      


      {step === 2 && (
        
        <FormSection
          time={selectedTime}
          hall={hall}
          selectedDate={selectedDate}
          selectedSeat={selectedSeat}

          totalPrice={totalPrice}
          
          title={title}
          movieId= {movieId}

        
        />
       
      )}
    

        
     
    
    </div>
  )
}
