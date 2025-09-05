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
      className={`min-h-40 w-full  rounded-[44px] border-2 border-b-[6px] py-10 px-14 flex flex-col gap-[30px] items-center justify-between transition-all duration-300 ease-in-out cursor-pointer ${isActive ? 'bg-[#B9FF66]' : 'bg-[#F3F3F3]'} max-sm:p-5 max-sm:min-h-full`}
      onClick={() => {
        isActive ? setActiveIndex(null) :
          setActiveIndex(index)
      }}
    >
      <div className="flex items-center w-full justify-between">
        <div className="flex items-center gap-6 max-sm:gap-3 max-md:max-w-[75%]">
          <h1 className='text-[60px] font-medium max-sm:text-4xl max-md:text-5xl'>
            0{index + 1}
          </h1>
          <p className='text-3xl font-medium text-black max-sm:text-xl'>{processName}</p>
        </div>
        <div className="h-[50px] w-[50px] flex items-center justify-center rounded-full border-2 cursor-pointer transition-all duration-300 max-sm:h-[40px] max-sm:w-[40px]">
          <img
            src={isActive ? minus : plus}
            alt=""
            className='w-6 h-6 transition-all duration-300 ease-in-out'
          />
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="w-full h-[2px] bg-black mb-4" />
        <p className="text-lg font-normal text-black">{description}</p>
      </div>
    </div>
  )
}

export default WorkingProcessCard