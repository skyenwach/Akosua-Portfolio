'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!footerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.from('.footer-content > *', {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <footer ref={footerRef} className="section-padding bg-black/40 border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">
        <div className="footer-content">
          <p className="text-lg mb-6">
            Clarity-driven socials for beauty, food, real-estate & personal brands.
          </p>
          
          <div className="footer-content space-y-2 mb-8">
            <p className="text-accent-cyan font-semibold">
              +234 811 775 6100
            </p>
            <p className="text-accent-cyan font-semibold">
              sunshinesocialss@gmail.com
            </p>
            <p className="text-accent-cyan font-semibold">
              @thesunshinesocials
            </p>
          </div>
          
          <div className="footer-content border-t border-white/10 pt-6">
            <p className="text-sm text-gray-400">
              © 2025 Olukoju BestChoice. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}