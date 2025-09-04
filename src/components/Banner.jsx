import React from 'react'
import BannerImg from '../assets/banner.svg'

const Banner = () => {
  return (
    <div className='my-6 h-80 bg-[#F3F3F3] rounded-[44px] py-[40px] px-[60px] flex items-center justify-between'>
      <div className="flex flex-col h-full items-start justify-between">
        <h1 className='text-3xl font-medium leading-normal'>Let&apos;s make things happen</h1>
        <p className='text-lg font-normal'>
          Contact us today to learn more about how our digital <br />marketing services can help your business grow and <br /> succeed online.
        </p>
        <button
          className="mt-3 py-5 px-9 bg-black text-white rounded-xl cursor-pointer font-semibold leading-7"
        >
          Get your free proposal
        </button>
      </div>
      <div className="  flex items-end justify-end">
        <img src={BannerImg} alt="Banner" className='h-full' />
      </div>
    </div>
  )
}

export default Banner