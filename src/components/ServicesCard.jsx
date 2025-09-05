import React from 'react'

const ServicesCard = ({ text1, text2, textBg, img, cardColor, arrowImg }) => {
  return (
    <div
      className={`h-[310px] w-full p-12 rounded-4xl border border-b-[6px] flex items-center justify-between group hover:shadow-lg transition-all duration-300 ease-initial max-sm:w-full max-sm:p-4`}
      style={{
        backgroundColor: cardColor
      }}
    >
      <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col gap-0">
          <p
            className={`w-fit  text-3xl font-semibold px-1.5 py-[2px] rounded-md max-sm:w-full`}
            style={{
              backgroundColor: textBg
            }}>
            {text1}
          </p>
          <p
            className={`w-fit  text-3xl font-semibold px-1.5 py-[2px] rounded-md`}
            style={{
              backgroundColor: textBg
            }}>
            {text2}
          </p>
        </div>

        <div className='flex items-center gap-4 h-10 group-hover:scale-105 transition-all duration-300 ease-initial'>
          <img
            src={arrowImg}
            alt="Arrow"
            className='h-full rotate-[30deg] group-hover:rotate-2 transition-all duration-300'
          />
          <p
            className='text-xl'
            style={{
              color: cardColor === '#191A23' ? 'white' : 'black'
            }}
          >Learn more</p>
        </div>
      </div>
      <div className='h-[170px] w-[210px] max-sm:self-end'>
        <img src={img} alt="img" className='h-full' />
      </div>
    </div>
  )
}

export default ServicesCard