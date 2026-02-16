import React from 'react';
import { motion } from 'framer-motion';
import DecryptedText from './DecryptedText/DecryptedText';

const plans = [
    {
        name: "Standard",
        price: "₹1,500",
        period: "/month",
        features: [
            "Access to Gym Floor",
            "Locker Room Access",
            "1 Guest Pass/Month",
            "Free WiFi"
        ],
        highlight: false,
        delay: 0.1
    },
    {
        name: "Premium",
        price: "₹2,500",
        period: "/month",
        features: [
            "All Standard Features",
            "Unlimited Classes",
            "Sauna & Steam Room",
            "5 Guest Passes/Month",
            "Nutrition Consultation"
        ],
        highlight: true,
        delay: 0.2
    },
    {
        name: "Elite",
        price: "₹3,500",
        period: "/month",
        features: [
            "All Premium Features",
            "Personal Training (2x/mo)",
            "Private Locker",
            "Towel Service",
            "Priority Class Booking",
            "Merchandise Discount"
        ],
        highlight: false,
        delay: 0.3
    }
];

const CheckIcon = () => (
    <svg className="w-5 h-5 text-[#C8A55F] mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
);

const Plans = () => {
    return (
        <section className="min-h-screen w-full bg-[#1F2029] py-24 px-8 relative z-40 shadow-[0_-10px_80px_rgba(0,0,0,0.9)] flex flex-col items-center justify-center">
            {/* Top Gradient for Slider Depth */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none" />

            {/* Background Texture/Noise could go here */}

            <div className="relative z-30 max-w-7xl w-full mx-auto">
                <div className="mb-20 text-center">
                    <h2 className="text-5xl md:text-6xl font-heading font-bold text-white tracking-widest mb-4">
                        <DecryptedText
                            text="MEMBERSHIP PLANS"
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
                    <p className="text-gray-400 font-body text-lg max-w-2xl mx-auto">
                        Choose the path that fits your journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ margin: "-50px" }}
                            transition={{ duration: 0.5, delay: plan.delay }}
                            className={`relative p-8 rounded-2xl flex flex-col border ${plan.highlight ? 'border-[#C8A55F] bg-white/5' : 'border-white/10 bg-white/5'} backdrop-blur-sm group hover:bg-white/10 transition-colors duration-300`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#C8A55F] text-black font-bold px-4 py-1 rounded-full text-sm tracking-wider uppercase">
                                    Most Popular
                                </div>
                            )}

                            <h3 className={`text-2xl font-heading font-bold mb-2 ${plan.highlight ? 'text-[#C8A55F]' : 'text-white'}`}>
                                {plan.name}
                            </h3>
                            <div className="flex items-baseline mb-8">
                                <span className="text-4xl font-bold text-white tracking-tight">{plan.price}</span>
                                <span className="text-gray-400 ml-2 text-sm">{plan.period}</span>
                            </div>

                            <ul className="flex-1 space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start text-gray-300 text-sm font-body">
                                        <CheckIcon />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 rounded-xl font-bold tracking-wide uppercase transition-all duration-300 ${plan.highlight
                                ? 'bg-[#C8A55F] text-black hover:bg-[#b08d48] hover:scale-105 shadow-lg shadow-[#C8A55F]/20'
                                : 'bg-transparent border border-white/20 text-white hover:bg-white hover:text-black'
                                }`}>
                                Join Now
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Location Section */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-32 text-center"
                >
                    <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                        TRAIN WITH US IN <span className="text-[#C8A55F]">CHENNAI</span>
                    </h3>
                    <p className="text-gray-400 text-lg mb-8">
                        2nd Avenue, Anna Nagar, Chennai, Tamil Nadu 600040
                    </p>
                    <a
                        href="https://www.google.com/maps/search/?api=1&query=Anna+Nagar+Chennai+Gym"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-white/10 hover:bg-[#C8A55F] hover:text-black text-white border border-[#C8A55F] px-8 py-3 rounded-full font-bold tracking-wider transition-all duration-300"
                    >
                        GET DIRECTIONS
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Plans;
