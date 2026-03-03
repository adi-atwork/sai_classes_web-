import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Coffee, ShieldCheck, Airplay, BookOpenCheck, Users } from 'lucide-react';

export default function Facilities({ language }) {
    const content = {
        en: {
            tagline: "WORLD-CLASS AMENITIES",
            title: "Everything You Need to Succeed",
            desc: "Our facilities are designed to eliminate distractions and provide the ultimate environment for focused learning and comfortable living.",
            features: [
                { icon: <Wifi size={24} />, title: "High-Speed Wi-Fi", desc: "Seamless internet access across the campus." },
                { icon: <Airplay size={24} />, title: "AC Classrooms", desc: "Fully air-conditioned, ergonomically designed study spaces." },
                { icon: <ShieldCheck size={24} />, title: "24/7 Security", desc: "CCTV surveillance and round-the-clock guards." },
                { icon: <Coffee size={24} />, title: "Cafeteria & Meals", desc: "Hygienic, nutritious food for hostel residents." },
                { icon: <BookOpenCheck size={24} />, title: "Vast Resource Pool", desc: "Latest editions, reference books, and e-journals in the library." },
                { icon: <Users size={24} />, title: "Doubt Counters", desc: "Dedicated spaces for one-on-one doubt resolution." }
            ]
        },
        hi: {
            tagline: "विश्व स्तरीय सुविधाएँ",
            title: "सफल होने के लिए वह सब कुछ जो आपको चाहिए",
            desc: "हमारी सुविधाएँ ध्यान भटकाने वाली चीजों को दूर करने और केंद्रित शिक्षा तथा आरामदायक रहने के लिए सर्वोत्तम वातावरण प्रदान करने के लिए डिज़ाइन की गई हैं।",
            features: [
                { icon: <Wifi size={24} />, title: "हाई-स्पीड वाई-फ़ाई", desc: "पूरे परिसर में निर्बाध इंटरनेट की सुविधा।" },
                { icon: <Airplay size={24} />, title: "एसी कक्षाएं", desc: "पूरी तरह से वातानुकूलित, एर्गोनॉमिक रूप से डिज़ाइन किए गए अध्ययन स्थान।" },
                { icon: <ShieldCheck size={24} />, title: "24/7 सुरक्षा", desc: "सीसीटीवी निगरानी और चौबीसों घंटे गार्ड।" },
                { icon: <Coffee size={24} />, title: "कैफेटेरिया और भोजन", desc: "हॉस्टल के निवासियों के लिए स्वच्छ, पौष्टिक भोजन।" },
                { icon: <BookOpenCheck size={24} />, title: "विशाल संसाधन संसाधन", desc: "पुस्तकालय में नवीनतम संस्करण, संदर्भ पुस्तकें और ई-पत्रिकाएं।" },
                { icon: <Users size={24} />, title: "डाउट काउंटर", desc: "वन-ऑन-वन डाउट समाधान के लिए समर्पित स्थान।" }
            ]
        }
    };

    const t = content[language];

    return (
        <section id="facilities" className="py-24 relative overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-purple/10 rounded-full blur-[150px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Image/Visual Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-square max-w-md mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan to-brand-purple rounded-full opacity-20 animate-pulse-glow blur-2xl"></div>
                            <div className="relative h-full w-full rounded-3xl border border-white/10 glass-card overflow-hidden flex items-center justify-center bg-brand-navyLight">
                                {/* Fallback to beautiful abstract grid since we can't reliably load external images without knowing they exist */}
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay"></div>
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-cyan/20 to-transparent"></div>

                                <div className="text-center p-8 space-y-6">
                                    <div className="inline-flex p-4 rounded-xl bg-white/5 border border-white/10 text-brand-cyan shadow-glow-cyan">
                                        <BookOpenCheck size={48} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">SAI International Library</h3>
                                    <p className="text-slate-400">Premium Study Environment</p>
                                </div>
                            </div>

                            {/* Decorative floating card */}
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="absolute -bottom-8 -right-8 glass-card p-4 rounded-2xl border border-white/10 flex items-center space-x-4 shadow-xl"
                            >
                                <div className="bg-brand-purple/20 p-3 rounded-xl text-brand-purple">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-lg">100%</p>
                                    <p className="text-slate-400 text-sm">Safe & Secure</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Text & Features Grid */}
                    <div className="space-y-10">
                        <div>
                            <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="text-brand-cyanLight font-semibold tracking-widest uppercase text-sm"
                            >
                                {t.tagline}
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-5xl font-bold text-white mt-4 mb-6"
                            >
                                {t.title}
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-slate-400 text-lg leading-relaxed"
                            >
                                {t.desc}
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {t.features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start space-x-4 group"
                                >
                                    <div className="bg-white/5 p-3 rounded-lg text-brand-cyan group-hover:bg-brand-cyan group-hover:text-brand-navy transition-colors shrink-0">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold mb-1 group-hover:text-brand-cyanLight transition-colors">{feature.title}</h4>
                                        <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
