import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GridDistortion = ({ children }) => {
    const gridRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const grid = gridRef.current;
        const container = containerRef.current;
        if (!grid || !container) return;

        // Create grid cells
        const rows = 10;
        const cols = 10;
        const totalCells = rows * cols;

        // Clear existing cells
        grid.innerHTML = '';

        for (let i = 0; i < totalCells; i++) {
            const cell = document.createElement('div');
            // Background matches WhyJoinUs section color (#1a1b25) to create seamless transition
            cell.className = 'w-full h-full bg-[#1a1b25]';
            grid.appendChild(cell);
        }

        const cells = grid.children;

        // Animate cells
        gsap.fromTo(cells,
            {
                scale: 1,
                opacity: 1
            },
            {
                scale: 0,
                opacity: 0,
                duration: 1,
                stagger: {
                    amount: 1.5,
                    grid: [rows, cols],
                    from: 'center'
                },
                ease: 'power4.inOut',
                scrollTrigger: {
                    trigger: container,
                    start: 'top bottom',
                    end: 'center center',
                    scrub: 1,
                    invalidateOnRefresh: true
                }
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-full">
            {/* Grid Overlay */}
            <div
                ref={gridRef}
                className="absolute inset-0 z-50 pointer-events-none"
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(10, 1fr)',
                    gridTemplateRows: 'repeat(10, 1fr)'
                }}
            >
            </div>

            {/* Content */}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </div>
    );
};

export default GridDistortion;
