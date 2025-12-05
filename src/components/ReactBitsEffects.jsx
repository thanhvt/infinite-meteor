import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Mục đích: Click Spark effect - tạo hiệu ứng spark khi click
 * Đầu vào: children
 * Đầu ra: JSX Element wrap với click spark effect
 */
export const ClickSpark = ({ children }) => {
    const [sparks, setSparks] = useState([]);

    const handleClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const newSparks = Array.from({ length: 8 }, (_, i) => ({
            id: Date.now() + i,
            x,
            y,
            angle: (360 / 8) * i,
        }));

        setSparks(prev => [...prev, ...newSparks]);

        // Xóa sparks sau animation
        setTimeout(() => {
            setSparks(prev => prev.filter(s => !newSparks.find(ns => ns.id === s.id)));
        }, 600);
    };

    return (
        <div className="relative" onClick={handleClick}>
            {children}
            <AnimatePresence>
                {sparks.map(spark => (
                    <motion.div
                        key={spark.id}
                        initial={{
                            x: spark.x,
                            y: spark.y,
                            scale: 1,
                            opacity: 1,
                        }}
                        animate={{
                            x: spark.x + Math.cos(spark.angle * Math.PI / 180) * 50,
                            y: spark.y + Math.sin(spark.angle * Math.PI / 180) * 50,
                            scale: 0,
                            opacity: 0,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full pointer-events-none"
                        style={{ left: 0, top: 0 }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

/**
 * Mục đích: Logo Loop - vô hạn scroll logos
 * Đầu vào: logos (array of strings/emojis), speed
 * Đầu ra: JSX Element với infinite scroll
 */
export const LogoLoop = ({
    logos = ['⚛️', '🟨', '🟢', '🐍', '🐳', '☁️', '🎨', '⚡', '🔥', '💎'],
    speed = 30,
    direction = 'left',
}) => {
    return (
        <div className="relative overflow-hidden py-4">
            <motion.div
                animate={{
                    x: direction === 'left' ? [0, -50 * logos.length] : [-50 * logos.length, 0],
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: 'loop',
                        duration: speed,
                        ease: 'linear',
                    },
                }}
                className="flex gap-8"
            >
                {[...logos, ...logos, ...logos].map((logo, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        className="flex-shrink-0 w-16 h-16 glass rounded-xl flex items-center justify-center text-3xl cursor-pointer"
                    >
                        {logo}
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

/**
 * Mục đích: Bubble Menu - menu với hiệu ứng bubble
 * Đầu vào: items (array of menu items)
 */
export const BubbleMenu = ({ items = [], onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30"
            >
                <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="text-2xl"
                >
                    +
                </motion.span>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 flex flex-col items-center gap-3"
                    >
                        {items.map((item, index) => (
                            <motion.button
                                key={index}
                                initial={{ scale: 0, y: 20 }}
                                animate={{
                                    scale: 1,
                                    y: 0,
                                    transition: { delay: index * 0.1, type: 'spring', stiffness: 300 }
                                }}
                                exit={{
                                    scale: 0,
                                    y: 20,
                                    transition: { delay: (items.length - index) * 0.05 }
                                }}
                                whileHover={{ scale: 1.15 }}
                                onClick={() => {
                                    onSelect?.(item);
                                    setIsOpen(false);
                                }}
                                className="w-12 h-12 rounded-full glass flex items-center justify-center text-xl hover:bg-blue-500/20 transition-colors"
                            >
                                {item.icon}
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

/**
 * Mục đích: Magic Bento Grid - grid với hover effects đẹp
 */
export const MagicBentoCard = ({
    children,
    className = '',
    glowColor = 'blue',
    size = 'normal' // normal, large, wide, tall
}) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const sizeClasses = {
        normal: 'col-span-1 row-span-1',
        large: 'col-span-2 row-span-2',
        wide: 'col-span-2 row-span-1',
        tall: 'col-span-1 row-span-2',
    };

    const glowColors = {
        blue: 'rgba(59, 130, 246, 0.5)',
        purple: 'rgba(147, 51, 234, 0.5)',
        cyan: 'rgba(6, 182, 212, 0.5)',
        emerald: 'rgba(16, 185, 129, 0.5)',
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            whileHover={{ scale: 1.02 }}
            className={`relative glass rounded-2xl p-6 overflow-hidden cursor-pointer group ${sizeClasses[size]} ${className}`}
        >
            {/* Glow effect following mouse */}
            <div
                className="absolute pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColors[glowColor]}, transparent 60%)`,
                    inset: 0,
                }}
            />

            {/* Border glow */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColors[glowColor]}, transparent 40%)`,
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                    WebkitMaskComposite: 'xor',
                    padding: '1px',
                }}
            />

            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
};

/**
 * Mục đích: Parallax Floating Elements
 */
export const FloatingElement = ({
    children,
    speed = 1,
    direction = 'up',
    className = ''
}) => {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const multiplier = direction === 'up' ? -1 : 1;
            setOffset(scrollY * speed * 0.1 * multiplier);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [speed, direction]);

    return (
        <motion.div
            style={{ y: offset }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default { ClickSpark, LogoLoop, BubbleMenu, MagicBentoCard, FloatingElement };
