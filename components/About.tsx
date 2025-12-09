'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function About() {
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

    tl.from('.about-content > *', {
      opacity: 0,
      y: 30,
      stagger: 0.2,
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
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="about-content">
            <div className="relative">
              <div className="glass-card-hover p-2">
                <img
                  src="https://k1.moonshot.cn/file/image/Profile%20image.JPG"
                  alt="Olukoju BestChoice - Social Media Strategist"
                  className="w-full h-auto rounded-lg object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="about-content">
            <h2 className="font-mono text-3xl sm:text-4xl font-bold mb-6">
              Clarity, creativity, consistency—on every feed.
            </h2>
            <p className="text-lg leading-relaxed mb-6">
              I build social machines that run while you sleep, so you can stay focused on the bigger picture.
            </p>
            <p className="text-gray-400 leading-relaxed">
              With a Bachelor's degree in Mass Communication and experience managing 9 brands simultaneously, 
              I bring strategic thinking and creative execution to every project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}