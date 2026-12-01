import React from 'react'

import { Header } from './component/Header'
import { HallFilter } from './component/HallFilter'
import { MovieCard } from './component/MovieCard'
import { Searching } from './component/Searching'
import { MovieFeed } from './component/MovieFeed'

const page = () => {
  return (
    <div>
    
      <Header/>
      <MovieCard />
      < Searching />
      <HallFilter />
      <MovieFeed/>
      
    </div>
  )
}

export default page