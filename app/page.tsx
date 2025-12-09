'use client';

import { useEffect, useState, useRef } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import CoreCompetencies from '@/components/CoreCompetencies';
import SelectedResults from '@/components/SelectedResults';
import Testimonial from '@/components/Testimonial';
import Services from '@/components/Services';
import Process from '@/components/Process';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import MotionToggle from '@/components/MotionToggle';

export default function Home() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const savedPreference = localStorage.getItem('reduceMotion');
    if (savedPreference === 'true') {
      setReduceMotion(true);
      document.documentElement.classList.add('no-parallax');
    }
  }, []);

  const handleMotionToggle = () => {
    const newValue = !reduceMotion;
    setReduceMotion(newValue);
    localStorage.setItem('reduceMotion', String(newValue));
    
    if (newValue) {
      document.documentElement.classList.add('no-parallax');
    } else {
      document.documentElement.classList.remove('no-parallax');
    }
  };

  return (
    <main className="relative">
      <Hero />
      <About />
      <CoreCompetencies />
      <SelectedResults />
      <Testimonial />
      <Services />
      <Process />
      <ContactForm />
      <Footer />
      <MotionToggle 
        reduceMotion={reduceMotion} 
        onToggle={handleMotionToggle} 
      />
    </main>
  );
}