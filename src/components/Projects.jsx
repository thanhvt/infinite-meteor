import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';

/**
 * Mục đích: Component Projects hiển thị các dự án với hiệu ứng 3D tilt
 * Đầu vào: Không có
 * Đầu ra: JSX Element
 * Luồng sử dụng: Được render trong App.jsx
 */

const ProjectCard = ({ project, index }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    const handleMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(event.clientX - centerX);
        y.set(event.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group cursor-pointer perspective-1000"
        >
            <div className="glass rounded-2xl overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-blue-500/20">
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-700 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-6xl">
                        {project.emoji}
                    </div>
                    {/* Overlay on hover */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4"
                    >
                        <a
                            href="#"
                            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all"
                        >
                            <Github className="w-5 h-5" />
                        </a>
                        <a
                            href="#"
                            className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all"
                        >
                            <ExternalLink className="w-5 h-5" />
                        </a>
                    </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                            <span
                                key={techIndex}
                                className="px-3 py-1 text-xs bg-slate-800 text-purple-400 rounded-full"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'Nền tảng thương mại điện tử đầy đủ tính năng với thanh toán online, quản lý kho hàng và dashboard admin.',
            technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
            emoji: '🛒',
        },
        {
            title: 'Social Media App',
            description: 'Ứng dụng mạng xã hội realtime với chat, stories và news feed tùy chỉnh theo AI.',
            technologies: ['React Native', 'Firebase', 'Socket.io', 'TensorFlow'],
            emoji: '📱',
        },
        {
            title: 'Task Management Tool',
            description: 'Công cụ quản lý công việc theo phong cách Kanban với tính năng cộng tác team realtime.',
            technologies: ['Vue.js', 'Node.js', 'MongoDB', 'Docker'],
            emoji: '📋',
        },
        {
            title: 'AI Content Generator',
            description: 'Ứng dụng tạo nội dung sử dụng AI với khả năng viết blog, social media posts và email marketing.',
            technologies: ['Python', 'FastAPI', 'OpenAI', 'React'],
            emoji: '🤖',
        },
        {
            title: 'Crypto Dashboard',
            description: 'Dashboard theo dõi tiền điện tử realtime với biểu đồ, alerts và portfolio management.',
            technologies: ['React', 'D3.js', 'WebSocket', 'Redis'],
            emoji: '💰',
        },
        {
            title: 'Fitness Tracker',
            description: 'Ứng dụng theo dõi sức khỏe với workout plans, nutrition tracking và progress analytics.',
            technologies: ['React Native', 'GraphQL', 'PostgreSQL', 'Charts'],
            emoji: '💪',
        },
    ];

    return (
        <section id="projects" className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Background elements */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                className="absolute top-1/4 -right-32 w-64 h-64 border border-dashed border-blue-500/20 rounded-full pointer-events-none"
            />

            <div ref={ref} className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Dự <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Án</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
