import React, { useState } from 'react'
import { workingProcessData } from '../../utils/constants'
import WorkingProcessCard from './WorkingProcessCard'

const WorkingProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className='py-8 sm:py-12 lg:py-16'>
      {/* Header Section */}
      <div className='flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20'>
        <h1 className='text-center lg:text-left rounded-md bg-[#B9FF66] text-2xl sm:text-3xl lg:text-4xl py-1 sm:py-1.5 px-2 sm:px-3 lg:px-4 font-semibold leading-tight whitespace-nowrap'>
          Our Working Process
        </h1>
        <p className='text-base sm:text-lg leading-relaxed text-center lg:text-left w-full sm:w-3/4 md:w-2/3 lg:w-1/4 xl:w-1/3'>
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      {/* Process Cards */}
      <div className="flex flex-col gap-4 sm:gap-6 lg:gap-7">
        {workingProcessData.map((item, index) => (
          <WorkingProcessCard
            key={`process-${index}`}
            {...item}
            index={index}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />
        ))}
      </div>
    </div>
  )
}

export default WorkingProcess