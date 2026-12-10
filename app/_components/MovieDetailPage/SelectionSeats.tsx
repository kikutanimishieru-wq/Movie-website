import { Badge } from '@/components/ui/badge'
import { Button } from '@base-ui/react'
import { ArmchairIcon } from 'lucide-react'
import { HallId } from '@/app/_constant/hall'


type SelectionSeatsProps = {
  time: string
  hall: HallId
  selectedDate: string
  selectedSeat: string
  totalPrice: number
}

export const SelectionSeats = ({time, hall, selectedDate, selectedSeat, totalPrice}: SelectionSeatsProps) => {
  return (
    <div>
      
      <Badge className='w-84.75 h-75 rounded-xl border bg-card p-6'>
        <div className='space-y-5'>
          <div className='flex gap-2'>
            <ArmchairIcon className='text-sm text-white'/>
            <p className='text-sm text-white'>Your selection</p>
            

          </div>
          <p className='text-sm text-white'>{selectedDate} · {time}  · {`Hall`} {hall}</p>
            
          
          <Button className="text-white">
            {selectedSeat}
          </Button>
          <p className='text-sm text-white'>Your perfect seats are waiting</p>

          
          <div className='h-0.5 bg-white'></div>
          
          <div className='flex items-center justify-between'>
                  <p className='text-sm text-white' >{selectedSeat.length} seats</p>
            <p className='text-2xl text-white'>{totalPrice }</p>
          </div>
        
         
          
            <Button className="h-12 w-full bg-primary rounded-xl"> Continue

            </Button>
            <p className='text-sm text-white'>Seats are reserved when you confirm your booking</p>
        </div>

      </Badge>
    
    </div>
  )
}
