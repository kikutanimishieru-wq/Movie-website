import React from 'react'
import { DateAndLocation } from '../SeconStepInput/DateAndLocation'
import { SeatAndHall } from '../SeconStepInput/SeatAndHall'
import { article } from "@/app/component/Step/Movielist"

type SecondStepProps={
movieId: number;
}

export const SecondStep = ({movieId}:SecondStepProps) => {
const foundMovie= article.find((movie: { id: number })=> movie.id===movieId)

  return (
      <div>
          <h2>{foundMovie.title}</h2>
          <p>{foundMovie.overview}</p>  
       <DateAndLocation />
          <SeatAndHall/>
    </div>
      
   
  )
}
