'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const results = [
  {
    number: 9,
    label: 'active accounts managed end-to-end',
    suffix: '',
  },
  {
    number: 47,
    label: 'average increase in qualified reach (last 6 mo)',
    suffix: '%',
  },
  {
    number: 3.2,
    label: 'ROAS across paid campaigns',
    suffix: '×',
  },
  {
    number: 0,
    label: 'missed launch days in 24 months',
    suffix: '',
  },
];

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const obj = { count: 0 };
            gsap.to(obj, {
              count: target,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                setCount(obj.count);
              },
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={counterRef} className="font-mono text-4xl sm:text-5xl font-bold text-accent-cyan">
      {Math.round(count * 10) / 10}{suffix}
    </span>
  );
}

export default function SelectedResults() {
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

    tl.from('.result-item', {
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
        <h2 className="font-mono text-3xl sm:text-4xl font-bold text-center mb-12">
          Selected Results
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {results.map((result, index) => (
            <div
              key={index}
              className="result-item text-center glass-card-hover p-6"
            >
              <div className="mb-2">
                <Counter target={result.number} suffix={result.suffix} />
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                {result.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}