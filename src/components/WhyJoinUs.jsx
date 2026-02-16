import React, { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import PopCard from './PopCard/PopCard';
import Plasma from './Plasma/Plasma';

import TypewriterTitle from './TypewriterTitle';

gsap.registerPlugin(ScrollTrigger);

const WhyJoinUs = () => {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} className="min-h-screen w-full bg-[#1a1b25] relative overflow-hidden pt-32 pb-24 px-8 flex flex-col items-center justify-start z-10 sticky top-0">
            {/* Top Gradient to blend with Hero (Black) */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none" />

            {/* Bottom Gradient to blend with OurPrograms (Black) */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-20 pointer-events-none" />

            {/* Plasma Background */}
            <div className="absolute inset-0 z-0 opacity-70 pointer-events-none">
                <Plasma
                    color="#C8A55F"
                    scale={2}
                    speed={0.5}
                />
            </div>



            <TypewriterTitle text="WHY JOIN US?" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 w-full max-w-7xl px-4">
                <PopCard
                    title="Elite Equipment"
                    content="Hammer Strength & Arsenal Strength machinery for optimal biomechanics."
                    image="/assets/images/popcards/elite_equipment.png"
                    delay={0.1}
                />
                <PopCard
                    title="Expert Coaching"
                    content="Guidance from certified biomechanics specialists committed to your progress."
                    image="/assets/images/popcards/expert_coaching.png"
                    delay={0.2}
                />
                <PopCard
                    title="24/7 Access"
                    content="Train on your schedule, day or night, with secure keycard entry."
                    image="/assets/images/popcards/access_247.png"
                    delay={0.3}
                />
                <PopCard
                    title="Community"
                    content="A tribe of dedicated athletes pushing limits and supporting each other."
                    image="/assets/images/popcards/community.png"
                    delay={0.4}
                />
            </div>
        </section>
    );
};

export default WhyJoinUs;
