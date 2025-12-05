import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

/**
 * Mục đích: Component AnimatedText sử dụng anime.js cho text animations
 * Đầu vào: text (string), className, delay, animation type
 * Đầu ra: JSX Element với animated text
 * Luồng sử dụng: Sử dụng trong Hero, section titles
 */
export const AnimatedText = ({
    text,
    className = '',
    delay = 0,
    animationType = 'fadeUp', // fadeUp, letterByLetter, wave, glitch
}) => {
    const textRef = useRef(null);
    const lettersRef = useRef([]);

    useEffect(() => {
        if (!textRef.current) return;

        const letters = lettersRef.current.filter(Boolean);

        switch (animationType) {
            case 'letterByLetter':
                anime({
                    targets: letters,
                    opacity: [0, 1],
                    translateY: [20, 0],
                    delay: anime.stagger(50, { start: delay }),
                    easing: 'easeOutExpo',
                    duration: 800,
                });
                break;

            case 'wave':
                anime({
                    targets: letters,
                    translateY: [0, -10, 0],
                    delay: anime.stagger(100, { start: delay }),
                    easing: 'easeInOutQuad',
                    duration: 1000,
                    loop: true,
                });
                break;

            case 'glitch':
                // Hiệu ứng glitch text
                anime.timeline({ loop: true })
                    .add({
                        targets: letters,
                        translateX: [0, -2, 2, 0],
                        opacity: [1, 0.8, 1],
                        duration: 100,
                        delay: anime.stagger(30, { start: delay + 2000 }),
                        easing: 'easeInOutQuad',
                    })
                    .add({
                        targets: letters,
                        translateX: 0,
                        opacity: 1,
                        duration: 3000,
                    });
                break;

            case 'fadeUp':
            default:
                anime({
                    targets: letters,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    rotateX: [-90, 0],
                    delay: anime.stagger(30, { start: delay }),
                    easing: 'easeOutExpo',
                    duration: 1200,
                });
                break;
        }
    }, [text, delay, animationType]);

    return (
        <span ref={textRef} className={`inline-block ${className}`}>
            {text.split('').map((char, index) => (
                <span
                    key={index}
                    ref={el => lettersRef.current[index] = el}
                    className="inline-block"
                    style={{ opacity: 0 }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </span>
            ))}
        </span>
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
    const textRef = useRef(null);
    const currentTextIndex = useRef(0);
    const isDeleting = useRef(false);
    const charIndex = useRef(0);

    useEffect(() => {
        const typeText = () => {
            const currentText = texts[currentTextIndex.current];

            if (!isDeleting.current) {
                // Đang gõ
                if (charIndex.current < currentText.length) {
                    if (textRef.current) {
                        textRef.current.textContent = currentText.substring(0, charIndex.current + 1);
                    }
                    charIndex.current++;
                    setTimeout(typeText, typingSpeed);
                } else {
                    // Hoàn thành gõ, đợi rồi xóa
                    setTimeout(() => {
                        isDeleting.current = true;
                        typeText();
                    }, 2000);
                }
            } else {
                // Đang xóa
                if (charIndex.current > 0) {
                    if (textRef.current) {
                        textRef.current.textContent = currentText.substring(0, charIndex.current - 1);
                    }
                    charIndex.current--;
                    setTimeout(typeText, deletingSpeed);
                } else {
                    // Hoàn thành xóa, chuyển text mới
                    isDeleting.current = false;
                    currentTextIndex.current = (currentTextIndex.current + 1) % texts.length;
                    setTimeout(typeText, 500);
                }
            }
        };

        typeText();
    }, [texts, typingSpeed, deletingSpeed]);

    return (
        <span className={`inline-flex items-center ${className}`}>
            <span ref={textRef} className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />
            <span className="ml-1 w-0.5 h-8 bg-blue-400 animate-pulse" />
        </span>
    );
};

/**
 * Mục đích: Component CountUp animation cho số
 */
export const CountUp = ({ end, duration = 2000, delay = 0, suffix = '' }) => {
    const countRef = useRef(null);

    useEffect(() => {
        const obj = { count: 0 };

        anime({
            targets: obj,
            count: end,
            round: 1,
            delay,
            duration,
            easing: 'easeOutExpo',
            update: () => {
                if (countRef.current) {
                    countRef.current.textContent = obj.count + suffix;
                }
            },
        });
    }, [end, duration, delay, suffix]);

    return <span ref={countRef}>0{suffix}</span>;
};

export default { AnimatedText, TypewriterText, CountUp };
