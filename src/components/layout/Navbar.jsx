import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

const navLinks = [
    { id: 'hero', en: 'Home', hi: 'होम' },
    { id: 'about', en: 'About Us', hi: 'हमारे बारे में' },
    { id: 'courses', en: 'Courses', hi: 'कोर्स' },
    { id: 'facilities', en: 'Library & Hostel', hi: 'पुस्तकालय और हॉस्टल' },
    { id: 'contact', en: 'Contact', hi: 'संपर्क' },
];

export default function Navbar({ language, toggleLanguage }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    return (
        <nav className={cn(
            'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
            scrolled ? 'glass py-3' : 'bg-transparent py-5'
        )}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo area */}
                    <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan to-brand-purple">
                            SAI CLASSES
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollToSection(link.id)}
                                className="text-sm font-medium hover:text-brand-cyan transition-colors"
                            >
                                {language === 'en' ? link.en : link.hi}
                            </button>
                        ))}

                        <button
                            onClick={toggleLanguage}
                            className="flex items-center space-x-1 text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors"
                        >
                            <Globe size={16} />
                            <span>{language === 'en' ? 'HI' : 'EN'}</span>
                        </button>

                        <a href="tel:07835850377" className="flex items-center space-x-2 bg-brand-cyan hover:bg-brand-cyanLight text-brand-navy px-4 py-2 rounded-full font-semibold transition-all shadow-glow-cyan">
                            <PhoneCall size={18} />
                            <span>Call Now</span>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-brand-cyan">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden glass absolute top-full left-0 right-0 mt-2 p-4 mx-4 rounded-xl flex flex-col space-y-4"
                    >
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollToSection(link.id)}
                                className="text-left py-2 text-base font-medium border-b border-white/5"
                            >
                                {language === 'en' ? link.en : link.hi}
                            </button>
                        ))}

                        <div className="flex items-center justify-between pt-2">
                            <button
                                onClick={toggleLanguage}
                                className="flex items-center space-x-2 text-sm bg-white/10 px-4 py-2 rounded-full"
                            >
                                <Globe size={16} />
                                <span>Switch to {language === 'en' ? 'Hindi' : 'English'}</span>
                            </button>

                            <a href="tel:07835850377" className="flex items-center space-x-2 bg-brand-cyan text-brand-navy px-4 py-2 rounded-full font-semibold">
                                <PhoneCall size={16} />
                                <span>Call</span>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
