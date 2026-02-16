import React from 'react';
import { motion } from 'motion/react';
import './PopCard.css';

const PopCard = ({ delay = 0, title, content, image }) => {
    return (
        <motion.div
            className="pop-card flex flex-col justify-end p-8 cursor-pointer group"
            initial={{ scale: 0.8, opacity: 0, y: 50, rotateX: 45 }}
            whileInView={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ amount: 0.3, margin: "-50px" }}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{
                type: "spring",
                stiffness: 250,
                damping: 20,
                mass: 1,
                delay: delay
            }}
        >
            {/* Background Image & Gradient */}
            <div className="absolute inset-0 z-0">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            </div>

            <div className="relative z-10">
                <h3 className="text-[#C8A55F] font-['Cinzel'] font-bold text-2xl mb-3 drop-shadow-sm group-hover:text-white transition-colors duration-300">
                    {title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed font-['Cinzel'] font-medium group-hover:text-gray-100 transition-colors duration-300 drop-shadow-md">
                    {content}
                </p>
            </div>
        </motion.div>
    );
};

export default PopCard;
