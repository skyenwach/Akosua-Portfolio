'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const competencies = [
  {
    title: 'Paid Social & Campaign Management',
    description: 'Strategic ad placement and campaign optimization across all major platforms',
  },
  {
    title: 'Content Strategy & Editorial Planning',
    description: 'Data-driven content calendars that align with business objectives',
  },
  {
    title: 'Brand Messaging & Audience Engagement',
    description: 'Crafting authentic brand voices that resonate with target audiences',
  },
  {
    title: 'Creative Copywriting + Visual Storytelling',
    description: 'Compelling narratives that drive engagement and conversions',
  },
  {
    title: 'Analytics & Performance Optimisation',
    description: 'Continuous improvement through data analysis and A/B testing',
  },
];

export default function CoreCompetencies() {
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

    tl.from('.competency-card', {
      opacity: 0,
      y: 50,
      stagger: 0.15,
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
          Core Competencies
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competencies.map((competency, index) => (
            <div
              key={index}
              className="competency-card glass-card-hover p-6 group"
            >
              <h3 className="font-mono text-xl font-semibold mb-3 text-accent-cyan group-hover:text-white transition-colors">
                {competency.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {competency.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}