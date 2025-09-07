import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"
import logo from '../assets/logo.svg'
import heroImage from '../assets/heroImage.svg'
import amazon from '../assets/companies/amazon.svg'
import drib from '../assets/companies/drib.svg'
import hub from '../assets/companies/hub.svg'
import net from '../assets/companies/net.svg'
import notion from '../assets/companies/notion.svg'
import zoom from '../assets/companies/zoom.svg'

const HeroSection = () => {

  const container = useRef()

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } })

    tl.from(".nav-item", {
      y: -50,
      opacity: 0,
      stagger: 0.15,
    })
      .from(".hero-heading", {
        y: 60,
        opacity: 0,
      }, "-=0.4")
      .from(".hero-img", {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
      }, "-=0.6")
      .from(".hero-text", {
        y: 40,
        opacity: 0,
      }, "-=0.6")
      .from(".hero-btn", {
        scale: 0.8,
        opacity: 0,
      }, "-=0.6")

      .from(".company-logo", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
      }, "-=0.8")
  }, { scope: container })


  return (
    <section ref={container} className="min-h-dvh w-full relative flex flex-col">
      <nav className="flex items-center justify-between py-6 sm:py-8 lg:py-10">
        <div className="flex items-center gap-3 sm:gap-4 nav-item">
          <img src={logo} alt="logo" className="h-7 w-7 sm:h-8 sm:w-8 lg:h-9 lg:w-9" />
          <h1 className="text-xl sm:text-2xl lg:text-[28px] font-bold">Positivus</h1>
        </div>

        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          {['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'].map((item, index) => (
            <h4 className="nav-item text-base lg:text-lg font-medium cursor-pointer hover:text-gray-600 transition-colors" key={index}>
              {item}
            </h4>
          ))}
          {/* <button className="nav-item  py-3 px-6 lg:py-4 lg:px-9 rounded-xl border-2 font-semibold cursor-pointer hover:bg-[#f1f1f1]/50 transition-all duration-300 text-sm lg:text-base">
            Request a quote
          </button> */}
        </div>

        <i className="ri-menu-line nav-item block md:hidden text-2xl sm:text-3xl cursor-pointer"></i>
      </nav>

      <div className="flex-1 w-full flex flex-col lg:flex-row py-6 sm:py-8 lg:py-10 justify-between items-center lg:items-start gap-8 lg:gap-10">

        <div className="w-full lg:w-[40%] flex flex-col items-center lg:items-start gap-6 sm:gap-8 text-center lg:text-left">
          <h1 className="hero-heading text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-semibold leading-tight sm:leading-tight md:leading-tight lg:leading-[4rem]">
            Navigating the digital landscape for success
          </h1>

          <div className="w-full max-w-md sm:max-w-lg lg:hidden">
            <img src={heroImage} alt="heroImage" className="w-full h-auto hero-img" />
          </div>

          <p className="text-sm sm:text-base lg:text-lg tracking-wide max-w-md lg:max-w-none hero-text ">
            Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
          </p>

          <button className="hero-btn w-full sm:w-auto py-4 px-8 sm:px-9 lg:py-5 lg:px-9 bg-black text-white rounded-xl cursor-pointer font-semibold text-sm sm:text-base hover:bg-gray-800 transition-colors">
            Book a consultation
          </button>
        </div>

        <div className="hidden lg:block w-[60%] relative">
          <img src={heroImage} alt="heroImage" className="hero-img  w-full h-auto max-h-[500px] object-contain ml-auto" />
        </div>
      </div>

      {/* <div className="hidden sm:flex items-center justify-between gap-4 py-6 lg:py-8 w-full"> */}
      <div className="flex items-center gap-4 sm:gap-6 lg:gap-8  w-full max-md:grid max-md:grid-cols-3 max-sm:grid-cols-2">
        <img
          src={amazon}
          alt="logo1"
          className="h-12  company-logo grayscale w-full"
        />
        <img src={hub}
          alt="logo2"
          className="h-12  company-logo grayscale w-full"
        />
        <img src={net}
          alt="logo3"
          className="h-12  company-logo grayscale w-full"
        />
        <img src={zoom}
          alt="logo4"
          className="h-12  company-logo grayscale w-full"
        />
        <img src={drib}
          alt="logo5"
          className="h-12   company-logo grayscale w-full"
        />
        <img src={notion}
          alt="logo6"
          className="h-12   company-logo grayscale w-full"
        />
      </div>
      {/* </div> */}
    </section>
  )
}

export default HeroSection