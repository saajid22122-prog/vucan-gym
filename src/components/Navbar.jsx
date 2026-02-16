import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');

    const links = [
        { name: 'Home', id: 'home' },
        { name: 'Why Join Us', id: 'why-join-us' },
        { name: 'Programs', id: 'programs' },
        { name: 'Transformations', id: 'transformations' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = links.map(link => document.getElementById(link.id));
            const scrollPosition = window.scrollY + window.innerHeight / 3;

            for (const section of sections) {
                if (section && section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
                    setActiveSection(section.id);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 px-8 pointer-events-none">
            <div className="flex gap-8 items-center bg-black/40 px-8 py-3 rounded-full border border-white/10 backdrop-blur-md pointer-events-auto">
                {links.map((link) => (
                    <button
                        key={link.id}
                        onClick={() => scrollToSection(link.id)}
                        className="relative px-2 py-1"
                    >
                        {activeSection === link.id && (
                            <motion.div
                                layoutId="navbar-indicator"
                                className="absolute inset-0 bg-white/10 rounded-md"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span className={`relative z-10 text-sm font-['Cinzel'] font-bold tracking-wider transition-colors duration-300 ${activeSection === link.id ? 'text-[#C8A55F]' : 'text-gray-400 hover:text-white'}`}>
                            {link.name}
                        </span>
                    </button>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;
