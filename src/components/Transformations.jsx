import React from 'react';
import { motion } from 'framer-motion';
import TiltedCard from './TiltedCard/TiltedCard';

const transformationImages = [
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=60", // Weight lifting
    "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=800&auto=format&fit=crop&q=60", // Focused training
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&auto=format&fit=crop&q=60", // Trainer/Result
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&auto=format&fit=crop&q=60", // Intense workout
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=60", // Muscles
    "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&auto=format&fit=crop&q=60", // Lifting
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&auto=format&fit=crop&q=60", // Bench press
    "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=800&auto=format&fit=crop&q=60", // Home workout result
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=60"  // Gym setting
];

const Transformations = () => {
    return (
        <section className="min-h-screen w-full bg-[#05060A] py-24 px-8 relative z-30 shadow-[0_-10px_80px_rgba(0,0,0,0.8)]">
            {/* Top Gradient to blend with OurPrograms (Black) */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none" />
            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl font-heading text-[#F5F5DC] mb-16 text-center tracking-wide"
            >
                TRANSFORMATIONS
            </motion.h2>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 mx-auto max-w-7xl">
                {transformationImages.map((src, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="break-inside-avoid flex justify-center"
                    >
                        <TiltedCard
                            imageSrc={src}
                            altText={`Transformation ${i + 1}`}
                            captionText={`Member Story ${i + 1}`}
                            containerHeight="420px"
                            containerWidth="300px"
                            imageHeight="400px"
                            imageWidth="300px"
                            rotateAmplitude={12}
                            scaleOnHover={1.05}
                            showMobileWarning={false}
                            showTooltip={true}
                            displayOverlayContent={true}
                            overlayContent={
                                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm p-3 rounded-lg border border-white/10">
                                    <p className="text-white font-bold text-sm">Transformation #{i + 1}</p>
                                    <p className="text-gray-300 text-xs">Lost 20lbs in 3 months</p>
                                </div>
                            }
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Transformations;
