'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const processSteps = [
  {
    title: 'Discover',
    description: 'audit, benchmarks, voice workshop',
    duration: 'Week 1',
    icon: '🔍'
  },
  {
    title: 'Deploy',
    description: 'calendar, creatives, automations live',
    duration: 'Week 2',
    icon: '⚡'
  },
  {
    title: 'Dominate',
    description: 'weekly data loops, A/B tests, scaling',
    duration: 'Ongoing',
    icon: '👑'
  }
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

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

    tl.from('.process-step', {
      opacity: 0,
      x: 50,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-black/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-mono text-3xl sm:text-4xl font-bold text-center mb-12">
          Process
        </h2>
        <div 
          ref={containerRef}
          className="flex gap-6 overflow-x-auto snap-x-mandatory pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="process-step glass-card-hover p-8 min-w-[300px] snap-center flex-shrink-0"
            >
              <div className="text-center">
                <div className="text-5xl mb-4">{step.icon}</div>
                <h3 className="font-mono text-2xl font-bold mb-2 text-accent-cyan">
                  {step.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {step.description}
                </p>
                <span className="inline-block bg-accent-cyan/20 text-accent-cyan px-3 py-1 rounded-full text-sm font-semibold">
                  {step.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}