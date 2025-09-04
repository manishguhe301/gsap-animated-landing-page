import React from 'react'
import lightLogo from '../assets/lightLogo.svg'
import icons from '../assets/icons.svg'

const Footer = () => {
  return (
    <div className='h-[520px] w-full bg-[#000] rounded-t-[45px] px-[60px] py-12 flex flex-col gap-14'>
      <div className="flex items-center justify-between w-full">
        <img src={lightLogo} className='h-7' />
        <div className="flex items-center gap-10">
          {
            ['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'].map((item, index) => (
              <h4
                className=" text-lg underline text-white font-normal cursor-pointer"
                key={index}
              >
                {item}
              </h4>
            ))
          }
        </div>
        <div className="flex items-center">
          <img src={icons} alt="icons" />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-7 max-w-1/4">
          <h1 className='bg-[#B9FF66] py-[2px] px-1 rounded-md text-xl font-medium w-fit'>
            Contact us:
          </h1>
          <p className='text-white text-lg font-normal'>Email: info@positivus.com</p>
          <p className='text-white text-lg font-normal'>Phone: 555-567-8901</p>
          <p className='text-white text-lg font-normal'>Address: 1234 Main St
            Moonstone City, Stardust State 12345</p>
        </div>
        <div className="flex items-center justify-center bg-[#292A32] w-[60%] h-[184px] rounded-2xl p-10 gap-4">
          <input type="email" name="email" id="" placeholder='Email' className='h-[66px] w-1/2 border-2 rounded-2xl text-white px-4 py-3 outline-none border-white' />
          <button className='bg-[#B9FF66] py-3 px-4 rounded-2xl h-[66px] w-1/2  cursor-pointer text-xl'>Subscribe to news</button>
        </div>
      </div>
      <hr className='border-[#fff]' />
      <div className='h-full flex items-end gap-4'>
        <p className='text-white font-normal leading-6 underline'>© 2023 Positivus. All Rights Reserved.</p>
        <p className='text-white font-normal leading-6 underline'>Privacy Policy</p>
      </div>
    </div>
  )
}

export default Footer