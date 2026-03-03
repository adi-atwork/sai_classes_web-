import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Courses from './components/sections/Courses';
import Facilities from './components/sections/Facilities';
import Contact from './components/sections/Contact';

function App() {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-navy">
      <Navbar language={language} toggleLanguage={toggleLanguage} />

      <main className="flex-grow">
        <Hero language={language} />
        <About language={language} />
        <Courses language={language} />
        <Facilities language={language} />
        <Contact language={language} />
      </main>

      <Footer language={language} />
    </div>
  );
}

export default App;
