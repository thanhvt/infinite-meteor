import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Briefcase, GraduationCap } from 'lucide-react';

/**
 * Mục đích: Component About hiển thị thông tin giới thiệu bản thân
 * Đầu vào: Không có
 * Đầu ra: JSX Element
 * Luồng sử dụng: Được render trong App.jsx
 */
const About = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    const stats = [
        { icon: <Code className="w-6 h-6" />, value: '5+', label: 'Năm kinh nghiệm' },
        { icon: <Briefcase className="w-6 h-6" />, value: '50+', label: 'Dự án hoàn thành' },
        { icon: <GraduationCap className="w-6 h-6" />, value: '10+', label: 'Chứng chỉ' },
    ];

    return (
        <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="container mx-auto px-6"
            >
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Về <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Tôi</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Avatar/Image Placeholder */}
                    <motion.div variants={itemVariants} className="relative group">
                        <div className="w-80 h-80 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                            <div className="w-full h-full rounded-2xl bg-slate-800 flex items-center justify-center overflow-hidden">
                                <div className="text-8xl">👨‍💻</div>
                            </div>
                        </div>
                        {/* Floating decoration */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                            className="absolute -top-4 -right-4 w-20 h-20 border-2 border-dashed border-blue-400/50 rounded-full"
                        />
                    </motion.div>

                    {/* Text Content */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-2xl font-semibold text-white mb-4">
                            Xin chào! Tôi là một Full Stack Developer
                        </h3>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            Với hơn 5 năm kinh nghiệm trong lĩnh vực phát triển phần mềm, tôi đam mê tạo ra những trải nghiệm web đẹp mắt và hiệu quả.
                            Tôi chuyên về React, Node.js và các công nghệ hiện đại.
                        </p>
                        <p className="text-slate-400 mb-8 leading-relaxed">
                            Tôi tin rằng code tốt không chỉ hoạt động đúng mà còn phải dễ đọc, dễ bảo trì và mang lại giá trị thực sự cho người dùng.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="glass rounded-xl p-4 text-center cursor-pointer"
                                >
                                    <div className="text-blue-400 mb-2 flex justify-center">{stat.icon}</div>
                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                    <div className="text-xs text-slate-400">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
