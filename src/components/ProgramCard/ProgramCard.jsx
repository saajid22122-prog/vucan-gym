import React from 'react';
import { motion } from 'framer-motion';
import './ProgramCard.css';

const ProgramCard = ({ title, description, detailedDescription, image, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 150, scale: 0.5 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, type: "spring", bounce: 0.4 }}
            className="program-card group"
        >
            {/* Background Image Container - Initially Hidden (Black) */}
            <div className="absolute inset-0 z-0 overflow-hidden bg-black">
                <motion.img
                    src={image}
                    alt={title}
                    initial={{ opacity: 0, scale: 1.2 }}
                    whileHover={{ opacity: 1, scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full h-full object-cover grayscale-[0.2]"
                />
                {/* Dark Gradient Overlay - Only visible when image is revealed */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-[1]"
                />
            </div>

            <div className="program-card-content">
                <motion.h3
                    className="text-3xl font-['Cinzel'] font-bold text-white mb-6 uppercase tracking-widest group-hover:text-[#C8A55F] transition-colors duration-500 text-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: delay + 0.2, duration: 0.5 }}
                >
                    {title}
                </motion.h3>

                <div className="relative w-full h-32 flex items-center justify-center">
                    {/* Short Description - Fades OUT on hover */}
                    <motion.p
                        className="absolute inset-0 text-gray-400 font-['Cinzel'] text-sm tracking-wide leading-relaxed text-center group-hover:opacity-0 transition-all duration-300"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: delay + 0.3 }}
                    >
                        {description}
                    </motion.p>

                    {/* Detailed Description - Fades IN on hover */}
                    <motion.p
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 text-gray-200 font-['Cinzel'] text-sm tracking-wider leading-relaxed text-center transition-all duration-500 pointer-events-none"
                    >
                        {detailedDescription}
                    </motion.p>
                </div>
            </div>
        </motion.div>
    );
};

export default ProgramCard;
