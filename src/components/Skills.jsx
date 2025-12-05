import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/**
 * Mục đích: Component Skills hiển thị các kỹ năng với thanh progress animated
 * Đầu vào: Không có
 * Đầu ra: JSX Element
 * Luồng sử dụng: Được render trong App.jsx
 */
const Skills = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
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
        },
        {
            title: 'Backend',
            skills: [
                { name: 'Node.js', level: 88 },
                { name: 'Python', level: 80 },
                { name: 'PostgreSQL', level: 85 },
                { name: 'MongoDB', level: 82 },
            ],
        },
        {
            title: 'Tools & Others',
            skills: [
                { name: 'Git', level: 90 },
                { name: 'Docker', level: 78 },
                { name: 'AWS', level: 75 },
                { name: 'Figma', level: 70 },
            ],
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    };

    return (
        <section id="skills" className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/5 to-transparent pointer-events-none" />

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

                <div className="grid md:grid-cols-3 gap-8">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={catIndex}
                            variants={itemVariants}
                            className="glass rounded-2xl p-6"
                        >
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
                                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                                                transition={{ duration: 1, delay: catIndex * 0.2 + skillIndex * 0.1 }}
                                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Floating Tech Icons */}
                <div className="mt-16 flex flex-wrap justify-center gap-4">
                    {['⚛️', '🟨', '🟢', '🐍', '🐳', '☁️', '🎨'].map((icon, index) => (
                        <motion.div
                            key={index}
                            animate={{
                                y: [0, -10, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: index * 0.2,
                            }}
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            className="w-16 h-16 glass rounded-xl flex items-center justify-center text-3xl cursor-pointer"
                        >
                            {icon}
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
