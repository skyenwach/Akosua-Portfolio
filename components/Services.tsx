'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const services = [
  {
    title: 'Done-For-You Management',
    description: 'Complete social media management from strategy to execution',
    icon: '🎯'
  },
  {
    title: 'Launch Campaigns',
    description: 'Strategic campaign planning and execution for product launches',
    icon: '🚀'
  },
  {
    title: 'Content Sprints',
    description: 'Intensive content creation and planning sessions',
    icon: '⚡'
  },
  {
    title: 'Ad Audit & Optimisation',
    description: 'Comprehensive analysis and improvement of existing campaigns',
    icon: '📊'
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    tl.from('.service-card', {
      opacity: 0,
      y: 40,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-mono text-3xl sm:text-4xl font-bold text-center mb-12">
          Services
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card glass-card-hover p-6 text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-mono text-xl font-semibold mb-3 text-accent-cyan group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}