import React, { useRef, } from "react";
import { teamMembers } from "../../utils/constants";
import TeamMemberCard from "./TeamMemberCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Team = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Animate header + text
      gsap.from(".team-header", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });

      // Animate cards
      gsap.from(".team-card", {
        y: 40,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      });

      // Animate button last
      gsap.from(".team-btn", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col py-8 sm:py-12 lg:py-16">
      {/* Header */}
      <div className="team-header flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20">
        <h1 className="rounded-md bg-[#B9FF66] text-2xl sm:text-3xl lg:text-4xl py-1 sm:py-1.5 px-2 sm:px-3 lg:px-4 font-semibold whitespace-nowrap">
          Team
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-center lg:text-left w-full sm:w-3/4 md:w-2/3 lg:w-1/3">
          Meet the skilled and experienced team behind our successful digital marketing strategies
        </p>
      </div>

      {/* Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-10 lg:mb-12">
        {teamMembers.map((member) => (
          <div key={member.name} className="team-card">
            <TeamMemberCard {...member} />
          </div>
        ))}
      </div>

      {/* Button */}
      <button className="team-btn w-full sm:w-auto sm:self-end py-4 px-8 sm:py-5 sm:px-16 lg:px-28 bg-black text-white rounded-xl cursor-pointer font-semibold text-sm sm:text-base hover:bg-gray-800 transition-colors duration-300">
        See all team
      </button>
    </div>
  );
};

export default Team;
