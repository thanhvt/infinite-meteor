import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedText, TypewriterText } from './AnimeEffects';
import { ClickSpark, FloatingElement } from './ReactBitsEffects';

/**
 * Mục đích: Hero section với advanced animations sử dụng anime.js và custom effects
 * Đầu vào: Không có
 * Đầu ra: JSX Element
 * Luồng sử dụng: Được render trong App.jsx
 */
const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Animated Background Shapes với parallax */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Floating orbs với depth */}
                <FloatingElement speed={2} direction="up" className="absolute -top-20 -left-20">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 180, 360],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
                    />
                </FloatingElement>

                <FloatingElement speed={1.5} direction="down" className="absolute top-1/3 -right-32">
                    <motion.div
                        animate={{
                            scale: [1, 1.5, 1],
                            rotate: [0, -90, 0],
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                        className="w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"
                    />
                </FloatingElement>

                <FloatingElement speed={3} direction="up" className="absolute bottom-1/4 left-1/4">
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            x: [-50, 50, -50],
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl"
                    />
                </FloatingElement>

                {/* Animated grid lines với depth */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.03 }}
                    transition={{ delay: 1, duration: 2 }}
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
            `,
                        backgroundSize: '100px 100px',
                        transform: 'perspective(500px) rotateX(60deg)',
                        transformOrigin: 'center top',
                    }}
                />

                {/* Shooting stars */}
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ x: '-10%', y: `${20 + i * 15}%`, opacity: 0 }}
                        animate={{
                            x: '110%',
                            y: `${40 + i * 15}%`,
                            opacity: [0, 1, 1, 0],
                        }}
                        transition={{
                            duration: 3,
                            delay: i * 4 + Math.random() * 2,
                            repeat: Infinity,
                            repeatDelay: 10,
                            ease: 'linear',
                        }}
                        className="absolute w-20 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-cyan-400"
                        style={{ filter: 'blur(1px)' }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-blue-400 font-medium text-xl mb-4"
                >
                    <AnimatedText text="Hello, I'm" animationType="letterByLetter" delay={200} />
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight"
                >
                    <AnimatedText text="Thanh Vu" animationType="fadeUp" delay={500} />
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="text-2xl md:text-3xl text-slate-400 mb-10 h-12 flex justify-center items-center"
                >
                    <span className="mr-2">I'm a </span>
                    <TypewriterText
                        texts={['Full Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Creative Coder']}
                        typingSpeed={80}
                        deletingSpeed={40}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2 }}
                    className="flex justify-center gap-6"
                >
                    <ClickSpark>
                        <a href="#projects" className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium transition-all hover:scale-105 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50">
                            View Work
                        </a>
                    </ClickSpark>
                    <ClickSpark>
                        <a href="#contact" className="px-8 py-3 rounded-full border border-slate-600 hover:border-blue-400 text-slate-300 hover:text-blue-400 transition-all hover:scale-105 glass">
                            Contact Me
                        </a>
                    </ClickSpark>
                </motion.div>
            </div>

            {/* Advanced Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex flex-col items-center text-slate-500"
                >
                    <span className="text-xs mb-2 tracking-widest">SCROLL</span>
                    <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center p-1">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                        />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
