import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import React, { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, Draggable);

const UnderHero = () => {
    const containerRef = useRef(null);
    const sliderRef = useRef(null);
    const trackRef = useRef(null);
    const headingRef = useRef(null);
    const subtitleRef = useRef(null);
    const waveRef = useRef(null);

    const [activeDot, setActiveDot] = useState(0);

    const clients = [
        { name: "Netflix", logo: "🎬", color: "bg-red-600" },
        { name: "Spotify", logo: "🎵", color: "bg-green-500" },
        { name: "Nike", logo: "👟", color: "bg-black" },
        { name: "Apple", logo: "🍎", color: "bg-gray-800" },
        { name: "Google", logo: "🔍", color: "bg-blue-500" },
        { name: "Amazon", logo: "📦", color: "bg-orange-500" },
        { name: "Tesla", logo: "⚡", color: "bg-red-500" },
        { name: "Microsoft", logo: "💻", color: "bg-blue-600" }
    ];

    const duplicates = [...clients, ...clients]; // for infinite effect

    const slideWidth = 180; // width of each card
    const totalSlides = clients.length;

    useEffect(() => {
        // Wave animation
        gsap.to(waveRef.current, {
            x: "-100%",
            duration: 20,
            ease: "none",
            repeat: -1
        });

        // Heading animation
        gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%"
            }
        })
            .fromTo(
                headingRef.current,
                { opacity: 0, y: 60 },
                { opacity: 1, y: 0, duration: 0.8 }
            )
            .fromTo(
                subtitleRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6 },
                "-=0.4"
            );

        // GSAP Auto-scroll
        const marquee = gsap.to(trackRef.current, {
            x: `-${(clients.length * slideWidth)}px`,
            duration: 15,
            ease: "linear",
            repeat: -1
        });

        // Pause on hover
        sliderRef.current.addEventListener("mouseenter", () => marquee.pause());
        sliderRef.current.addEventListener("mouseleave", () => marquee.play());

        // Draggable horizontal drag
        Draggable.create(trackRef.current, {
            type: "x",
            bounds: {
                minX: -(clients.length * slideWidth),
                maxX: 0
            },
            inertia: true,
            onDrag: function () {
                marquee.pause();
            },
            onRelease: function () {
                marquee.play();
            }
        });

        return () => marquee.kill();
    }, []);

    // Arrow buttons
    const moveLeft = () => {
        gsap.to(trackRef.current, {
            x: `+=${slideWidth * 2}`,
            duration: 0.4,
            ease: "power2.out"
        });
    };

    const moveRight = () => {
        gsap.to(trackRef.current, {
            x: `-=${slideWidth * 2}`,
            duration: 0.4,
            ease: "power2.out"
        });
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full bg-gradient-to-b from-white to-gray-50 py-20"
        >
            {/* Wave */}
            <div className="absolute top-0 left-0 w-full overflow-hidden">
                <svg
                    className=""
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1000 100"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#c084fc" />   {/* purple-400 */}
                            <stop offset="100%" stopColor="#60a5fa" /> {/* blue-400 */}
                        </linearGradient>
                    </defs>

                    <path
                        fill="url(#waveGradient)"
                        d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7
      c75.8,32.2,133.7,44.5,192.6,49.7c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5
      c39.2-0.7,92.8-6.7,134-22.4c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"
                    ></path>
                </svg>

            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
                {/* Heading */}
                <h1
                    ref={headingRef}
                    className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
                >
                    Our <span className="bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">Clients</span>
                </h1>
                <p ref={subtitleRef} className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Trusted by industry-leading brands worldwide
                </p>

                {/* Slider */}
                <div className="relative mt-16">
                    {/* Left Arrow */}
                    <button
                        onClick={moveLeft}
                        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow p-3 rounded-full z-20"
                    >
                        ◀
                    </button>

                    {/* Slider container */}
                    <div
                        ref={sliderRef}
                        className="overflow-hidden w-full py-12"
                    >
                        <div
                            ref={trackRef}
                            className="flex gap-10 items-center w-max"
                        >
                            {duplicates.map((client, i) => (
                                <div
                                    key={i}
                                    style={{ width: slideWidth }}
                                    className="min-w-[150px] bg-white rounded-2xl p-6 shadow-md"
                                >
                                    <div
                                        className={`w-14 h-14 ${client.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-3`}
                                    >
                                        {client.logo}
                                    </div>
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        {client.name}
                                    </h3>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Arrow */}
                    <button
                        onClick={moveRight}
                        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow p-3 rounded-full z-20"
                    >
                        ▶
                    </button>
                </div>
            </div>
            <svg
                className="rotate-180"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#c084fc" />   {/* purple-400 */}
                        <stop offset="100%" stopColor="#60a5fa" /> {/* blue-400 */}
                    </linearGradient>
                </defs>

                <path
                    fill="url(#waveGradient)"
                    d="M421.9,6.5c22.6-2.5,51.5,0.4,75.5,5.3c23.6,4.9,70.9,23.5,100.5,35.7
      c75.8,32.2,133.7,44.5,192.6,49.7c23.6,2.1,48.7,3.5,103.4-2.5c54.7-6,106.2-25.6,106.2-25.6V0H0v30.3c0,0,72,32.6,158.4,30.5
      c39.2-0.7,92.8-6.7,134-22.4c21.2-8.1,52.2-18.2,79.7-24.2C399.3,7.9,411.6,7.5,421.9,6.5z"
                ></path>
            </svg>

        </div>
    );
};

export default UnderHero;
