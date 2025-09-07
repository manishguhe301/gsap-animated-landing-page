import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { servicesData } from "../../utils/constants"
import ServicesCard from "./ServicesCard"

gsap.registerPlugin(ScrollTrigger)

const Services = () => {
  const container = useRef()

  useGSAP(() => {
    const cards = gsap.utils.toArray(".service-card")

    cards.forEach((card, i) => {
      gsap.from(card, {
        x: i % 2 === 0 ? -100 : 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        }
      })
    })
  }, { scope: container })

  return (
    <div ref={container} className="py-8 sm:py-12 lg:py-16">
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20">
        <h1 className="rounded-md bg-[#B9FF66] text-2xl sm:text-3xl lg:text-4xl py-1 px-2 sm:px-3 lg:px-4 font-semibold whitespace-nowrap">
          Services
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-center sm:text-left w-full sm:w-3/4 lg:w-1/2">
          At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-6 sm:gap-8 lg:gap-10">
        {servicesData.map((item, index) => (
          <div key={index} className="service-card">
            <ServicesCard {...item} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services
