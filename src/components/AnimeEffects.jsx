import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Mục đích: Component AnimatedText sử dụng Framer Motion thay anime.js
 * Đầu vào: text (string), className, delay, animation type
 * Đầu ra: JSX Element với animated text
 * Luồng sử dụng: Sử dụng trong Hero, section titles
 */
export const AnimatedText = ({
    text,
    className = '',
    delay = 0,
    animationType = 'fadeUp', // fadeUp, letterByLetter, wave
}) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: animationType === 'letterByLetter' ? 0.03 : 0.05,
                delayChildren: delay / 1000,
            },
        },
    };

    const letterVariants = {
        fadeUp: {
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        },
        letterByLetter: {
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        },
        wave: {
            hidden: { opacity: 0, y: 20 },
            visible: {
                opacity: 1,
                y: [0, -10, 0],
                transition: { duration: 0.6, repeat: Infinity, repeatDelay: 2 },
            },
        },
    };

    return (
        <motion.span
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={`inline-block ${className}`}
        >
            {text.split('').map((char, index) => (
                <motion.span
                    key={index}
                    variants={letterVariants[animationType] || letterVariants.fadeUp}
                    className="inline-block"
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
            ))}
        </motion.span>
    );
};

/**
 * Mục đích: Component TypewriterText với cursor animation
 * Đầu vào: texts (array), typingSpeed, deletingSpeed
 * Đầu ra: JSX Element với typewriter effect
 */
export const TypewriterText = ({
    texts = ['Developer', 'Designer', 'Creator'],
    typingSpeed = 100,
    deletingSpeed = 50,
    className = '',
}) => {
    const [displayText, setDisplayText] = useState('');
    const [textIndex, setTextIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentText = texts[textIndex];

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                // Đang gõ
                if (displayText.length < currentText.length) {
                    setDisplayText(currentText.slice(0, displayText.length + 1));
                } else {
                    // Hoàn thành gõ, đợi rồi xóa
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                // Đang xóa
                if (displayText.length > 0) {
                    setDisplayText(displayText.slice(0, -1));
                } else {
                    // Hoàn thành xóa, chuyển text mới
                    setIsDeleting(false);
                    setTextIndex((prev) => (prev + 1) % texts.length);
                }
            }
        }, isDeleting ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed]);

    return (
        <span className={`inline-flex items-center ${className}`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 font-semibold">
                {displayText}
            </span>
            <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="ml-1 w-0.5 h-8 bg-blue-400"
            />
        </span>
    );
};

/**
 * Mục đích: Component CountUp animation cho số
 */
export const CountUp = ({ end, duration = 2, delay = 0, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const startTimeout = setTimeout(() => {
            setStarted(true);
        }, delay);

        return () => clearTimeout(startTimeout);
    }, [delay]);

    useEffect(() => {
        if (!started) return;

        const startTime = Date.now();
        const endTime = startTime + duration * 1000;

        const updateCount = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / (duration * 1000), 1);
            // Easing function: easeOutExpo
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setCount(Math.round(eased * end));

            if (now < endTime) {
                requestAnimationFrame(updateCount);
            }
        };

        requestAnimationFrame(updateCount);
    }, [started, end, duration]);

    return <span>{count}{suffix}</span>;
};

export default { AnimatedText, TypewriterText, CountUp };
