// import gsap from "gsap"
// import { useGSAP } from "@gsap/react"
// import { useRef } from "react"
import logo from '../assets/logo.svg'
import heroImage from '../assets/heroImage.svg'
import { companyImages } from "../../utils/constants"

const HeroSection = () => {

  return (
    <section className="min-h-dvh w-full relative flex flex-col">
      {/* Header */}
      <nav className="flex items-center justify-between py-6 sm:py-8 lg:py-10">
        <div className="flex items-center gap-3 sm:gap-4">
          <img src={logo} alt="logo" className="h-7 w-7 sm:h-8 sm:w-8 lg:h-9 lg:w-9" />
          <h1 className="text-xl sm:text-2xl lg:text-[28px] font-bold">Positivus</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          {['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'].map((item, index) => (
            <h4 className="text-base lg:text-lg font-medium cursor-pointer hover:text-gray-600 transition-colors" key={index}>
              {item}
            </h4>
          ))}
          <button className="py-3 px-6 lg:py-4 lg:px-9 rounded-xl border-2 font-semibold cursor-pointer hover:bg-[#f1f1f1]/50 transition-all duration-300 text-sm lg:text-base">
            Request a quote
          </button>
        </div>

        {/* Mobile Menu Button */}
        <i className="ri-menu-line block md:hidden text-2xl sm:text-3xl cursor-pointer"></i>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 w-full flex flex-col lg:flex-row py-6 sm:py-8 lg:py-10 justify-between items-center lg:items-start gap-8 lg:gap-10">

        {/* Content */}
        <div className="w-full lg:w-[40%] flex flex-col items-center lg:items-start gap-6 sm:gap-8 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-semibold leading-tight sm:leading-tight md:leading-tight lg:leading-[4rem]">
            Navigating the digital landscape for success
          </h1>

          {/* Mobile/Tablet Image */}
          <div className="w-full max-w-md sm:max-w-lg lg:hidden">
            <img src={heroImage} alt="heroImage" className="w-full h-auto" />
          </div>

          <p className="text-sm sm:text-base lg:text-lg tracking-wide max-w-md lg:max-w-none">
            Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
          </p>

          <button className="w-full sm:w-auto py-4 px-8 sm:px-9 lg:py-5 lg:px-9 bg-black text-white rounded-xl cursor-pointer font-semibold text-sm sm:text-base hover:bg-gray-800 transition-colors">
            Book a consultation
          </button>
        </div>

        {/* Desktop Image */}
        <div className="hidden lg:block w-[60%] relative">
          <img src={heroImage} alt="heroImage" className="w-full h-auto max-h-[500px] object-contain ml-auto" />
        </div>
      </div>

      {/* Company Logos */}
      <div className="hidden sm:flex items-center justify-between gap-4 py-6 lg:py-8">
        {companyImages.map((company, index) => (
          <img
            src={company}
            alt="company"
            className="h-8 sm:h-10 lg:h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
            key={index}
          />
        ))}
      </div>

      {/* Mobile Company Logos Grid */}
      <div className="grid grid-cols-2 gap-4 py-6 sm:hidden">
        {companyImages.slice(0, 4).map((company, index) => (
          <img
            src={company}
            alt="company"
            className="h-16 w-auto mx-auto grayscale"
            key={index}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection