import React from 'react'

const ServicesCard = ({ text1, text2, textBg, img, cardColor, arrowImg }) => {
  return (
    <div
      className={`h-auto min-h-[250px] sm:min-h-[280px] lg:h-[310px] w-full p-6 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl lg:rounded-4xl border border-b-4 sm:border-b-[6px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 group hover:shadow-lg transition-all duration-300 ease-out`}
      style={{
        backgroundColor: cardColor
      }}
    >
      {/* Content Section */}
      <div className="flex flex-col justify-between h-full w-full sm:w-auto flex-1">
        {/* Title Section */}
        <div className="flex flex-col gap-1 mb-6 sm:mb-8 lg:mb-0">
          <p
            className={`w-fit text-xl sm:text-2xl lg:text-3xl font-semibold px-2 sm:px-1.5 py-1 sm:py-[2px] rounded-md`}
            style={{
              backgroundColor: textBg
            }}>
            {text1}
          </p>
          <p
            className={`w-fit text-xl sm:text-2xl lg:text-3xl font-semibold px-2 sm:px-1.5 py-1 sm:py-[2px] rounded-md`}
            style={{
              backgroundColor: textBg
            }}>
            {text2}
          </p>
        </div>

        {/* Learn More Section */}
        <div className='flex items-center gap-3 sm:gap-4 h-8 sm:h-10 group-hover:scale-105 transition-all duration-300 ease-out'>
          <img
            src={arrowImg}
            alt="Arrow"
            className='h-full rotate-[30deg] group-hover:rotate-2 transition-all duration-300'
          />
          <p
            className='text-base sm:text-lg lg:text-xl font-medium'
            style={{
              color: cardColor === '#191A23' ? 'white' : 'black'
            }}
          >
            Learn more
          </p>
        </div>
      </div>

      {/* Image Section */}
      <div className='w-full sm:w-auto h-32 sm:h-40 lg:h-[170px] sm:min-w-[160px] lg:min-w-[210px] flex justify-center sm:justify-end items-end'>
        <img
          src={img}
          alt="Service illustration"
          className='h-full w-auto max-w-full object-contain'
        />
      </div>
    </div>
  )
}

export default ServicesCard