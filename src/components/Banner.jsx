import React from 'react'
import BannerImg from '../assets/banner.svg'

const Banner = () => {
  return (
    <div className=' h-80 bg-[#F3F3F3] rounded-[44px] py-[40px] px-[60px] flex items-center justify-between max-sm:h-full max-sm:p-5 max-md:px-10 max-md:py-5'>
      <div className="flex flex-col h-full items-start justify-between">
        <h1 className='text-3xl font-medium leading-normal max-md:text-2xl'>Let&apos;s make things happen</h1>
        <p className='text-lg font-normal max-md:text-base'>
          Contact us today to learn more about how our digital <br />marketing services can help your business grow and <br /> succeed online.
        </p>
        <button
          className="mt-3 py-5 px-9 bg-black text-white rounded-xl cursor-pointer font-semibold leading-7 max-sm:w-full max-sm:p-4"
        >
          Get your free proposal
        </button>
      </div>
      <div className="flex items-end justify-end max-sm:hidden max-md:h-[75%]">
        <img src={BannerImg} alt="Banner" className='h-full' />
      </div>
    </div>
  )
}

export default Banner