import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact({ language }) {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', course: '', message: ''
    });

    const content = {
        en: {
            tagline: "START YOUR JOURNEY",
            title: "Get in Touch With Us",
            desc: "Ready to take the next step towards academic excellence? Contact us today to book a free demo class or inquire about our library and hostel facilities.",
            form: {
                name: "Full Name",
                email: "Email Address",
                phone: "Phone Number",
                course: "Select Course/Facility",
                message: "Your Message",
                submit: "Send Message",
                coursePlaceholder: "Choose an option..."
            },
            info: {
                address: "Govindpuram, Ghaziabad, Uttar Pradesh 201013",
                phone: "078358 50337",
                email: "info@saiclassesgzb.in",
                timing: "Mon - Sat: 8:00 AM - 8:00 PM"
            }
        },
        hi: {
            tagline: "अपनी यात्रा शुरू करें",
            title: "हमसे संपर्क करें",
            desc: "क्या आप शैक्षणिक उत्कृष्टता की दिशा में अगला कदम उठाने के लिए तैयार हैं? मुफ़्त डेमो क्लास बुक करने या हमारी लाइब्रेरी और हॉस्टल सुविधाओं के बारे में पूछताछ करने के लिए आज ही हमसे संपर्क करें।",
            form: {
                name: "पूरा नाम",
                email: "ईमेल पता",
                phone: "फ़ोन नंबर",
                course: "कोर्स/सुविधा चुनें",
                message: "आपका संदेश",
                submit: "संदेश भेजें",
                coursePlaceholder: "एक विकल्प चुनें..."
            },
            info: {
                address: "गोविंदपुरम, गाजियाबाद, उत्तर प्रदेश 201013",
                phone: "078358 50337",
                email: "info@saiclassesgzb.in",
                timing: "सोम - शनि: सुबह 8:00 - रात 8:00"
            }
        }
    };

    const t = content[language];

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real application, submit form data here.
        alert("Thank you for your inquiry! We will get back to you soon.");
        setFormData({ name: '', email: '', phone: '', course: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-24 relative bg-brand-navy">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">

                    {/* Contact Details & Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="glass-card p-8 rounded-3xl border border-white/10 space-y-8">
                            <div className="flex items-start space-x-4">
                                <div className="bg-brand-cyan/20 p-3 rounded-xl text-brand-cyan">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white mb-2">Visit Us</h4>
                                    <p className="text-slate-400">{t.info.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-brand-purple/20 p-3 rounded-xl text-brand-purple">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white mb-2">Call Us</h4>
                                    <p className="text-slate-400">
                                        <a href={`tel:${t.info.phone.replace(/\s+/g, '')}`} className="hover:text-brand-cyan transition-colors">{t.info.phone}</a>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-brand-cyanLight/20 p-3 rounded-xl text-brand-cyanLight">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white mb-2">Email Us</h4>
                                    <p className="text-slate-400">
                                        <a href={`mailto:${t.info.email}`} className="hover:text-brand-cyan transition-colors">{t.info.email}</a>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-white/10 p-3 rounded-xl text-white">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white mb-2">Working Hours</h4>
                                    <p className="text-slate-400">{t.info.timing}</p>
                                </div>
                            </div>
                        </div>

                        {/* Simulated Map Container */}
                        <div className="aspect-video w-full rounded-3xl overflow-hidden glass-card border border-white/10 p-2">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14002.502010887378!2d77.50280261998572!3d28.670932261073145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1a774b9aaaa%3A0xe5a3c18b6e3fdf7f!2sGovindpuram%2C%20Ghaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1709403163153!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, borderRadius: '1.25rem' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="SAI Classes Location"
                            ></iframe>
                        </div>
                    </motion.div>

                    {/* Inquiry Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-3xl border border-white/10 space-y-6">
                            <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">Send an Inquiry</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">{t.form.name}</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-brand-navyLight border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">{t.form.phone}</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-brand-navyLight border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">{t.form.email}</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-brand-navyLight border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">{t.form.course}</label>
                                <select
                                    name="course"
                                    required
                                    value={formData.course}
                                    onChange={handleChange}
                                    className="w-full bg-brand-navyLight border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all appearance-none"
                                >
                                    <option value="" disabled>{t.form.coursePlaceholder}</option>
                                    <option value="classes-6-10">Foundation (Classes 6-10)</option>
                                    <option value="classes-11-12">Senior Secondary (Classes 11-12)</option>
                                    <option value="competitive">Competitive Exams (NEET/JEE)</option>
                                    <option value="library">SAI International Library Enrollment</option>
                                    <option value="hostel">SAI Hostel Inquiry</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">{t.form.message}</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full bg-brand-navyLight border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition-all resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-brand-cyan hover:bg-brand-cyanLight text-brand-navy font-bold text-lg rounded-xl px-6 py-4 flex items-center justify-center space-x-2 transition-all shadow-glow-cyan"
                            >
                                <span>{t.form.submit}</span>
                                <Send size={20} />
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
