
import { useEffect, useState } from 'react';

import { college } from '@/lib/content';
import {
  Bell,
  Phone,
  Mail,
  Youtube,
  Instagram,
  FileEdit,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import FloatingActions from '@/components/FloatingActions';
import Reveal from '@/components/Reveal';

const HERO_SLIDES = [
  
  {
    type: 'video',
    src: '/hero/madha-video.mp4',
    alt: 'Campus introduction video',
  },
  {
    type: 'image',
    src: '/hero/imageslide1.png',
    alt: 'Madha College of Nursing',
  },
  {
    type: 'image',
    src: '/hero/slide-3.webp',
    alt: 'Healthcare education',
  },
  {
    type: 'image',
    src: '/hero/slide-4.webp',
    alt: 'Nursing students and healthcare',
  },
];



export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Automatically change slide every 6 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
}, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      data-header-theme="dark"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-deep"
    >
      {/* BACKGROUND SLIDES */}
      <div className="absolute inset-0" aria-hidden="true">

        {currentSlide.type === 'video' ? (
          <video
            key={currentSlide.src}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover animate-fade-in"
          >
            <source src={currentSlide.src} type="video/mp4" />
            Your browser does not support video.
          </video>
        ) : (
          <img
            key={currentSlide.src}
            src={currentSlide.src}
            alt={currentSlide.alt}
            className="hero-zoom h-full w-full object-cover animate-fade-in"
          />
        )}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-hero-overlay" />

        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent" />
      </div>

      {/* MAIN CONTENT */}
      <div className="container-x relative z-10 grid grid-cols-1 items-center gap-10 pb-28 pt-28 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-24">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-7">

          <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden />
            Madha College of Nursing · Est. 1998
          </p>

          <h1 className="font-display text-[2.1rem] font-semibold leading-[1.15] text-white sm:text-5xl lg:text-[3.4rem] xl:text-6xl">
            {[
              'Empowering',
              'Care.',
              'Inspiring',
              'Compassion.',
              'Shaping',
              'Future',
              'Nurses.',
            ].map((word, i) => (
              <span
                key={i}
                className="word-anim mr-[0.28em]"
                style={{
                  animationDelay: `${0.15 + i * 0.09}s`,
                }}
              >
                {word}
              </span>
            ))}
          </h1>

          <p
            className="mt-6 max-w-xl text-base font-light leading-relaxed text-lavender/90 sm:text-lg"
            style={{
              opacity: 0,
              animation: 'word-in 0.9s cubic-bezier(0.22,1,0.36,1) 0.85s forwards',
            }}
          >
            Building skilled, compassionate nursing professionals through
            quality education, practical learning, and a commitment to
            excellence in healthcare.
          </p>

          {/* BUTTONS */}
          <div
            className="mt-9 flex flex-col gap-4 sm:flex-row"
            style={{
              opacity: 0,
              animation: 'word-in 0.9s cubic-bezier(0.22,1,0.36,1) 1.05s forwards',
            }}
          >
            <a href="#programmes" className="btn-gold">
              Explore Programs
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a href="#about" className="btn-outline-light">
              About the College
            </a>
          </div>
        </div>

        {/* RIGHT LIVE UPDATES */}
        <div className="flex justify-start lg:col-span-5 lg:justify-end">
         
        </div>
      </div>

      {/* SLIDER CONTROLS */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-5">

        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-navy-deep/60 text-gold backdrop-blur-md transition-all duration-300 hover:bg-gold hover:text-navy-deep"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-500 ${
                activeSlide === index
                  ? 'w-9 bg-gold'
                  : 'w-2 bg-white/60 hover:bg-gold/80'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-navy-deep/60 text-gold backdrop-blur-md transition-all duration-300 hover:bg-gold hover:text-navy-deep"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* SLIDE NUMBER */}
      <div className="absolute bottom-10 right-6 z-20 hidden text-xs font-semibold tracking-[0.2em] text-white/70 sm:block">
        0{activeSlide + 1} <span className="text-gold">/</span> 04
      </div>

      {/* FLOATING QUICK ACTIONS */}
      <FloatingActions
        actions={[
          {
            label: 'Apply Now',
            href: '#admissions',
            icon: <FileEdit className="h-5 w-5" strokeWidth={1.8} />,
          },
          {
            label: 'Call',
            href: college.phoneHref,
            icon: <Phone className="h-5 w-5" strokeWidth={1.8} />,
          },
          {
            label: 'Email',
            href: college.emailHref,
            icon: <Mail className="h-5 w-5" strokeWidth={1.8} />,
          },
          {
            label: 'YouTube',
            href: 'https://www.youtube.com/results?search_query=madha+college+of+nursing',
            external: true,
            icon: <Youtube className="h-5 w-5" strokeWidth={1.8} />,
          },
          {
            label: 'Instagram',
            href: 'https://www.instagram.com/explore/search/keyword/?q=madha%20college%20of%20nursing',
            external: true,
            icon: <Instagram className="h-5 w-5" strokeWidth={1.8} />,
          },
        ]}
      />
    </section>
  );
}
