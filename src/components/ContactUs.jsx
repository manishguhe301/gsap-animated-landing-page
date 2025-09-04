import React from 'react'
import contactImg from '../assets/contact.svg'

const ContactUs = () => {
  return (
    <div className='pb-32'>
      <div className=' flex items-center gap-10'>
        <h1 className='rounded-md bg-[#B9FF66] text-4xl py-1 px-1 font-semibold'>Contact Us</h1>
        <p className='text-lg leading-5'>SConnect with Us: Let's Discuss Your Digital Marketing Needs</p>
      </div>

      <div className="my-20 h-[700px] bg-[#F3F3F3] rounded-[45px] pl-[100px] py-14 flex w-full justify-between  relative">
        {/* Left content */}
        <div className="flex flex-col justify-start gap-6 w-[50%]">
          <div className='flex flex-col  gap-1 w-full'>
            <label htmlFor="name" className='text-base  leading-7 font-medium'>Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className=" rounded-[14px] py-3 border-2 px-[16px] text-lg font-normal"
            />
          </div>
          <div className='flex flex-col  gap-1 w-full'>
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              placeholder="Your email"
              className=" rounded-[14px] py-3 border-2 px-[16px] text-lg font-normal"
            />
          </div>
          <div className='flex flex-col  gap-1 w-full'>
            <label htmlFor="message">Message</label>
            <textarea
              type="text"
              id="message"
              placeholder="Your Message"
              className=" rounded-[14px] py-3 border-2 px-[16px] text-lg font-normal h-[200px] resize-none"
            />
          </div>
          <button
            className="py-5 w-full bg-black text-white rounded-xl cursor-pointer font-semibold leading-7 "
          >
            Send Message
          </button>
        </div>

        <div className="relative w-[300px] h-[600px] overflow-hidden">
          <img
            src={contactImg}
            alt="contactImg"
            className="h-full object-cover object-left"
          />
        </div>
      </div>

    </div>
  )
}

export default ContactUs