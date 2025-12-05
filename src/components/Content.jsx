import React from 'react'
import { ChevronLeft , ChevronRight } from 'lucide-react'

const Sale = () => {
  return (
    <div className='flex flex-col'>
        <div className='flex flex-col gap-6 absolute top-50 left-80'>
            <h2 className='text-4xl font-bold px-40'> NOVEMBER SALE </h2>
            <h1 className='text-8xl font-bold'> FLAT 30% OFF </h1>
            <h2 className='text-2xl font-bold px-40'> LIVE ONLINE & IN-STORES </h2>
        </div>
        <div className='absolute top-75 pl-18 cursor-pointer'>
            <ChevronLeft />
        </div>
        <div className='absolute top-75 right-0 pr-18 cursor-pointer'>
            <ChevronRight />
        </div>
    </div>
  )
}

export default Sale