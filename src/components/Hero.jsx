import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import heroimg from '../assets/heroimg.jfif';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const badgeRef = useRef(null);
  const imageRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(badgeRef.current,
      { opacity: 0, y: -30, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
    )
    .fromTo(titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.3"
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4"
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 40, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.7)" }, "-=0.2"
    )
    .fromTo(imageRef.current,
      { opacity: 0, x: 100, rotation: 10 },
      { opacity: 1, x: 0, rotation: 0, duration: 1, ease: "power3.out" }, "-=0.8"
    );
  }, []);

  return (
    <section ref={heroRef} className=" bg-gradient-to-br  from-gray-50 via-white to-blue-50 pt-5 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div ref={badgeRef} className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full text-sm font-semibold text-purple-700 mb-4 opacity-0">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              Trusted by 500+ Brands
            </div>

            <h1 ref={titleRef} className="text-4xl lg:text-6xl font-semibold text-gray-900 leading-tight mb-6 opacity-0">
              Amplify Your Brand with{' '}
              <span className="bg-gradient-to-r from-purple-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                Influencer Marketing
              </span>
            </h1>

            <p ref={subtitleRef} className="text-xl text-gray-600 mb-8 max-w-2xl opacity-0">
              Connect with millions through authentic partnerships. We help brands create meaningful relationships 
              with influencers that drive real results and lasting impact.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 opacity-0">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
                Start Your Campaign
              </button>
              {/* <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:border-purple-500 hover:text-purple-600 transition-all duration-300">
                View Case Studies
              </button> */}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
              {[
                { number: "10M+", label: "Reach" },
                { number: "500+", label: "Campaigns" },
                { number: "98%", label: "Success Rate" }
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-2xl lg:text-3xl font-bold text-purple-600">{stat.number}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-blue-400/20 rounded-3xl blur-3xl"></div>
            <img 
              ref={imageRef}
              src={heroimg} 
              alt="Hero" 
              className="relative  w-full max-w-xs mx-auto rounded-3xl shadow-2xl opacity-0 hover:scale-105 transition-transform duration-500"
            />
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full opacity-30 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;