import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const underlineRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 50%", // triggers at middle of screen
                toggleActions: "play none none reverse",
            },
        });

        // Underline reveal
        tl.fromTo(
            underlineRef.current,
            { width: "20%" },
            {
                width: "120px",
                duration: 0.6,
                ease: "power2.out",
            }
        );

        // Text coming from underline
        tl.fromTo(
            textRef.current,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power3.out",
            },
            "-=0.3"
        );
    }, []);

    return (
        <div ref={containerRef} className="py-20 container mx-auto px-10">
            <div className=" flex items-center justify-center" >
                <div className="text-center">
                    <h1 ref={textRef}
                        className="text-5xl font-bold bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text opacity-0">
                        About Us
                    </h1>
                    <div
                        ref={underlineRef}
                        className="h-[3px] bg-red-600 mx-auto mb-2 rounded-full"></div>
                </div>
            </div>
            <p className=" text-xl py-7">Unlock the full potential of influencer marketing with TCE, the Global Largest MCN & KOL Marketing Company. At TCE, we lead the way in bridging the gap between influencers and brands, driven by a commitment to ROI and fueled by intelligence. Our journey began in 2014 as a Software Developing company, and today, we stand at the forefront of the digital media marketing world.</p>
            <div className="grid-row-2 grid gap-5 text-center">
                <div className="grid-cols-2 grid gap-5">
                    <div > <strong className="text-3xl bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text ">1. MNC & MNC</strong>
                        <div className="py-4">
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt animi eaque tempora accusantium laudantium eius cupiditate labore ea earum nulla consequatur numquam, aperiam veniam architecto aliquam id magnam odio culpa!</p>
                        </div>
                    </div>
                    <div > <strong className="text-3xl bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">2. MNC & MNC</strong>
                        <div className="py-4">
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. At eveniet repudiandae ab fugit repellat nesciunt provident omnis. Corrupti unde soluta quaerat. Minima perferendis doloribus nemo corporis veritatis officiis nostrum assumenda.</p>
                        </div>
                    </div>

                </div>
                <div className="grid-cols-2 grid">
                    <div> <strong className="text-3xl bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">3. MNC & MNC</strong>
                        <div className="py-4">
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt animi eaque tempora accusantium laudantium eius cupiditate labore ea earum nulla consequatur numquam, aperiam veniam architecto aliquam id magnam odio culpa!</p></div></div>
                    <div> <strong className="text-3xl bg-linear-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">4. MNC & MNC</strong>
                        <div className="py-4">
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. At eveniet repudiandae ab fugit repellat nesciunt provident omnis. Corrupti unde soluta quaerat. Minima perferendis doloribus nemo corporis veritatis officiis nostrum assumenda.</p></div></div>

                </div>



            </div>
        </div>
    );
};

export default About;
