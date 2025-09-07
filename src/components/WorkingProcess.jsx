import React, { useState, useRef } from 'react'
import { workingProcessData } from '../../utils/constants'
import WorkingProcessCard from './WorkingProcessCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const WorkingProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Animate heading + paragraph
      gsap.from(".wp-header", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", // animate when 80% of viewport
        },
      })

      // Animate cards one by one
      gsap.from(".wp-card", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className='py-8 sm:py-12 lg:py-16'>
      {/* Header */}
      <div className='wp-header flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20'>
        <h1 className='text-center lg:text-left rounded-md bg-[#B9FF66] text-2xl sm:text-3xl lg:text-4xl py-1 sm:py-1.5 px-2 sm:px-3 lg:px-4 font-semibold leading-tight whitespace-nowrap'>
          Our Working Process
        </h1>
        <p className='text-base sm:text-lg leading-relaxed text-center lg:text-left w-full sm:w-3/4 md:w-2/3 lg:w-1/4 xl:w-1/3'>
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-4 sm:gap-6 lg:gap-7">
        {workingProcessData.map((item, index) => (
          <div key={`process-${index}`} className="wp-card">
            <WorkingProcessCard
              {...item}
              index={index}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default WorkingProcess
