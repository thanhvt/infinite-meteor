import React from 'react';
import { motion } from 'framer-motion';

/**
 * Mục đích: Component Aurora Background tạo hiệu ứng nền aurora borealis với chiều sâu
 * Đầu vào: children - các component con
 * Đầu ra: JSX Element với hiệu ứng aurora
 * Luồng sử dụng: Wrap toàn bộ App hoặc các section cần hiệu ứng
 */
const AuroraBackground = ({ children }) => {
    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-950">
            {/* Layer 1: Far background - Slow moving large gradients */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -top-1/2 -left-1/4 w-[150%] h-[150%] bg-gradient-radial from-blue-900/30 via-transparent to-transparent blur-3xl"
                />
                <motion.div
                    animate={{
                        x: [0, -80, 0],
                        y: [0, 80, 0],
                        scale: [1.1, 1, 1.1],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 5,
                    }}
                    className="absolute -bottom-1/2 -right-1/4 w-[150%] h-[150%] bg-gradient-radial from-purple-900/30 via-transparent to-transparent blur-3xl"
                />
            </div>

            {/* Layer 2: Mid-ground - Medium speed aurora waves */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        x: [0, 50, -50, 0],
                        y: [0, -30, 30, 0],
                        rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-0 left-1/4 w-96 h-[600px] bg-gradient-to-b from-cyan-500/20 via-blue-500/10 to-transparent blur-2xl transform -rotate-12"
                />
                <motion.div
                    animate={{
                        x: [0, -60, 60, 0],
                        y: [0, 40, -40, 0],
                        rotate: [0, -8, 8, 0],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 3,
                    }}
                    className="absolute top-1/4 right-1/4 w-80 h-[500px] bg-gradient-to-b from-violet-500/20 via-purple-500/10 to-transparent blur-2xl transform rotate-12"
                />
                <motion.div
                    animate={{
                        x: [0, 40, -40, 0],
                        y: [0, -50, 50, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 7,
                    }}
                    className="absolute bottom-1/4 left-1/3 w-72 h-[400px] bg-gradient-to-t from-emerald-500/15 via-teal-500/10 to-transparent blur-2xl transform -rotate-6"
                />
            </div>

            {/* Layer 3: Foreground - Fast moving particles/stars */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{
                            x: Math.random() * 100 + '%',
                            y: Math.random() * 100 + '%',
                            opacity: Math.random() * 0.5 + 0.2,
                        }}
                        animate={{
                            y: [null, '-20%', null],
                            opacity: [null, Math.random() * 0.8 + 0.2, null],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 5,
                        }}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                    />
                ))}
            </div>

            {/* Grid overlay for depth */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
                    backgroundSize: '50px 50px',
                }}
            />

            {/* Vignette effect for depth */}
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-slate-950/80 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default AuroraBackground;
