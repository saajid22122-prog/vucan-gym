import { useState } from 'react';
import './Folder.css';

const darkenColor = (hex, percent) => {
    let color = hex.startsWith('#') ? hex.slice(1) : hex;
    if (color.length === 3) {
        color = color
            .split('')
            .map(c => c + c)
            .join('');
    }
    // Handle 8-digit hex (RR G G B B AA) - strip alpha for simple darkening
    if (color.length === 8) {
        color = color.slice(0, 6);
    }
    const num = parseInt(color, 16);
    let r = (num >> 16) & 0xff;
    let g = (num >> 8) & 0xff;
    let b = num & 0xff;
    r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
    g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
    b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

const Folder = ({ color = '#572806ff', size = 1, items = [], className = '', label = "Our Programs", subLabel = "", paperColors }) => {
    const maxItems = 3;
    const papers = items.slice(0, maxItems);
    while (papers.length < maxItems) {
        papers.push('Gym Program Placeholder');
    }

    const [open, setOpen] = useState(false);
    const [paperOffsets, setPaperOffsets] = useState(Array.from({ length: maxItems }, () => ({ x: 0, y: 0 })));

    const folderBackColor = darkenColor(color, 0.2); // Darker back
    // Slight variations for paper to look stacked
    const paper1 = paperColors?.[0] || '#d2d2deff';
    const paper2 = paperColors?.[1] || '#e4e2eaff';
    const paper3 = paperColors?.[2] || '#fafafaff';

    const handleClick = () => {
        setOpen(prev => !prev);
        if (open) {
            setPaperOffsets(Array.from({ length: maxItems }, () => ({ x: 0, y: 0 })));
        }
    };

    const handlePaperMouseMove = (e, index) => {
        if (!open) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const offsetX = (e.clientX - centerX) * 0.15;
        const offsetY = (e.clientY - centerY) * 0.15;
        setPaperOffsets(prev => {
            const newOffsets = [...prev];
            newOffsets[index] = { x: offsetX, y: offsetY };
            return newOffsets;
        });
    };

    const handlePaperMouseLeave = (e, index) => {
        setPaperOffsets(prev => {
            const newOffsets = [...prev];
            newOffsets[index] = { x: 0, y: 0 };
            return newOffsets;
        });
    };

    const folderStyle = {
        '--folder-color': color,
        '--folder-back-color': folderBackColor,
        '--paper-1': paper1,
        '--paper-2': paper2,
        '--paper-3': paper3
    };

    const folderClassName = `folder ${open ? 'open' : ''}`.trim();
    const scaleStyle = { transform: `scale(${size})` };

    return (
        <div style={scaleStyle} className={className}>
            <div className={folderClassName} style={folderStyle} onClick={handleClick}>
                <div className="folder__back">
                    {papers.map((item, i) => (
                        <div
                            key={i}
                            className={`paper paper-${i + 1}`}
                            onMouseMove={e => handlePaperMouseMove(e, i)}
                            onMouseLeave={e => handlePaperMouseLeave(e, i)}
                            style={
                                open
                                    ? {
                                        '--magnet-x': `${paperOffsets[i]?.x || 0}px`,
                                        '--magnet-y': `${paperOffsets[i]?.y || 0}px`
                                    }
                                    : {}
                            }
                        >
                            <div className="text-center p-2">
                                <h4 className="font-bold text-gray-800 text-sm mb-1">Gym Program</h4>
                                <p className="text-xs text-gray-600 leading-tight">{item}</p>
                            </div>
                        </div>
                    ))}
                    <div className="folder__front">
                        <div className="flex flex-col items-center justify-center transform -skew-x-[15deg] mt-8 w-full px-4">
                            <span className="folder__label">{label}</span>
                            {subLabel && <span className="folder__sublabel">{subLabel}</span>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Folder; 