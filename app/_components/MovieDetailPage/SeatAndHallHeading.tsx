import React from 'react'

export const SeatAndHallHeading = ({ hall }: { hall: string }) => {
  return (
      <div className='mt-10 mb-5'>
          
           <div className="flex justify-between">
        
        
              <div className="flex gap-3.5">
                    <div className="h-8 w-8 rounded-full text-xs bg-primary/10 flex justify-center items-center">02</div>
                    <p className="text-xl font-semibold">Find your favorite seat</p>
              </div>
              
             <div>
          <p className="text-xs">Hall {hall}</p>
            </div>
      </div>
          



    </div>
  )
}

