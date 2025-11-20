import React, { useState } from "react";

import bgimg from "../assets/bgimg.png";
import { motion } from "framer-motion";
import herovideo from "../assets/ANIMATE.gif";
import herovideo1 from "../assets/giphyunscreen.gif";
import herovideo2 from "../assets/outputonlinegiftools.gif";
import UnderHero from "./UnderHero";
import Services from "./Services";
import About from "./About";
// import UnderHero from "./UnderHero";

export default function HomePage() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const x = (window.innerWidth / 9 - e.clientX) / 3;
    const y = (window.innerHeight / 9 - e.clientY) / 3;
    setOffset({ x, y });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Navigation */}
      

      {/* Hero Section */}
      <section
        id="home"
        onMouseMove={handleMouseMove}
        className="pt-20 px-6 md:px-16 lg:px-24 relative overflow-hidden"
      >
        {/* Parallax Background */}
        <motion.img
          src={bgimg}
          alt="Parallax Background"
          className="absolute top-50 left-100 w-full h-full object-cover opacity-40 pointer-events-none"
          animate={{
            x: offset.x,
            y: offset.y,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        />

        <div className="relative min-h-screen flex flex-col md:flex-row items-center justify-between gap-16 py-16">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-center md:text-left"
          >
            <div className="relative">
              <h1 className="text-5xl md:text-5xl font-bold leading-tight mb-6">
                <span className="text-[#fd0000]">World's Leading</span>
                <br />
                <span className="text-gray-900">Global Influencer</span>
                <br />
                <span className="text-gray-900">Agency</span>
              </h1>
              {/* <div className="absolute -bottom-2 left-0 w-32 h-1 bg-[#fd0000] rounded-full"></div> */}
          <svg
              className="absolute -bottom-3 left-0 w-full h-6 text-[#fd0000]"
              viewBox="0 0 400 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M10,10 Q200,5 390,10" className="animate-draw" />
            </svg>
            <svg
              className="absolute -bottom-6 left-0 w-full h-6 text-[#fd0000]"
              viewBox="0 0 400 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M10,10 Q200,5 390,10" className="animate-draw" />
            </svg>
          
            </div>

            <p className="mt-8 text-xl text-gray-600 leading-relaxed max-w-lg">
              Transform your digital presence with our cutting-edge influencer marketing solutions.
              We don't just create campaigns — we build lasting connections.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-[#fd0000] text-white text-lg font-semibold rounded-full shadow-lg hover:bg-red-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                Start Your Journey
              </button>
              {/* <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-full hover:border-[#fd0000] hover:text-[#fd0000] transition-all duration-300">
                View Our Work
              </button> */}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#fd0000]/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
            <img
              src={herovideo2}
              alt="Hero Animation"
              className="relative w-[350px] md:w-[500px] rotate-340"
            />
          </motion.div>
        </div>
      </section>
      <UnderHero/>
      <Services/>
      <About/>
    </div>
  );
}