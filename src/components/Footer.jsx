import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className="px-4 md:px-12 lg:px-20">
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
          <img src={assets.logo_black} className='mb-5 w-62' alt="cyberloft.logo" />
          <p className='w-full md:w-2/3 text-gray-600'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti rerum minus molestias quod, neque cumque temporibus vel saepe quas mollitia quia officiis maxime optio esse enim architecto exercitationem sint totam.
          </p>
        </div>
        <div>
          <p className='text-xl font-medium mb-3'>COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About Us</li>
            <li>Privacy Policy</li>
            <li>Delivery</li>
          </ul>
        </div>
        <div>
          <p className='text-xl font-medium mb-3'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>+1-212-456-789</li>
            <li>contact@cyberloft.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className='py-5 text-sm text-center'>
          © Copyright 2025 cyberloft.com - All Rights Reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer
