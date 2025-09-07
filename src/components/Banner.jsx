import React, { useRef } from "react";
import BannerImg from "../assets/banner.svg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Banner = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      defaults: { ease: "power3.out", duration: 0.8 },
    });

    tl.from(containerRef.current, { opacity: 0, y: 30 })
      .from(textRef.current?.children || [], { opacity: 0, y: 40, stagger: 0.2 }, "-=0.4")
      .from(imageRef.current, { opacity: 0, x: 50, scale: 0.9 }, "-=0.3");
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-[250px] sm:min-h-[300px] lg:h-80 bg-[#F3F3F3] rounded-2xl sm:rounded-3xl lg:rounded-[44px] p-6 sm:p-8 md:p-10 lg:px-[60px] lg:py-[40px] flex flex-col lg:flex-row items-center lg:items-center justify-between gap-6 lg:gap-8"
    >
      {/* LEFT TEXT BLOCK */}
      <div
        ref={textRef}
        className="flex flex-col w-full lg:w-auto flex-1 items-center lg:items-start text-center lg:text-left gap-4 sm:gap-6 lg:justify-between lg:h-full"
      >
        <h1 className="text-2xl sm:text-3xl lg:text-3xl font-medium leading-normal">
          Let&apos;s make things happen
        </h1>

        <p className="text-base sm:text-lg font-normal leading-relaxed max-w-md lg:max-w-none">
          Contact us today to learn more about how our digital marketing services can help your
          business grow and succeed online.
        </p>

        <button className="w-full sm:w-auto py-4 px-6 sm:py-5 sm:px-9 bg-black text-white rounded-xl cursor-pointer font-semibold text-sm sm:text-base hover:bg-gray-800 transition-colors duration-300">
          Get your free proposal
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <div
        ref={imageRef}
        className="hidden md:flex items-end justify-end w-full md:w-auto lg:w-auto md:max-w-[200px] lg:max-w-none md:h-[180px] lg:h-full"
      >
        <img
          src={BannerImg}
          alt="Banner illustration"
          className="h-full w-auto max-w-full object-contain"
        />
      </div>
    </div>
  );
};

export default Banner;
