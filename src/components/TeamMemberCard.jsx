import React from 'react'
import linIcon from '../assets/linIcon.svg'

const TeamMemberCard = ({ name, img, designation, description }) => {
  return (
    <div className='min-h-[330px] w-full border-2 rounded-[45px] border-b-[6px] px-9 py-10 flex flex-col gap-7 relative max-sm:w-full'>
      <div className="flex items-center gap-5">
        <img src={img} alt={name} className='h-[100px] w-[100px] max-sm:h-[70px] max-sm:w-[70px]' />
        <div className="flex flex-col gap-0">
          <p className='text-xl font-medium'>{name}</p>
          <p className='text-lg font-normal'>{designation}</p>
        </div>
      </div>
      <hr className='' />
      <p className='text-lg font-normal'>{description}</p>
      <img src={linIcon} alt="linIcon" className='absolute top-10 right-9' />
    </div>
  )
}

export default TeamMemberCard