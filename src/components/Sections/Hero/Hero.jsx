import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroMedia1 from '../../../assets/images/Mockup.webp'
import heroMedia2 from '../../../assets/images/HeroStr.webp'
import { motion as MOTION } from "framer-motion";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Hero = ({setShowForm}) => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const image1Ref = useRef(null);
  const image2Ref = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      textRef.current.querySelectorAll("span, h1, p, button"),
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.2 }
    );
    tl.fromTo(
      image2Ref.current,
      { x: 200, opacity: 0 },
      { x: 0, opacity: 1.3, duration: 1 },
      "-=1"
    );
    tl.fromTo(
      image1Ref.current,
      { x: -200, opacity: 0, rotate: -20 },
      { x: 0, opacity: 1, rotate: 0, duration: 1, ease: "power3.out" },
      "-=1"
    );
  }, []);
  
  return (
    <section className='w-[92%] m-auto relative reveal-section'>
      <div ref={heroRef} className="block sm:flex justify-between items-center pt-[65px] relative overflow-hidden">
        <div ref={textRef} className="w-full sm:w-[50%]">
          <div className="flex justify-start items-center">
            <div className="flex gap-3 justify-center items-center rounded-[40px] w-fit py-2">
              <MOTION.span
                variants={{
                  hidden: { opacity: 0, y: 0 },
                  visible: {
                    opacity: 1, y: 0, x: 0, rotate: 0,
                    transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="w-[10px] rounded-full h-[10px] bg-[#E35D49]">
              </MOTION.span>
              <p className="mont-semibold text-[#E35D49] sm:text-sm">AI-Powered Styling for Every Body</p>
            </div>
          </div>
          <h1 className="mont-semibold text-[#333333E5] text-[36px] sm:text-[40px] mt-4 pr-8">
            Discover Everyday Elegance with <span className="text-[#E35D49]">Timeless</span> Trends
          </h1>
          <p className="poppins-medium text-[#333333CC] text-[18px] sm:text-[20px] mt-3">
            Upload your wardrobe, get personalized outfit ideas, and plan your looks with confidence.
          </p>
          <p className="poppins-medium text-[#333333CC] text-[18px] sm:text-[20px] mt-3">
            Experience your very own AI-powered stylist, made for every body, everywhere.
          </p>
          <p className="poppins-medium text-[#333333CC] text-[18px] sm:text-[20px] mt-3">
            No payment required. Early users get premium access for free.
          </p>
          <div className="flex gap-6">

            {/* ✅ SIRF YEH BUTTON CHANGE HUA - navigate to /payment */}
            
            <button
              onClick={() => navigate('/payment')}
              className="inline-block mt-[60px] border border-[#E35D49] text-[#E35D49] poppins-medium text-sm lg:text[17px] cursor-pointer bg-[#fff] py-[10px] px-5 rounded-[8px]"
            >
             Try FitMe Stylist
            </button>

            {/* YEH SAME RAHA */}
            <button
              onClick={() => setShowForm(true)}
              className="inline-block mt-[60px] text-[#fff] poppins-medium text-sm lg:text[17px] cursor-pointer bg-[#E35D49] py-[10px] px-5 rounded-[8px]"
            >
              Join Early Access Waitlist
            </button>

          </div>
        </div>
        <div className="w-full sm:w-[50%] h-[50vh] sm:h-[70vh] relative flex justify-end items-end bg-gradient-to-tl from-[#ac2d1929] via-[#fff] to-[#fff] rounded-[20px] pb-6 mt-2 sm:mt-14">
          <img ref={image1Ref} className='relative z-10 pr-7 sm:pr-20' src={heroMedia1} alt="media 1" />
          <img ref={image2Ref} className='absolute right-[0px] w-[50%] z-[0]' src={heroMedia2} alt="media 2" />
        </div>
      </div>
    </section>
  )
}

export default Hero;