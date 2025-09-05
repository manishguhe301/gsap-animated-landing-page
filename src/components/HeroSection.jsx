// import gsap from "gsap"
// import { useGSAP } from "@gsap/react"
// import { useRef } from "react"
import logo from '../assets/logo.svg'
import heroImage from '../assets/heroImage.svg'
import { companyImages } from "../../utils/constants"

const HeroSection = () => {

  return (
    <section className="h-dvh w-full relative flex  flex-col">
      {/* Header */}
      <nav className="flex items-center justify-between py-10 " >
        <div className="flex items-center gap-4">
          <img src={logo} alt="logo" className="h-9 w-9" />
          <h1 className="text-[28px] font-bold">Positivus</h1>
        </div>
        <div className="flex items-center gap-10 max-md:hidden" >
          {
            ['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'].map((item, index) => (
              <h4 className=" text-lg font-medium cursor-pointer" key={index} >{item}</h4>
            ))
          }
          <button className="py-4 px-9 rounded-xl border-2 font-semibold cursor-pointer hover:bg-[#f1f1f1]/50 transition-all duration-300">Request a quote</button>
        </div>
        <i class="ri-menu-line hidden text-3xl max-md:block"></i>
      </nav>

      {/* Hero Section */}
      <div className="h-[80%] w-full flex py-10 justify-between relative items-start gap-10">
        <div className="h-full w-[40%] flex flex-col items-start gap-8 max-md:w-full max-sm:gap-4 max-md:items-center">
          <h1 className="text-[60px] font-semibold leading-20 max-sm:text-4xl max-sm:leading-10 max-md:text-5xl max-md:leading-14 max-md:text-center">
            Navigating the  digital landscape  for success
          </h1>
          <img src={heroImage} alt="heroImage" className="h-full  hidden max-md:block max-md:h-[50%]" />
          <p className="tracking-wider mt-3">
            Our digital marketing agency helps
            businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
          </p>
          <button
            className="mt-3 py-5 px-9 bg-black text-white rounded-xl cursor-pointer font-semibold max-md:w-full">
            Book a consultation
          </button>
        </div>
        <div className="h-[85%] w-[60%] relative max-md:hidden max-md:w-[50%]">
          <img src={heroImage} alt="heroImage" className="h-full absolute right-0" />
        </div>
      </div>

      {/* Bottom */}
      <div className="flex h-12 items-center justify-between max-sm:grid-cols-2 max-sm:h-full max-sm:gap-2 max-sm:hidden max-md:hidden">
        {
          companyImages.map((company, index) => (
            <img src={company} alt="company" className="h-full w-full max-sm:h-20 max-sm:w-20 grayscale-100" key={index} />
          ))
        }
      </div>
    </section>


  )
}

export default HeroSection