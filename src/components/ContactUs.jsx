import React, { useRef } from "react";
import contactImg from "../assets/contact.svg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ContactUs = () => {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from(formRef.current?.children || [], {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });

      gsap.from(imageRef.current, {
        opacity: 0,
        x: 100,
        scale: 0.95,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="">
      {/* Header */}
      <div className="flex items-center gap-10 max-sm:flex-col max-sm:text-center mb-8 sm:mb-12">
        <h1 className="rounded-md bg-[#B9FF66] text-4xl py-1 px-1 font-semibold">
          Contact Us
        </h1>
        <p className="text-lg leading-5 w-1/4 max-md:w-1/2 max-sm:w-full">
          Connect with Us: Let's Discuss Your Digital Marketing Needs
        </p>
      </div>

      {/* Form + Image */}
      <div className="my-20 h-[700px] bg-[#F3F3F3] rounded-[45px] pl-[100px] py-14 flex w-full justify-between relative max-sm:py-5 max-sm:p-5 max-sm:h-full max-md:p-10 max-md:my-10">
        {/* Form */}
        <div ref={formRef} className="flex flex-col justify-start gap-6 w-[50%] max-sm:w-full">
          <div className="flex flex-col gap-1 w-full">
            <label htmlFor="name" className="text-base leading-7 font-medium">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className="rounded-[14px] py-3 border-2 px-[16px] text-lg font-normal"
            />
          </div>
          <div className="flex flex-col gap-1 w-full">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              placeholder="Your email"
              className="rounded-[14px] py-3 border-2 px-[16px] text-lg font-normal"
            />
          </div>
          <div className="flex flex-col gap-1 w-full">
            <label htmlFor="message">Message</label>
            <textarea
              type="text"
              id="message"
              placeholder="Your Message"
              className="rounded-[14px] py-3 border-2 px-[16px] text-lg font-normal h-[200px] resize-none"
            />
          </div>
          <button className="py-5 w-full bg-black text-white rounded-xl cursor-pointer font-semibold leading-7">
            Send Message
          </button>
        </div>

        {/* Image */}
        <div
          ref={imageRef}
          className="relative w-[300px] h-[600px] overflow-hidden max-sm:hidden max-md:w-[250px]"
        >
          <img src={contactImg} alt="contactImg" className="h-full object-cover object-left" />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
