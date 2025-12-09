'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!heroRef.current || !contentRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
      },
    });

    tl.to('.parallax-bg', {
      yPercent: -15,
      ease: 'none',
    });

    tl.to('.parallax-content', {
      yPercent: -5,
      ease: 'none',
    }, 0);

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="parallax-bg parallax-layer absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://k1.moonshot.cn/file/image/Hero%20image.JPG)',
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div 
        ref={contentRef}
        className="parallax-content parallax-layer relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <h1 className="font-mono text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 animate-fade-in">
          I turn scrolls into sales.
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          Olukoju BestChoice | Social Media Strategist | Mass-Comm BSc | 9 Brands, 1 Calendar
        </p>
        <button
          onClick={scrollToContact}
          className="btn-primary text-lg animate-fade-in"
          style={{ animationDelay: '0.6s' }}
          aria-label="Let's talk growth - scroll to contact form"
        >
          Let's talk growth →
        </button>
      </div>
    </section>
  );
}