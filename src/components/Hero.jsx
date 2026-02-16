import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 240;
const currentFrame = (index) =>
    `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

const Hero = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const imagesRef = useRef([]);
    const frameIndexRef = useRef(0);

    useEffect(() => {
        // Preload images
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImagesLoaded(true);
                }
            };
            img.onerror = () => {
                console.error(`Failed to load frame ${i}`);
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImagesLoaded(true);
                }
            };
            imagesRef.current[i - 1] = img; // Store at 0-based index
        }
    }, []);

    const renderFrame = (index) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        const img = imagesRef.current[index];

        if (!img) return;

        // Calculate contain fit
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(
            img,
            0, 0, img.width, img.height,
            centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        );
    };

    useLayoutEffect(() => {
        if (!imagesLoaded) return;

        const ctx = gsap.context(() => {
            const frameObj = { index: 0 };

            gsap.to(frameObj, {
                index: frameCount - 1,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom bottom", // Scroll distance for the animation
                    scrub: 0, // Instant scrubbing to ensure video frame syncs exactly with scroll position
                },
                onUpdate: () => {
                    frameIndexRef.current = Math.floor(frameObj.index); // Update ref
                    renderFrame(frameIndexRef.current);
                }
            });

            // Initial render
            renderFrame(0);

        }, containerRef);

        return () => ctx.revert();
    }, [imagesLoaded]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            if (imagesLoaded) {
                renderFrame(frameIndexRef.current); // Use ref if available, or just rely on scroll
            }
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [imagesLoaded]);

    return (
        <div ref={containerRef} className="relative h-[300vh] w-full">
            <div className="fixed top-0 left-0 w-full h-screen z-0 overflow-hidden flex flex-col justify-between p-8 md:p-12 bg-black">

                {/* Background Canvas */}
                <div className="absolute inset-0 z-0">
                    <canvas ref={canvasRef} className="w-full h-full object-cover opacity-80" />
                    <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
                </div>

                {/* Header */}
                <header className="relative z-10 flex justify-between items-start">
                    <div className="text-5xl font-heading font-bold text-[#F5F5DC] tracking-tighter">
                        VUCAN
                    </div>
                    <nav className="flex gap-4">
                        {['About Us', 'Merchandise', 'Join Us', 'Sign In'].map((item) => (
                            <button key={item} className="px-6 py-2 rounded-full border border-[#F5F5DC]/30 text-[#F5F5DC] text-sm hover:bg-[#F5F5DC]/10 transition-colors uppercase tracking-wider backdrop-blur-sm">
                                {item}
                            </button>
                        ))}
                    </nav>
                </header>

                {/* Footer Content */}
                <div className="relative z-10 mt-auto">
                    <h1 className="text-6xl md:text-8xl font-heading font-bold text-[#F5F5DC] leading-none tracking-wide opacity-90">
                        STRENGTH.<br />
                        DISCIPLINE.<br />
                        LEGACY.
                    </h1>
                </div>
            </div>
        </div>
    );
};

export default Hero;