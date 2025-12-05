import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { LogoLoop, MagicBentoCard } from './ReactBitsEffects';

/**
 * Mục đích: Component Skills với Magic Bento Grid và Logo Loop
 * Đầu vào: Không có
 * Đầu ra: JSX Element
 * Luồng sử dụng: Được render trong App.jsx
 */
const Skills = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const skillCategories = [
        {
            title: 'Frontend',
            skills: [
                { name: 'React', level: 95 },
                { name: 'TypeScript', level: 90 },
                { name: 'Next.js', level: 85 },
                { name: 'Tailwind CSS', level: 92 },
            ],
            glowColor: 'blue',
            size: 'normal',
        },
        {
            title: 'Backend',
            skills: [
                { name: 'Node.js', level: 88 },
                { name: 'Python', level: 80 },
                { name: 'PostgreSQL', level: 85 },
                { name: 'MongoDB', level: 82 },
            ],
            glowColor: 'purple',
            size: 'normal',
        },
        {
            title: 'Tools & DevOps',
            skills: [
                { name: 'Git', level: 90 },
                { name: 'Docker', level: 78 },
                { name: 'AWS', level: 75 },
                { name: 'Figma', level: 70 },
            ],
            glowColor: 'cyan',
            size: 'normal',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-900/5 to-transparent pointer-events-none" />

            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="container mx-auto px-6"
            >
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Kỹ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Năng</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
                </motion.div>

                {/* Magic Bento Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div key={catIndex} variants={itemVariants}>
                            <MagicBentoCard glowColor={category.glowColor} size={category.size}>
                                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
                                    {category.title}
                                </h3>
                                <div className="space-y-5">
                                    {category.skills.map((skill, skillIndex) => (
                                        <div key={skillIndex}>
                                            <div className="flex justify-between mb-2">
                                                <span className="text-slate-300">{skill.name}</span>
                                                <span className="text-blue-400">{skill.level}%</span>
                                            </div>
                                            <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                                                    transition={{ duration: 1.2, delay: catIndex * 0.2 + skillIndex * 0.1, ease: 'easeOut' }}
                                                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </MagicBentoCard>
                        </motion.div>
                    ))}
                </div>

                {/* Logo Loop */}
                <motion.div variants={itemVariants} className="mt-16">
                    <h3 className="text-center text-slate-400 mb-6 text-sm tracking-widest">TECHNOLOGIES I WORK WITH</h3>
                    <LogoLoop
                        logos={['⚛️', '🟨', '🟢', '🐍', '🐳', '☁️', '🎨', '⚡', '🔥', '💎', '🦀', '📦']}
                        speed={25}
                        direction="left"
                    />
                    <LogoLoop
                        logos={['🌐', '📱', '🖥️', '🔧', '🎯', '🚀', '💻', '🛡️', '📊', '🔗']}
                        speed={30}
                        direction="right"
                    />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Skills;
