import React from 'react'

export const SeatAndHallHeading = ({ hall }: { hall: string }) => {
  return (
      <div className='mt-6 xl:col-start-1 xl:row-start-2'>
          
           <div className="flex items-center justify-between gap-2">
        
        
              <div className="flex items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold">02</div>
                    <p className="text-xl font-semibold">Find your favorite seat</p>
              </div>
              
             <div>
          <p className="text-xs">Hall {hall}</p>
            </div>
      </div>
          



    </div>
  )
}

