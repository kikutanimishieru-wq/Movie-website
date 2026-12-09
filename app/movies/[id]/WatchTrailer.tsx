"use client"


import { Popover } from "@base-ui/react";
import { useState } from "react";


 type WatchTrailerProps = {
     title: string
     VideoId: string
 }


 

const WatchTrailer = ({ title, VideoId }: WatchTrailerProps) => {
        

const [isOpen, setIsOpen] = useState(false)



  return (
      <Popover.Root
      
      open={isOpen}
      onOpenChange={setIsOpen}
      >
      
      <Popover.Trigger className="w-30 h-10 bg-white/5 text-white  rounded-lg">
    
        Watch trailer

          </Popover.Trigger>
          
          <Popover.Portal>
              
            <Popover.Positioner>
                  
                  <Popover.Popup>
                              
                        <iframe
                
                        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(VideoId)}`}
                        title={`${title} trailer`}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                        />
                  </Popover.Popup>

            </Popover.Positioner>

          </Popover.Portal>
       

  
          
        

    </Popover.Root>
    
  )
}

export default WatchTrailer      