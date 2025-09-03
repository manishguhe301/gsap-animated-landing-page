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
      className={`min-h-40 w-full  rounded-[44px] border-2 border-b-[6px] py-10 px-14 flex items-center justify-between transition-all duration-300 ease-in-out ${isActive ? 'bg-[#B9FF66]' : 'bg-[#F3F3F3]'}`}
      onClick={() => setActiveIndex(index)}
    >
      <div className="flex items-center w-full justify-between">
        <div className="flex items-center gap-6">
          <h1 className='text-[60px] font-medium'>
            0{index + 1}
          </h1>
          <p className='text-3xl font-medium text-black'>{processName}</p>
        </div>
        <div className="h-[50px] w-[50px] flex items-center justify-center rounded-full border-2 cursor-pointer transition-all duration-300">
          <img
            src={isActive ? minus : plus}
            alt=""
            className='w-6 h-6 transition-all duration-300 ease-in-out'
          />
        </div>
      </div>
    </div>
  )
}

export default WorkingProcessCard