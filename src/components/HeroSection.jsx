import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"
import logo from '../assets/logo.svg'

const HeroSection = () => {
  return (
    <section className="h-dvh w-full relative">
      {/* Header */}
      <nav className="flex items-center justify-between py-10 ">
        <div className="flex items-center gap-4">
          <img src={logo} alt="logo" className="h-9 w-9" />
          <h1 className="text-[28px] font-bold">Positivus</h1>
        </div>
        <div className="flex items-center gap-10">
          <h4 className="text-lg font-medium cursor-pointer">About us</h4>
          <h4 className=" text-lg font-medium cursor-pointer">Services</h4>
          <h4 className=" text-lg font-medium cursor-pointer">Use Cases</h4>
          <h4 className=" text-lg font-medium cursor-pointer">Pricing</h4>
          <h4 className=" text-lg font-medium cursor-pointer">Blog</h4>
          <button className="py-4 px-9 rounded-xl border-2 font-semibold cursor-pointer hover:bg-[#f1f1f1]/50 transition-all duration-300">Request a quote</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="h-[80%] w-full flex py-10 ">
        <div className="h-full w-1/2 flex flex-col items-start gap-9">
          <h1 className="text-[60px] font-semibold leading-20">
            Navigating the <br /> digital landscape <br /> for success
          </h1>
          <p className="tracking-wider">
            Our digital marketing agency helps
            businesses <br />grow and succeed online through a range of  <br /> services including SEO, PPC, social media marketing, <br />and content creation.
          </p>
          <button>Book a consultation</button>
        </div>
        <div className="h-[85%] w-1/2">s</div>
      </div>

    </section>


  )
}

export default HeroSection