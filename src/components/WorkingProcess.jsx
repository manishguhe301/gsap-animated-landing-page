import React, { useState } from 'react'
import { workingProcessData } from '../../utils/constants'
import WorkingProcessCard from './WorkingProcessCard'

const WorkingProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className=''>
      <div className=' flex items-center gap-10 max-sm:flex-col'>
        <h1 className='max-sm:text-center rounded-md bg-[#B9FF66] text-4xl py-1 px-1 font-semibold'>
          Our Working Process</h1>
        <p className='text-lg leading-5 w-1/4  max-md:w-1/2 max-sm:w-full'>Step-by-Step Guide to Achieving Your Business Goals</p>
      </div>
      <div className="pt-20 flex flex-col gap-7">
        {
          workingProcessData.map((item, index) => {
            return <WorkingProcessCard
              {...item}
              index={index}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          })
        }
      </div>
    </div>
  )
}

export default WorkingProcess