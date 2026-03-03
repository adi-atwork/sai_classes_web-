import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, GraduationCap, Users } from 'lucide-react';

export default function Hero({ language }) {
    const content = {
        en: {
            subtitle: "EXCELLENCE IN EDUCATION",
            title1: "Where Your",
            title2: "Success Begins",
            desc: "Join Govindpuram's premier coaching institute where we transform young minds through personalized attention, expert faculty, and proven teaching methodologies for Classes 6th to 12th.",
            ctaPrimary: "Book Free Demo",
            ctaSecondary: "Explore Courses",
            stats: [
                { value: "500+", label: "Successful Students", icon: <Users className="text-brand-cyan" size={24} /> },
                { value: "95%", label: "Success Rate", icon: <GraduationCap className="text-brand-purple" size={24} /> },
                { value: "10+", label: "Years Experience", icon: <BookOpen className="text-brand-cyanLight" size={24} /> }
            ]
        },
        hi: {
            subtitle: "शिक्षा में उत्कृष्टता",
            title1: "जहाँ आपकी",
            title2: "सफलता शुरू होती है",
            desc: "गोविंदपुरम के प्रमुख कोचिंग संस्थान से जुड़ें जहाँ हम कक्षा 6 से 12 तक के लिए व्यक्तिगत ध्यान, विशेषज्ञ संकाय और सिद्ध शिक्षण विधियों के माध्यम से युवा दिमागों को बदलते हैं।",
            ctaPrimary: "मुफ़्त डेमो बुक करें",
            ctaSecondary: "कोर्स देखें",
            stats: [
                { value: "500+", label: "सफल छात्र", icon: <Users className="text-brand-cyan" size={24} /> },
                { value: "95%", label: "सफलता दर", icon: <GraduationCap className="text-brand-purple" size={24} /> },
                { value: "10+", label: "वर्षों का अनुभव", icon: <BookOpen className="text-brand-cyanLight" size={24} /> }
            ]
        }
    };

    const t = content[language];

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
            {/* Background with glowing orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-brand-cyan/20 rounded-full blur-[120px] animate-pulse-glow"></div>
                <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] animation-delay-2000 animate-pulse-glow"></div>
                {/* Subtle grid pattern background */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left space-y-8"
                    >
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full shadow-lg"
                        >
                            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
                            <span className="text-sm font-medium tracking-wider text-brand-cyanLight">{t.subtitle}</span>
                        </motion.div>

                        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
                            <span className="block text-white">{t.title1}</span>
                            <span className="block mt-2 text-gradient glow-cyan drop-shadow-sm pb-2">
                                {t.title2}
                            </span>
                        </h1>

                        <p className="max-w-2xl mx-auto lg:mx-0 text-lg sm:text-xl text-slate-300 leading-relaxed font-light">
                            {t.desc}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#contact"
                                className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-brand-cyan text-brand-navy rounded-full font-bold text-lg hover:bg-brand-cyanLight transition-all shadow-glow-cyan"
                            >
                                <span>{t.ctaPrimary}</span>
                                <ArrowRight className="ml-2" size={20} />
                            </motion.a>

                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#courses"
                                className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-transparent border-2 border-brand-purple text-white rounded-full font-bold text-lg hover:bg-brand-purple/10 hover:shadow-glow-purple transition-all"
                            >
                                {t.ctaSecondary}
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* Visual / Image / Abstract Element */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative lg:h-[600px] flex items-center justify-center"
                    >
                        {/* Glassmorphism Stats Cards Layout */}
                        <div className="grid grid-cols-2 gap-4 w-full max-w-lg mx-auto relative">

                            {t.stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                                    className={`glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 hover:-translate-y-2 ${index === 2 ? 'col-span-2' : ''}`}
                                >
                                    <div className="bg-white/10 p-4 rounded-full border border-white/5">
                                        {stat.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-3xl font-extrabold text-white">{stat.value}</h3>
                                        <p className="text-sm font-medium text-slate-400 mt-1 uppercase tracking-wider">{stat.label}</p>
                                    </div>
                                </motion.div>
                            ))}

                            {/* Decorative abstract elements behind cards */}
                            <div className="absolute -z-10 -top-10 -right-10 w-40 h-40 bg-brand-purple rounded-full mix-blend-screen filter blur-[80px] opacity-60"></div>
                            <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-brand-cyan rounded-full mix-blend-screen filter blur-[80px] opacity-60"></div>

                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
