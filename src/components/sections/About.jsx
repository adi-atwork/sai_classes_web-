import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Home } from 'lucide-react';

export default function About({ language }) {
    const content = {
        en: {
            tagline: "OUR PILLARS OF EXCELLENCE",
            title: "Building Futures Through Comprehensive Development",
            desc: "At SAI Classes, we believe in holistic education. Our integrated approach combines expert coaching, world-class library resources, and comfortable hostel facilities to create the perfect ecosystem for a student's success.",
            pillars: [
                {
                    id: "coaching",
                    icon: <GraduationCap size={32} className="text-brand-cyan" />,
                    title: "Premium Coaching",
                    desc: "Expert faculty providing personalized attention for Classes 6th-12th and competitive exams. Small batch sizes ensure that every student's potential is fully realized.",
                    color: "from-brand-cyan/20 to-transparent",
                    glow: "glow-cyan"
                },
                {
                    id: "library",
                    icon: <BookOpen size={32} className="text-brand-purple" />,
                    title: "SAI International Library",
                    desc: "A state-of-the-art, air-conditioned and peaceful environment stocked with the latest reference materials. High-speed Wi-Fi and ergonomic seating for undisturbed long study sessions.",
                    color: "from-brand-purple/20 to-transparent",
                    glow: "glow-purple"
                },
                {
                    id: "hostel",
                    icon: <Home size={32} className="text-brand-cyanLight" />,
                    title: "SAI Hostel",
                    desc: "A home away from home. Safe, hygienic, and disciplined accommodation fostering a community of focused learners. Includes nutritious meals and 24/7 security.",
                    color: "from-brand-cyanLight/20 to-transparent",
                    glow: "shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                }
            ]
        },
        hi: {
            tagline: "उत्कृष्टता के हमारे स्तंभ",
            title: "व्यापक विकास के माध्यम से भविष्य का निर्माण",
            desc: "SAI क्लासेज में, हम समग्र शिक्षा में विश्वास करते हैं। हमारा एकीकृत दृष्टिकोण छात्र की सफलता के लिए एक आदर्श पारिस्थितिकी तंत्र बनाने के लिए विशेषज्ञ कोचिंग, विश्व स्तरीय पुस्तकालय संसाधनों और आरामदायक छात्रावास सुविधाओं को जोड़ता है।",
            pillars: [
                {
                    id: "coaching",
                    icon: <GraduationCap size={32} className="text-brand-cyan" />,
                    title: "प्रीमियम कोचिंग",
                    desc: "कक्षा 6-12 और प्रतियोगी परीक्षाओं के लिए व्यक्तिगत ध्यान प्रदान करने वाले विशेषज्ञ संकाय। छोटे बैच यह सुनिश्चित करते हैं कि प्रत्येक छात्र की क्षमता पूरी तरह से साकार हो।",
                    color: "from-brand-cyan/20 to-transparent",
                    glow: "glow-cyan"
                },
                {
                    id: "library",
                    icon: <BookOpen size={32} className="text-brand-purple" />,
                    title: "SAI इंटरनेशनल लाइब्रेरी",
                    desc: "नवीनतम संदर्भ सामग्री के साथ एक अत्याधुनिक, वातानुकूलित और शांतिपूर्ण वातावरण। निर्बाध लंबे अध्ययन सत्रों के लिए हाई-स्पीड वाई-फाई और एर्गोनोमिक बैठने की व्यवस्था।",
                    color: "from-brand-purple/20 to-transparent",
                    glow: "glow-purple"
                },
                {
                    id: "hostel",
                    icon: <Home size={32} className="text-brand-cyanLight" />,
                    title: "SAI हॉस्टल",
                    desc: "घर से दूर एक घर। केंद्रित शिक्षार्थियों के समुदाय को बढ़ावा देने वाला सुरक्षित, स्वच्छ और अनुशासित आवास। पौष्टिक भोजन और 24/7 सुरक्षा शामिल है।",
                    color: "from-brand-cyanLight/20 to-transparent",
                    glow: "shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                }
            ]
        }
    };

    const t = content[language];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="about" className="py-24 relative">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-brand-cyan font-semibold tracking-widest uppercase text-sm"
                    >
                        {t.tagline}
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-6"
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

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {t.pillars.map((pillar, index) => (
                        <motion.div
                            key={pillar.id}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="glass-card rounded-2xl p-8 relative overflow-hidden group border border-white/5 hover:border-white/20 transition-all duration-300"
                        >
                            {/* Card Hover Glow background */}
                            <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-b ${pillar.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                            <div className="relative z-10 space-y-6">
                                <div className={`w-16 h-16 rounded-2xl bg-brand-navy border border-white/10 flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300 group-hover:${pillar.glow}`}>
                                    {pillar.icon}
                                </div>

                                <h3 className="text-2xl font-bold text-white group-hover:text-brand-cyan transition-colors">
                                    {pillar.title}
                                </h3>

                                <p className="text-slate-400 leading-relaxed font-light">
                                    {pillar.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
