import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin } from 'lucide-react';

/**
 * Mục đích: Component Experience hiển thị timeline kinh nghiệm làm việc
 * Đầu vào: Không có
 * Đầu ra: JSX Element
 * Luồng sử dụng: Được render trong App.jsx
 */
const Experience = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const experiences = [
        {
            title: 'Senior Full Stack Developer',
            company: 'Tech Company A',
            location: 'Hà Nội, Việt Nam',
            period: '2022 - Hiện tại',
            description: 'Phát triển và maintain các ứng dụng web quy mô lớn, lead team 5 người, thiết kế kiến trúc hệ thống microservices.',
            technologies: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
        },
        {
            title: 'Full Stack Developer',
            company: 'Startup B',
            location: 'Hồ Chí Minh, Việt Nam',
            period: '2020 - 2022',
            description: 'Xây dựng MVP cho nhiều sản phẩm, tối ưu hiệu năng website, tích hợp payment gateway.',
            technologies: ['Vue.js', 'Python', 'MongoDB', 'Docker'],
        },
        {
            title: 'Frontend Developer',
            company: 'Agency C',
            location: 'Đà Nẵng, Việt Nam',
            period: '2018 - 2020',
            description: 'Thiết kế và phát triển giao diện web responsive, làm việc trực tiếp với khách hàng quốc tế.',
            technologies: ['React', 'SCSS', 'TypeScript', 'Figma'],
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, type: 'spring' } },
    };

    return (
        <section id="experience" className="py-24 bg-slate-900 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="container mx-auto px-6"
            >
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Kinh <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Nghiệm</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-slate-700" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className={`relative flex items-start mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-blue-500 border-4 border-slate-900 z-10">
                                <motion.div
                                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="absolute inset-0 rounded-full bg-blue-500"
                                />
                            </div>

                            {/* Content Card */}
                            <motion.div
                                whileHover={{ scale: 1.02, y: -5 }}
                                className={`ml-16 md:ml-0 md:w-5/12 glass rounded-2xl p-6 cursor-pointer ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                                    }`}
                            >
                                <div className="flex items-center gap-2 text-blue-400 text-sm mb-2">
                                    <Calendar className="w-4 h-4" />
                                    {exp.period}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                                <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                                    <MapPin className="w-4 h-4" />
                                    {exp.company} • {exp.location}
                                </div>
                                <p className="text-slate-400 text-sm mb-4">{exp.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="px-3 py-1 text-xs bg-slate-800 text-blue-400 rounded-full border border-slate-700"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Experience;
