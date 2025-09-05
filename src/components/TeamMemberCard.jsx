import React from 'react'
import linIcon from '../assets/linIcon.svg'

const TeamMemberCard = ({ name, img, designation, description }) => {
  return (
    <div className='min-h-[280px] sm:min-h-[320px] lg:min-h-[330px] w-full border-2 rounded-2xl sm:rounded-3xl lg:rounded-[45px] border-b-4 sm:border-b-[6px] p-6 sm:p-8 lg:px-9 lg:py-10 flex flex-col gap-4 sm:gap-6 lg:gap-7 relative hover:shadow-lg transition-all duration-300 group'>

      {/* Header with Image and Info */}
      <div className="flex items-center gap-3 sm:gap-4 lg:gap-5">
        <img
          src={img}
          alt={name}
          className='h-16 w-16 sm:h-20 sm:w-20 lg:h-[100px] lg:w-[100px] rounded-full object-cover flex-shrink-0'
        />
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <p className='text-lg sm:text-xl font-medium text-black leading-tight'>
            {name}
          </p>
          <p className='text-base sm:text-lg font-normal text-gray-700 leading-tight'>
            {designation}
          </p>
        </div>
      </div>

      {/* Divider */}
      <hr className='border-gray-300' />

      {/* Description */}
      <p className='text-sm sm:text-base lg:text-lg font-normal text-gray-800 leading-relaxed flex-1'>
        {description}
      </p>

      {/* LinkedIn Icon */}
      <img
        src={linIcon}
        alt="LinkedIn profile"
        className='absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-10 lg:right-9 h-5 w-5 sm:h-6 sm:w-6 opacity-70 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer'
      />
    </div>
  )
}

export default TeamMemberCard