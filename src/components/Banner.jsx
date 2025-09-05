import React from 'react'
import BannerImg from '../assets/banner.svg'

const Banner = () => {
  return (
    <div className='min-h-[250px] sm:min-h-[300px] lg:h-80 bg-[#F3F3F3] rounded-2xl sm:rounded-3xl lg:rounded-[44px] p-6 sm:p-8 md:p-10 lg:px-[60px] lg:py-[40px] flex flex-col lg:flex-row items-center lg:items-center justify-between gap-6 lg:gap-8'>

      {/* Content Section */}
      <div className="flex flex-col w-full lg:w-auto flex-1 items-center lg:items-start text-center lg:text-left gap-4 sm:gap-6 lg:justify-between lg:h-full">
        <h1 className='text-2xl sm:text-3xl lg:text-3xl font-medium leading-normal'>
          Let&apos;s make things happen
        </h1>

        <p className='text-base sm:text-lg font-normal leading-relaxed max-w-md lg:max-w-none'>
          Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
        </p>

        <button className="w-full sm:w-auto py-4 px-6 sm:py-5 sm:px-9 bg-black text-white rounded-xl cursor-pointer font-semibold text-sm sm:text-base hover:bg-gray-800 transition-colors duration-300">
          Get your free proposal
        </button>
      </div>

      {/* Image Section */}
      <div className="hidden md:flex items-end justify-end w-full md:w-auto lg:w-auto md:max-w-[200px] lg:max-w-none md:h-[180px] lg:h-full">
        <img
          src={BannerImg}
          alt="Banner illustration"
          className='h-full w-auto max-w-full object-contain'
        />
      </div>
    </div>
  )
}

export default Banner