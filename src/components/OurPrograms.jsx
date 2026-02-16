import { useState } from 'react';
import Silk from './Silk/Silk';
import BounceCards from './BounceCards/BounceCards';
import DecryptedText from './DecryptedText/DecryptedText';
import { motion, AnimatePresence } from 'framer-motion';

const programs = [
    {
        title: "Hypertrophy",
        description: "Advanced muscle building techniques designed for maximum growth.",
        detailedDescription: "Unleash your genetic potential with our Hypertrophy program. We focus on high-volume training, mechanical tension, and metabolic stress to stimulate maximum muscle fiber recruitment and sustained growth.",
        image: "/assets/images/programs/hypertrophy.png"
    },
    {
        title: "Conditioning",
        description: "High-intensity intervals to shred fat and boost endurance.",
        detailedDescription: "Elevate your cardiovascular ceiling and incinerate body fat. Our Conditioning program utilizes explosive movements, HIIT protocols, and functional patterns to build a body that's as fit as it is powerful.",
        image: "/assets/images/programs/conditioning.png"
    },
    {
        title: "Mobility",
        description: "Enhance flexibility and prevent injury with yoga-inspired flows.",
        detailedDescription: "Restoration is the foundation of performance. Our Mobility program combines dynamic stretching, joint mobilization, and breathwork to unlock your range of motion, prevent injury, and accelerate recovery.",
        image: "/assets/images/programs/mobility.png"
    }
];

const transformStyles = [
    "rotate(-5deg) translate(-120px)",
    "rotate(0deg)",
    "rotate(5deg) translate(120px)"
];

const OurPrograms = () => {
    const [activeIndex, setActiveIndex] = useState(1);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <section className="min-h-screen w-full bg-[#8686AC] relative overflow-hidden flex flex-col items-center justify-center py-24 px-8 sticky top-0 z-20 shadow-[0_-10px_80px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-0 z-0 opacity-80">
                <Silk
                    speed={20}
                    scale={1}
                    color="#C8A55F"
                    noiseIntensity={0.2}
                    rotation={1.5}
                />
            </div>

            {/* Top Gradient for Slider Depth */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none" />

            <motion.div
                className="w-full max-w-7xl flex flex-col items-center relative z-10"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ margin: "-50px" }}
            >
                <div className="mb-12">
                    <h2 className="text-5xl md:text-6xl font-['Gasdrifo'] font-bold text-[#000000] tracking-widest text-center">
                        <DecryptedText
                            text="OUR PROGRAMS"
                            animateOn="view"
                            revealDirection="center"
                            speed={100}
                            maxIterations={20}
                            characters="ABCD1234!?"
                            className="revealed"
                            parentClassName="all-letters"
                            encryptedClassName="encrypted"
                        />
                    </h2>
                </div>

                <motion.div className="mb-12 w-full flex justify-center" variants={itemVariants}>
                    <BounceCards
                        className="custom-bounceCards"
                        images={programs.map(p => p.image)}
                        containerWidth={600}
                        containerHeight={350}
                        animationDelay={0.5}
                        animationStagger={0.1}
                        easeType="elastic.out(1, 0.5)"
                        transformStyles={transformStyles}
                        enableHover={true}
                        onHover={(index) => setActiveIndex(index)}
                    />
                </motion.div>

                <motion.div className="w-full max-w-4xl text-center min-h-[200px] px-4" variants={itemVariants}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col items-center"
                        >
                            <h3 className="text-4xl font-['Cinzel'] font-bold text-[#C8A55F] mb-4 uppercase tracking-widest drop-shadow-lg">
                                {programs[activeIndex].title}
                            </h3>
                            <p className="text-black font-['Cinzel'] text-lg tracking-wide mb-4 max-w-xl font-bold">
                                {programs[activeIndex].description}
                            </p>
                            <p className="text-black font-['Cinzel'] text-sm tracking-widest leading-relaxed max-w-2xl italic font-medium">
                                {programs[activeIndex].detailedDescription}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default OurPrograms;
