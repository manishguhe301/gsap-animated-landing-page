import React from 'react'
import { caseStudiesData } from '../../utils/constants'
import Arrow from '../assets/arrow-case-study.svg'

const CaseStudies = () => {
  return (
    <div className=''>
      <div
        className=' flex items-center gap-10 mb-20 max-sm:flex-col'
      >
        <h1 className='rounded-md bg-[#B9FF66] text-4xl py-1 px-1 font-semibold'>Case Studies</h1>
        <p className='text-lg leading-5 max-sm:text-center w-1/2 max-md:w-1/2 max-sm:w-full'>Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies</p>
      </div>
      <div
        className="flex h-80 bg-[#191A23] rounded-[44px] p-14 w-full items-start justify-between gap-10 max-md:flex-col max-md:h-full"
      >
        {
          caseStudiesData.map((study, index) => {
            return (
              <div
                className="h-full flex items-center gap-16 justify-between w-full max-md:flex-col max-md:gap-8"
                key={`${index}-${study}`}
              >
                <div className="flex flex-col justify-between h-full group" >
                  <p className="text-lg font-normal text-white">{study}</p>
                  <p
                    className='text-[#B9FF66] text-xl flex items-center gap-4 group-hover:scale-[1.01] transition-all duration-300'
                  >
                    Learn more
                    <img
                      src={Arrow}
                      alt=""
                      className='rotate-[30deg] group-hover:rotate-0 transition-all duration-300 '
                    />
                  </p>
                </div>
                {
                  index !== 2 &&
                  (<div
                    className="h-full w-[1px] bg-[#fff] max-sm:h-[1px] max-sm:w-full border-white"
                  />)
                }
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default CaseStudies