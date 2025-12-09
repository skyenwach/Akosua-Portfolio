'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type FormData = {
  name: string;
  email: string;
  instagram: string;
  painPoint: string;
};

export default function ContactForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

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

    tl.from('.contact-content > *', {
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

  const onSubmit = async (data: FormData) => {
    try {
      // Using FormSubmit.co as placeholder endpoint
      const response = await fetch('https://formsubmit.co/ajax/sunshinesocialss@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          instagram: data.instagram,
          painPoint: data.painPoint,
          _subject: 'New Portfolio Contact Form Submission',
          _template: 'table'
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        reset();
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Sorry, there was an error sending your message. Please try again.');
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <div className="contact-content">
          <h2 className="font-mono text-3xl sm:text-4xl font-bold mb-6">
            Ready to hand over the hashtags?
          </h2>
          <p className="text-lg text-gray-300 mb-12 leading-relaxed">
            Book a free 20-minute strategy call… even if we never work together.
          </p>
        </div>

        <div className="contact-content">
          {isSubmitted ? (
            <div className="glass-card p-12 text-center">
              <div className="text-6xl mb-4">✓</div>
              <h3 className="font-mono text-2xl font-bold text-accent-cyan mb-2">
                Message sent!
              </h3>
              <p className="text-gray-300">
                Expect a reply within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    placeholder="Name *"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-accent-cyan focus:outline-none transition-colors"
                    aria-label="Your name"
                  />
                  {errors.name && (
                    <span className="text-red-400 text-sm mt-1 block">{errors.name.message}</span>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email *"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-accent-cyan focus:outline-none transition-colors"
                    aria-label="Your email address"
                  />
                  {errors.email && (
                    <span className="text-red-400 text-sm mt-1 block">{errors.email.message}</span>
                  )}
                </div>
              </div>
              
              <div>
                <input
                  type="text"
                  placeholder="Instagram handle *"
                  {...register('instagram', { required: 'Instagram handle is required' })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-accent-cyan focus:outline-none transition-colors"
                  aria-label="Your Instagram handle"
                />
                {errors.instagram && (
                  <span className="text-red-400 text-sm mt-1 block">{errors.instagram.message}</span>
                )}
              </div>
              
              <div>
                <textarea
                  placeholder="Biggest pain point *"
                  {...register('painPoint', { required: 'Please describe your biggest pain point' })}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:border-accent-cyan focus:outline-none transition-colors resize-none"
                  aria-label="Your biggest pain point"
                />
                {errors.painPoint && (
                  <span className="text-red-400 text-sm mt-1 block">{errors.painPoint.message}</span>
                )}
              </div>
              
              <button
                type="submit"
                className="btn-primary w-full text-lg"
                aria-label="Send message - book strategy call"
              >
                Book Strategy Call
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}