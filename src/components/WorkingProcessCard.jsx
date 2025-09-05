import React from 'react'
import plus from '../assets/plus.svg'
import minus from '../assets/minus.svg'

const WorkingProcessCard = ({
  processName,
  description,
  index,
  activeIndex,
  setActiveIndex
}) => {
  const isActive = activeIndex === index

  return (
    <div
      className={`min-h-[120px] sm:min-h-32 lg:min-h-40 w-full rounded-2xl sm:rounded-3xl lg:rounded-[44px] border-2 border-b-4 sm:border-b-[6px] p-4 sm:p-6 md:p-8 lg:px-14 lg:py-10 flex flex-col gap-6 sm:gap-8 lg:gap-[30px] items-center justify-between transition-all duration-300 ease-in-out cursor-pointer hover:shadow-md ${isActive ? 'bg-[#B9FF66]' : 'bg-[#F3F3F3]'}`}
      onClick={() => {
        isActive ? setActiveIndex(null) : setActiveIndex(index)
      }}
    >
      {/* Header Section */}
      <div className="flex items-center w-full justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 flex-1 min-w-0">
          <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-medium text-black flex-shrink-0'>
            0{index + 1}
          </h1>
          <p className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-black leading-tight truncate sm:whitespace-normal'>
            {processName}
          </p>
        </div>

        {/* Toggle Button */}
        <div className="h-10 w-10 sm:h-12 sm:w-12 lg:h-[50px] lg:w-[50px] flex items-center justify-center rounded-full border-2 border-black cursor-pointer transition-all duration-300 hover:bg-black hover:bg-opacity-10 flex-shrink-0">
          <img
            src={isActive ? minus : plus}
            alt={isActive ? "Collapse" : "Expand"}
            className='w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 transition-all duration-300 ease-in-out'
          />
        </div>
      </div>

      {/* Expandable Content */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out w-full ${isActive ? "max-h-40 sm:max-h-48 lg:max-h-60 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="w-full h-[1px] sm:h-[2px] bg-black mb-3 sm:mb-4" />
        <p className="text-sm sm:text-base lg:text-lg font-normal text-black leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}

export default WorkingProcessCard