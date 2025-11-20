import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const texts = ["Your Digital Growth" ,"The Digital Era",];

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);
  const morphTextRef = useRef(null);

  const [index, setIndex] = useState(0);

  // Split text into characters
  const splitText = (text) => text.split("");

  // Morphing text animation
  useEffect(() => {
    const chars = morphTextRef.current?.children;
    if (!chars) return;

    gsap.fromTo(
      chars,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.4,
        ease: "power2.out",
      }
    );

    const interval = setInterval(() => {
      gsap.to(chars, {
        opacity: 0,
        y: -20,
        stagger: 0.05,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setIndex((prev) => (prev + 1) % texts.length);
        },
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [index]);

  // Section scroll animation (runs only once)
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(titleRef.current,
      { opacity: 0, y: 50, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
    )
    .fromTo(cardsRef.current,
      { opacity: 0, y: 60, rotationX: 45 },
      { opacity: 1, y: 0, rotationX: 0, duration: 0.7, stagger: 0.15, ease: "power3.out" }, "-=0.3"
    );
  }, []);

  const services = [
    {
      title: "Influencer Marketing",
      description: "Connect with top-tier influencers to amplify your brand message and reach millions",
      icon: "🎯",
      color: "from-red-500 to-pink-500"
    },
    {
      title: "Content Creation",
      description: "High-quality, engaging content that drives conversions and builds brand loyalty",
      icon: "✨",
      color: "from-blue-500 to-purple-500"
    },
    {
      title: "Social Media Management",
      description: "Complete social media strategy and management across all major platforms",
      icon: "📱",
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Brand Partnerships",
      description: "Strategic collaborations that create authentic connections with your audience",
      icon: "🤝",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Analytics & Insights",
      description: "Data-driven insights to optimize campaigns and maximize your ROI",
      icon: "📊",
      color: "from-purple-500 to-indigo-500"
    },
    {
      title: "Campaign Strategy",
      description: "End-to-end campaign planning and execution for maximum impact",
      icon: "🚀",
      color: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-16 opacity-0">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            We Provide <span className="bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">Services </span>For
          </h2>
          <div className="text-3xl font-medium text-red-500 mb-4">
            <div ref={morphTextRef} className="flex gap-1 justify-center ">
              {splitText(texts[index]).map((char, i) => (
                <span key={i} className="bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">{char}</span>
              ))}
            </div>
          </div>
          {/* <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions designed to elevate your brand and drive measurable results
          </p> */}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 opacity-0 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#fd0000] transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* <button className="text-[#fd0000] font-semibold hover:text-red-700 transition-colors duration-300 flex items-center gap-2 group-hover:gap-4">
                Learn More
                <span className="transition-all duration-300">→</span>
              </button> */}
            </div>
          ))}
        </div>

        {/* <div className="text-center mt-16">
          <button className="px-10 py-4 bg-[#fd0000] text-white text-lg font-semibold rounded-full shadow-lg hover:bg-red-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            View All Services
          </button>
        </div> */}
      </div>
    </section>
  );
}