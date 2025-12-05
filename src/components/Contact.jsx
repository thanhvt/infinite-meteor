import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import { MagicBentoCard, ClickSpark, BubbleMenu } from './ReactBitsEffects';

/**
 * Mục đích: Component Contact với BubbleMenu và enhanced effects
 * Đầu vào: Không có
 * Đầu ra: JSX Element
 * Luồng sử dụng: Được render trong App.jsx
 */
const Contact = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Gửi form:', formData);
    };

    const contactInfo = [
        { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'thanhvu@example.com' },
        { icon: <Phone className="w-5 h-5" />, label: 'Điện thoại', value: '+84 123 456 789' },
        { icon: <MapPin className="w-5 h-5" />, label: 'Địa chỉ', value: 'Hà Nội, Việt Nam' },
    ];

    const socialLinks = [
        { icon: '🐙', href: '#', label: 'GitHub' },
        { icon: '💼', href: '#', label: 'LinkedIn' },
        { icon: '🐦', href: '#', label: 'Twitter' },
        { icon: '📸', href: '#', label: 'Instagram' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
            </div>

            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="container mx-auto px-6 relative z-10"
            >
                <motion.div variants={itemVariants} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Liên <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Hệ</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6" />
                    <p className="text-slate-400 max-w-md mx-auto">
                        Bạn có dự án muốn hợp tác? Hãy liên hệ với tôi ngay!
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info với MagicBentoCard */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-2xl font-semibold text-white mb-8">Thông tin liên hệ</h3>
                        <div className="space-y-4">
                            {contactInfo.map((info, index) => (
                                <MagicBentoCard key={index} glowColor={['blue', 'purple', 'cyan'][index]}>
                                    <div className="flex items-center gap-4 text-slate-300">
                                        <div className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center text-blue-400">
                                            {info.icon}
                                        </div>
                                        <div>
                                            <div className="text-sm text-slate-500">{info.label}</div>
                                            <div className="text-white">{info.value}</div>
                                        </div>
                                    </div>
                                </MagicBentoCard>
                            ))}
                        </div>

                        {/* Bubble Menu cho Social Links */}
                        <div className="mt-10 flex items-center gap-6">
                            <span className="text-lg font-medium text-white">Theo dõi tôi</span>
                            <BubbleMenu
                                items={socialLinks}
                                onSelect={(item) => console.log('Selected:', item.label)}
                            />

                            {/* Regular social links */}
                            <div className="flex gap-3 ml-auto">
                                {[Github, Linkedin, Twitter].map((Icon, index) => (
                                    <motion.a
                                        key={index}
                                        href="#"
                                        whileHover={{ scale: 1.1, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="w-10 h-10 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors"
                                    >
                                        <Icon className="w-5 h-5" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form với ClickSpark */}
                    <motion.div variants={itemVariants}>
                        <MagicBentoCard glowColor="purple">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="relative group">
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Họ và tên"
                                        className="w-full px-4 py-4 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all focus:shadow-lg focus:shadow-blue-500/10"
                                        required
                                    />
                                </div>
                                <div className="relative group">
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Email"
                                        className="w-full px-4 py-4 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all focus:shadow-lg focus:shadow-blue-500/10"
                                        required
                                    />
                                </div>
                                <div className="relative group">
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        placeholder="Tin nhắn của bạn..."
                                        rows={5}
                                        className="w-full px-4 py-4 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all resize-none focus:shadow-lg focus:shadow-blue-500/10"
                                        required
                                    />
                                </div>
                                <ClickSpark>
                                    <motion.button
                                        type="submit"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-xl text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/30 transition-shadow"
                                    >
                                        <Send className="w-5 h-5" />
                                        Gửi tin nhắn
                                    </motion.button>
                                </ClickSpark>
                            </form>
                        </MagicBentoCard>
                    </motion.div>
                </div>

                {/* Footer */}
                <motion.div
                    variants={itemVariants}
                    className="text-center mt-20 pt-10 border-t border-slate-800"
                >
                    <p className="text-slate-500">
                        © 2024 ThanhVu. Made with ❤️ and React + Anime.js
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Contact;
