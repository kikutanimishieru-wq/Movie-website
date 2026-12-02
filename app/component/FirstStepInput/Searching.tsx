"use client"

import { Input } from '@base-ui/react'
import React, { useState } from 'react'
import { Search } from 'lucide-react'


type SearchingProps = {
  query: string
  queryChange: (value:string)=>void
}

export const Searching = ({ query, queryChange }: SearchingProps) => {
  



    
  return (
      <div className='flex justify-between mb-8 mt-8 '>
          
          <div className='flex gap-3.5'>
             <p className='text-4xl text-[#171717] dark:text-white'>Now showing</p>
             <p className='text-sm font-normal'>20 movies</p>
          </div>
          
          <div className='relative'>
              <Search className='absolute left-3.5 top-3 size-4'/>
            <Input
          placeholder="Find your next movie..."
          value={query}
          onChange={(event) => queryChange(event.target.value)}
            className="px-10 w-full h-10 min-w-0 border border-input rounded-2xl"
          >
          </Input>
          </div>
         
          
    </div>
  )
}

