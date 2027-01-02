
import { useEffect, useState } from 'react';

import { college } from '@/lib/content';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

  // Automatically change slide every 30 seconds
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
      <div className="container-x relative z-10 grid w-full grid-cols-1 items-center gap-8 px-4 pb-28 pt-32 min-[360px]:px-5 sm:gap-10 sm:px-6 sm:pb-28 sm:pt-32 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-28 xl:px-10 2xl:px-12">

        {/* LEFT CONTENT */}
<div className="w-full min-w-0 lg:col-span-7 lg:translate-x-[-120px] lg:translate-y-[120px]">
          <p className="mb-4 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold min-[360px]:text-xs sm:mb-5 sm:tracking-[0.25em]">
            <span className="h-px w-6 shrink-0 bg-gold sm:w-8" aria-hidden />
            Madha College of Nursing · Est. 1998
          </p>

          <h1 className="max-w-full break-words font-display text-[clamp(2rem,7vw,3rem)] font-semibold leading-[1.15] text-white sm:text-5xl md:text-[3.2rem] lg:text-[3rem] xl:text-[3.4rem] 2xl:text-6xl">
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
            className="mt-5 max-w-xl text-sm font-light leading-relaxed text-lavender/90 min-[360px]:text-base sm:mt-6 sm:text-lg"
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
            className="mt-7 flex flex-col gap-4 sm:mt-9 sm:flex-row"
            style={{
              opacity: 0,
              animation: 'word-in 0.9s cubic-bezier(0.22,1,0.36,1) 1.05s forwards',
            }}
          >
          </div>
        </div>

        {/* RIGHT LIVE UPDATES */}
        <div className="flex w-full min-w-0 justify-start lg:col-span-5 lg:justify-end">
        </div>
      </div>

      {/* SLIDER CONTROLS */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 min-[360px]:gap-4 sm:bottom-8 sm:gap-5">

        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-navy-deep/60 text-gold backdrop-blur-md transition-all duration-300 hover:bg-gold hover:text-navy-deep sm:h-10 sm:w-10"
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
                  ? 'w-7 bg-gold sm:w-9'
                  : 'w-2 bg-white/60 hover:bg-gold/80'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-navy-deep/60 text-gold backdrop-blur-md transition-all duration-300 hover:bg-gold hover:text-navy-deep sm:h-10 sm:w-10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
