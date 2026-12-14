import { HallId } from '@/app/_constant/hall'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

import { Input } from '@/components/ui/input'
import React, { useState } from 'react'


type SelectionSeatsProps = {
  time: string
  hall: HallId
  selectedDate: string
  selectedSeat: string[]
  totalPrice: number
  title: string
}




export const FormSection = ({time, hall, selectedDate, selectedSeat, totalPrice, title}: SelectionSeatsProps) => {
 
  const [fullName, setFullName] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
 
 
 
 
 
  return (
     <div>
        <Badge className='w-lg h-139.75 gap-4 rounded-xl bg-popover flex flex-col items-start'>
          <p className='text-2xl text-white'>You’re almost there.</p>
          <p className='w-120 h-10 text-sm text-muted-foreground '>Add your details to reserve these seats. No payment is collected in this learning app.</p>
          <Badge className='w-120 h-30.75 flex flex-col rounded-xl border bg-muted/30 p-4'>   
            
              <div className='flex flex-col justify-start'>
            <p className='font-semibold text-white'>{ title}</p>
                      <p className='mt-1 text-xs text-white'>
                        {selectedDate} {time} {selectedSeat}
                          
                    </p>
              </div>
          
              <div className='mt-4 flex justify-between text-sm gap-5 '>
                  
            
                  <p className='text-white'>{selectedSeat.length }</p>
                  <p className='font-semibold text-white'>{totalPrice}</p>
            

              </div>


          </Badge>
            
          <form className='space-y-4'>
                
                <div className='space-y-2'>
                    <p className='text-white flex items-center text-sm'>Full name</p>
                   
                   <Input className='w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 '
                            
                    placeholder="Your full name"
              
                    value={fullName}
                    onChange={(e)=> setFullName(e.target.value)}

                    >
                            
                    </Input> 

                </div>
         
                <div className='space-y-2'>
                    <p className='font-semibold text-white'>Phone number</p>
            
                    <Input  className='w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 '
              

                    value={phoneNumber}
                    onChange={(e)=>setPhoneNumber(e.target.value)}
                     placeholder= "99112233"
                     >
              
                     </Input>   
                </div>

         
          
          <Button>
              Confirm booking
          </Button>
        
        </form> 

         <p className="text-center text-xs text-muted-foreground">Keep your ticket link private. Your QR code is your entry pass.</p>
     </Badge>

    </div>
  )
}
