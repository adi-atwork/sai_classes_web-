import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, ChevronRight } from 'lucide-react';

export default function Footer({ language }) {
    const content = {
        en: {
            desc: "Empowering students with quality education, premium library resources, and comfortable hostel facilities since 2015.",
            quickLinks: "Quick Links",
            contact: "Contact Us",
            address: "Govindpuram, Ghaziabad, Uttar Pradesh 201013",
            rights: "© 2026 SAI Classes. All rights reserved."
        },
        hi: {
            desc: "2015 से छात्रों को गुणवत्तापूर्ण शिक्षा, प्रीमियम पुस्तकालय संसाधन और आरामदायक हॉस्टल सुविधाएँ प्रदान करना।",
            quickLinks: "त्वरित लिंक",
            contact: "संपर्क करें",
            address: "गोविंदपुरम, गाजियाबाद, उत्तर प्रदेश 201013",
            rights: "© 2026 SAI क्लासिस. सर्वाधिकार सुरक्षित।"
        }
    };

    const t = content[language];

    return (
        <footer className="bg-brand-navyLight border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-gradient">SAI CLASSES</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{t.desc}</p>
                        <div className="flex space-x-4 pt-4">
                            <a href="https://www.facebook.com/saiclassesgzb/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-cyan hover:text-brand-navy transition-all">
                                <Facebook size={20} />
                            </a>
                            <a href="https://www.instagram.com/saiclassesgzb/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-purple hover:text-white transition-all">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-white">{t.quickLinks}</h4>
                        <ul className="space-y-2">
                            {['Home', 'About Us', 'Courses', 'Library & Hostel'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="flex items-center text-slate-400 hover:text-brand-cyan transition-colors text-sm">
                                        <ChevronRight size={14} className="mr-1" />
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-white">{t.contact}</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-slate-400 text-sm">
                                <MapPin size={18} className="text-brand-cyan shrink-0 mt-0.5" />
                                <span>{t.address}</span>
                            </li>
                            <li className="flex items-center space-x-3 text-slate-400 text-sm">
                                <Phone size={18} className="text-brand-cyan shrink-0" />
                                <a href="tel:07835850377" className="hover:text-white transition-colors">078358 50337</a>
                            </li>
                            <li className="flex items-center space-x-3 text-slate-400 text-sm">
                                <Mail size={18} className="text-brand-cyan shrink-0" />
                                <a href="mailto:info@saiclassesgzb.in" className="hover:text-white transition-colors">info@saiclassesgzb.in</a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>{t.rights}</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
