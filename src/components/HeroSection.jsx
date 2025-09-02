import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"
import logo from '../assets/logo.svg'
import heroImage from '../assets/heroImage.svg'
import { companyImages } from "../../utils/constants"

const HeroSection = () => {

  const headerRef = useRef()
  const headerItemsRef = useRef()
  const heroRef = useRef()
  const companyRef = useRef()

  useGSAP(() => {
    gsap.from(headerRef.current, {
      y: -50,
      opacity: 0,
      duration: 2,
      delay: 2,
      stagger: 0.5
    })

    gsap.from(headerItemsRef.current, { stagger: 0.5, delay: 2 })
  })
  return (
    <section className="h-dvh w-full relative flex  flex-col">
      {/* Header */}
      <nav className="flex items-center justify-between py-10 " ref={headerRef}>
        <div className="flex items-center gap-4">
          <img src={logo} alt="logo" className="h-9 w-9" />
          <h1 className="text-[28px] font-bold">Positivus</h1>
        </div>
        <div className="flex items-center gap-10" ref={headerItemsRef}>
          <h4 className="text-lg font-medium cursor-pointer">About us</h4>
          <h4 className=" text-lg font-medium cursor-pointer">Services</h4>
          <h4 className=" text-lg font-medium cursor-pointer">Use Cases</h4>
          <h4 className=" text-lg font-medium cursor-pointer">Pricing</h4>
          <h4 className=" text-lg font-medium cursor-pointer">Blog</h4>
          <button className="py-4 px-9 rounded-xl border-2 font-semibold cursor-pointer hover:bg-[#f1f1f1]/50 transition-all duration-300">Request a quote</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="h-[80%] w-full flex py-10 justify-between relative items-start gap-10">
        <div className="h-full w-[40%] flex flex-col items-start gap-8">
          <h1 className="text-[60px] font-semibold leading-20">
            Navigating the <br /> digital landscape <br /> for success
          </h1>
          <p className="tracking-wider mt-3">
            Our digital marketing agency helps
            businesses <br />grow and succeed online through a range of  <br /> services including SEO, PPC, social media marketing, <br />and content creation.
          </p>
          <button
            className="mt-3 py-5 px-9 bg-black text-white rounded-xl cursor-pointer font-semibold">
            Book a consultation
          </button>
        </div>
        <div className="h-[85%] w-[60%] relative">
          <img src={heroImage} alt="heroImage" className="h-full absolute right-0" />
        </div>
      </div>

      {/* Bottom */}
      <div className="flex h-12 items-center justify-between">
        {
          companyImages.map((company, index) => (
            <img src={company} alt="company" className="h-full w-full grayscale-100" key={index} />
          ))
        }
      </div>
    </section>


  )
}

export default HeroSection