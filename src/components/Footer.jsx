import React, { useRef, } from "react";
import lightLogo from "../assets/lightLogo.svg";
import icons from "../assets/icons.svg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const containerRef = useRef(null);
  const topRowRef = useRef(null);
  const contactRef = useRef(null);
  const subscribeRef = useRef(null);
  const bottomRef = useRef(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Top row animation (logo + links + icons)
      gsap.from(topRowRef.current, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
        },
      });

      // Contact + subscribe form animation
      gsap.from([contactRef.current, subscribeRef.current], {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        },
      });

      // Bottom row animation (copyright + privacy)
      gsap.from(bottomRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-[520px] w-full bg-[#000] rounded-t-[45px] px-[60px] py-12 flex flex-col gap-14 max-lg:h-full max-sm:p-5 max-md:p-10"
    >
      {/* Top Row */}
      <div ref={topRowRef} className="flex items-center justify-between w-full max-sm:justify-center">
        <img src={lightLogo} className="h-7" />
        <div className="flex items-center gap-10 max-lg:hidden">
          {["About us", "Services", "Use Cases", "Pricing", "Blog"].map((item, index) => (
            <h4 className="text-lg underline text-white font-normal cursor-pointer" key={index}>
              {item}
            </h4>
          ))}
        </div>
        <div className="flex items-center max-sm:hidden">
          <img src={icons} alt="icons" />
        </div>
      </div>

      {/* Contact + Subscribe */}
      <div className="flex items-center justify-between max-md:flex-col max-md:justify-center max-md:gap-5">
        <div ref={contactRef} className="flex flex-col gap-7 max-w-1/4 max-md:max-w-full max-md:items-center">
          <h1 className="bg-[#B9FF66] py-[2px] px-1 rounded-md text-xl font-medium w-fit">Contact us:</h1>
          <p className="text-white text-lg font-normal max-sm:text-center">Email: info@positivus.com</p>
          <p className="text-white text-lg font-normal max-sm:text-center">Phone: 555-567-8901</p>
          <p className="text-white text-lg font-normal max-sm:text-center">
            Address: 1234 Main St, Moonstone City, Stardust State 12345
          </p>
        </div>

        <div
          ref={subscribeRef}
          className="flex items-center justify-center bg-[#292A32] w-[60%] h-[184px] max-sm:p-5 rounded-2xl p-10 gap-4 max-md:w-full max-md:flex-col"
        >
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="h-[66px] w-1/2 border-2 rounded-2xl text-white px-4 py-3 outline-none border-white max-md:w-full"
          />
          <button className="bg-[#B9FF66] py-3 px-4 rounded-2xl h-[66px] w-1/2 cursor-pointer text-xl max-md:w-full">
            Subscribe to news
          </button>
        </div>
      </div>

      <hr className="border-[#fff]" />

      {/* Bottom Row */}
      <div ref={bottomRef} className="h-full flex items-end gap-4 max-sm:flex-col max-sm:items-center">
        <p className="text-white font-normal leading-6 underline">© 2023 Positivus. All Rights Reserved.</p>
        <p className="text-white font-normal leading-6 underline">Privacy Policy</p>
      </div>
    </div>
  );
};

export default Footer;
