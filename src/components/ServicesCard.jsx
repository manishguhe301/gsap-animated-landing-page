import React from 'react'

const ServicesCard = ({ text1, text2, textBg, img, cardColor, arrowImg }) => {
  return (
    <div
      className={`h-[310px] w-full p-12 rounded-4xl border border-b-[6px] flex items-center justify-between`}
      style={{
        backgroundColor: cardColor
      }}
    >
      <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col gap-0">
          <p
            className={`w-fit  text-3xl font-semibold px-1.5 py-[2px] rounded-md`}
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

        <div className='flex items-center gap-4 h-10'>
          <img src={arrowImg} alt="Arrow" className='h-full' />
          <p className='text-xl' style={{
            color: cardColor === '#191A23' ? 'white' : 'black'
          }}>Learn more</p>
        </div>
      </div>
      <div className='h-[170px] w-[210px]'>
        <img src={img} alt="img" className='h-full' />
      </div>
    </div>
  )
}

export default ServicesCard