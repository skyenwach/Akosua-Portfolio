'use client';

import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const testimonials = [
  {
    quote: "BestChoice absolutely crushed it… set it and watch it soar.",
    author: "Adedoyin Omotara",
    role: "Founder & Coach"
  }
];

export default function Testimonial() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.from('.testimonial-card', {
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section ref={sectionRef} className="section-padding bg-black/20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="testimonial-card glass-card-hover p-8 sm:p-12">
          <div className="mb-6">
            <svg className="w-12 h-12 mx-auto text-accent-cyan/50" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
            </svg>
          </div>
          <blockquote className="text-xl sm:text-2xl font-medium mb-6 leading-relaxed">
            "{currentTestimonial.quote}"
          </blockquote>
          <cite className="text-accent-cyan font-semibold">
            — {currentTestimonial.author}, {currentTestimonial.role}
          </cite>
        </div>
      </div>
    </section>
  );
}