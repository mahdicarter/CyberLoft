import React from 'react'
import { assets, icons } from '../assets/assets'

const OuPolicy = () => {
    const Exchange = icons.exchange;
    const Support = icons.support;
    const Calendar = icons.quality;

  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700'>
        <div>
            <Exchange className='w-12 m-auto mb-5 text-black'/>
            <p className='font-semibold'>Easy Exchange Policy</p>
            <p className='text-gray-400'>we offer free exchange policy !</p>
        </div>
        <div>
            <Calendar className='w-12 m-auto mb-5 text-black'/>
            <p className='font-semibold'>7 Days Return Policy</p>
            <p className='text-gray-400'>we provide 7 days return policy !</p>
        </div>
        <div>
            <Support className='w-12 m-auto mb-5 text-black'/>
            <p className='font-semibold'>Best Customer Support</p>
            <p className='text-gray-400'>we provide 24/7 customer support !</p>
        </div>
    </div>
  )
}

export default OuPolicy