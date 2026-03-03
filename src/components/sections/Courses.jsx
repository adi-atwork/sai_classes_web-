import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Microscope, Orbit, LibrarySquare, PenTool, BrainCircuit } from 'lucide-react';

export default function Courses({ language }) {
    const content = {
        en: {
            tagline: "OUR ACADEMIC PROGRAMS",
            title: "Comprehensive Courses Tailored for Success",
            desc: "From foundational classes to advanced competitive exam preparation, our curriculum is designed to foster deep understanding and high performance.",
            categories: [
                {
                    title: "Foundation (Classes 6th - 10th)",
                    desc: "Building strong fundamentals in all major subjects with interactive teaching methodologies.",
                    icon: <LibrarySquare className="text-brand-cyan" size={28} />,
                    subjects: ["Mathematics", "Science", "English", "Social Studies"]
                },
                {
                    title: "Senior Secondary (11th & 12th)",
                    desc: "Specialized streams with expert faculty focusing on board exam excellence.",
                    icon: <Microscope className="text-brand-purple" size={28} />,
                    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "Commerce"]
                },
                {
                    title: "Competitive Exams",
                    desc: "Rigorous preparation for engineering and medical entrance exams.",
                    icon: <Orbit className="text-brand-cyanLight" size={28} />,
                    subjects: ["NEET", "JEE Main", "JEE Advanced", "CUET"]
                },
            ]
        },
        hi: {
            tagline: "हमारे शैक्षणिक कार्यक्रम",
            title: "सफलता के लिए तैयार किए गए व्यापक पाठ्यक्रम",
            desc: "बुनियादी कक्षाओं से लेकर उन्नत प्रतियोगी परीक्षा की तैयारी तक, हमारा पाठ्यक्रम गहरी समझ और उच्च प्रदर्शन को बढ़ावा देने के लिए डिज़ाइन किया गया है।",
            categories: [
                {
                    title: "फाउंडेशन (कक्षा 6 - 10)",
                    desc: "संवादात्मक शिक्षण पद्धतियों के साथ सभी प्रमुख विषयों में मजबूत बुनियादी बातों का निर्माण।",
                    icon: <LibrarySquare className="text-brand-cyan" size={28} />,
                    subjects: ["गणित", "विज्ञान", "अंग्रेजी", "सामाजिक विज्ञान"]
                },
                {
                    title: "सीनियर सेकेंडरी (11वीं और 12वीं)",
                    desc: "बोर्ड परीक्षा उत्कृष्टता पर ध्यान केंद्रित करने वाले विशेषज्ञ संकाय के साथ विशेष स्ट्रीम।",
                    icon: <Microscope className="text-brand-purple" size={28} />,
                    subjects: ["भौतिकी", "रसायन विज्ञान", "गणित", "जीव विज्ञान", "वाणिज्य"]
                },
                {
                    title: "प्रतियोगी परीक्षाएं",
                    desc: "इंजीनियरिंग और मेडिकल प्रवेश परीक्षाओं के लिए कठोर तैयारी।",
                    icon: <Orbit className="text-brand-cyanLight" size={28} />,
                    subjects: ["NEET", "JEE Main", "JEE Advanced", "CUET"]
                },
            ]
        }
    };

    const t = content[language];

    return (
        <section id="courses" className="py-24 relative bg-brand-navyLight border-y border-white/5">
            <div className="absolute inset-0 bg-[#0f172a] mix-blend-multiply opacity-50"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-brand-purple font-semibold tracking-widest uppercase text-sm"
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {t.categories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="group relative glass p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-brand-cyan/20 hover:to-transparent transition-all duration-500"
                        >
                            <div className="bg-brand-navyLight/80 backdrop-blur-md rounded-xl p-8 h-full border border-white/5 flex flex-col group-hover:bg-brand-navyLight/50 transition-all">
                                <div className="mb-6 bg-white/5 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform group-hover:border-brand-cyan/50 shadow-glow-cyan">
                                    {category.icon}
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-3">
                                    {category.title}
                                </h3>

                                <p className="text-slate-400 mb-8 flex-grow">
                                    {category.desc}
                                </p>

                                <ul className="space-y-3">
                                    {category.subjects.map((subject, idx) => (
                                        <li key={idx} className="flex items-center text-sm font-medium text-slate-300">
                                            <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan mr-3 shadow-glow-cyan"></div>
                                            {subject}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
