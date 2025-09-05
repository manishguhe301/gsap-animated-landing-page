import React from 'react'
import { caseStudiesData } from '../../utils/constants'
import Arrow from '../assets/arrow-case-study.svg'

const CaseStudies = () => {
  return (
    <div className=''>
      {/* Header Section */}
      <div className='flex flex-col sm:flex-row items-center gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20'>
        <h1 className='rounded-md bg-[#B9FF66] text-2xl sm:text-3xl lg:text-4xl py-1 px-2 sm:px-3 lg:px-4 font-semibold whitespace-nowrap'>
          Case Studies
        </h1>
        <p className='text-base sm:text-lg leading-relaxed text-center sm:text-left w-full sm:w-3/4 lg:w-1/2'>
          Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies
        </p>
      </div>

      {/* Case Studies Container */}
      <div className="min-h-[400px] sm:min-h-[350px] lg:h-80 bg-[#191A23] rounded-2xl sm:rounded-3xl lg:rounded-[44px] p-6 sm:p-8 lg:p-14 w-full flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-10">
        {caseStudiesData.map((study, index) => {
          const isLast = index === caseStudiesData.length - 1;

          return (
            <React.Fragment key={`${index}-${study}`}>
              {/* Case Study Item */}
              <div className="w-full lg:flex-1 flex flex-col justify-between min-h-[120px] lg:h-full group">
                <p className="text-base sm:text-lg font-normal text-white leading-relaxed mb-6 lg:mb-8">
                  {study}
                </p>

                <div className='text-[#B9FF66] text-lg sm:text-xl flex items-center gap-3 sm:gap-4 group-hover:scale-[1.02] transition-all duration-300 cursor-pointer'>
                  <span>Learn more</span>
                  <img
                    src={Arrow}
                    alt="Arrow icon"
                    className='w-4 h-4 sm:w-5 sm:h-5 rotate-[30deg] group-hover:rotate-0 transition-all duration-300'
                  />
                </div>
              </div>

              {/* Divider */}
              {!isLast && (
                <div className="w-full h-[1px] lg:w-[1px] lg:h-full bg-white/30 lg:bg-white/50 my-4 lg:my-0 flex-shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  )
}

export default CaseStudies