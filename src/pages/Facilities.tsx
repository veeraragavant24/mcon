import { useEffect, useRef } from 'react';
import {
  BedDouble,
  BusFront,
  FlaskConical,
  BookOpen,
  Utensils,
  MonitorPlay,
  ArrowUpRight,
} from 'lucide-react';

const facilities = [
  {
    number: '01',
    title: 'Hostel Facilities',
    subtitle: 'A comfortable home away from home',
    description:
      'Our hostel provides a safe, comfortable and welcoming residential environment where students can relax and focus on their studies.',
    image: '/facilities/hostel.jpg',
    icon: BedDouble,
  },
  {
    number: '02',
    title: 'Transport Facilities',
    subtitle: 'Safe and convenient transportation',
    description:
      'College transportation offers convenient connectivity for students and staff, making daily travel comfortable.',
    image: '/facilities/transport.jpg',
    icon: BusFront,
  },
  {
    number: '03',
    title: 'Nursing Laboratories',
    subtitle: 'Learning through practical experience',
    description:
      'Well-equipped nursing laboratories provide hands-on training to develop essential clinical knowledge and practical skills.',
    image: '/facilities/laboratory.jpg',
    icon: FlaskConical,
  },
  {
    number: '04',
    title: 'Library',
    subtitle: 'A space for knowledge and discovery',
    description:
      'Our library provides a peaceful academic environment with valuable resources for nursing education and research.',
    image: '/facilities/library.jpg',
    icon: BookOpen,
  },
  {
    number: '05',
    title: 'Mess & Dining',
    subtitle: 'A welcoming space to refresh and recharge',
    description:
      'The dining facility offers a comfortable and hygienic environment for students to enjoy their meals.',
    image: '/facilities/mess.jpg',
    icon: Utensils,
  },
  {
    number: '06',
    title: 'Smart Classrooms',
    subtitle: 'Technology-enabled learning',
    description:
      'Modern classrooms with digital teaching tools support interactive, engaging and effective learning.',
    image: '/facilities/smart-classroom.jpg',
    icon: MonitorPlay,
  },
];

export default function Facilities() {
  const pageRef = useRef<HTMLElement>(null);

  // Scroll animations: replay each time an item comes back into view
  useEffect(() => {
    const root = pageRef.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
          const el = target as HTMLElement;
          if (intersectionRatio >= 0.12) el.dataset.in = 'true';
          else if (!isIntersecting) delete el.dataset.in;
        });
      },
      { threshold: [0, 0.12] }
    );

    const animate = (
      selector: string,
      type: (i: number) => string,
      delay: (i: number) => number
    ) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.dataset.anim = type(i);
        el.style.animationDelay = `${delay(i)}s`;
        observer.observe(el);
      });
    };

    animate('.facilities-heading > *', () => 'up', (i) => i * 0.15);
    animate(
      '.facility-card',
      (i) => (i % 2 === 0 ? 'left' : 'right'),
      (i) => (i % 2) * 0.15
    );

    return () => observer.disconnect();
  }, []);

  return (
    <main className="facilities-page" data-header-theme="light" ref={pageRef}>

      {/* Section Heading */}
      <section className="facilities-heading">
        <span className="facilities-label">
          STUDENT LIFE & INFRASTRUCTURE
        </span>

        <h1>
          Our <span>Facilities</span>
        </h1>

        <div className="heading-line" />

        <p>
          Creating a supportive environment that encourages learning,
          personal growth and professional excellence.
        </p>
      </section>

      {/* Facilities Grid */}
      <section className="facilities-grid">
        {facilities.map((facility) => {
          const Icon = facility.icon;

          return (
            <article className="facility-card" key={facility.number}>

              <div className="facility-image">
                <img src={facility.image} alt={facility.title} loading="lazy" />
                <span className="facility-number">{facility.number}</span>
              </div>

              <div className="facility-content">
                <div className="facility-top">
                  <div className="facility-icon">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="facility-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <h2>{facility.title}</h2>
                <h3>{facility.subtitle}</h3>
                <p>{facility.description}</p>

                <div className="facility-bottom-line" />
              </div>

            </article>
          );
        })}
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&display=swap');

        .facilities-page { width: 100%; min-height: 100vh; background: #F3F6FC;
          padding: 65px 6% 85px; overflow: hidden; }

        .facilities-page h1, .facilities-page h2,
        .facilities-page h3, .facilities-page p {
          font-family: 'Cormorant Garamond', serif;
          font-variant-numeric: lining-nums;
        }

        /* HEADING */
        .facilities-heading { max-width: 760px; margin: 70px auto 48px; text-align: center; }
        .facilities-label { display: inline-block; color: #ac8506; font-size: 12px;
          font-weight: 700; letter-spacing: 2px; margin-bottom: 12px; }
        .facilities-heading h1 { font-size: clamp(38px, 5vw, 56px); font-weight: 700; color: #071A36; margin: 0; }
        .facilities-heading h1 span { color: #063DAC; }
        .heading-line { width: 65px; height: 3px; background: #D6B568; margin: 17px auto; border-radius: 10px; }
        .facilities-heading p { color: #000; font-size: 20px; font-weight: 600; line-height: 1.6; margin: 0; }

        /* GRID AND CARDS */
        .facilities-grid { max-width: 1250px; margin: 0 auto; display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
        .facility-card { position: relative; display: flex; align-items: stretch; min-height: 205px;
          background: #FFF; border: 1px solid #E2E8F0; border-radius: 16px; overflow: hidden;
          box-shadow: 0 5px 20px rgba(7,26,54,.045);
          transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease; }
        .facility-card:hover { transform: translateY(-7px); border-color: #D6B568;
          box-shadow: 0 18px 36px rgba(7,26,54,.13); }

        /* Light sweep on hover */
        .facility-card::after { content: ''; position: absolute; top: 0; bottom: 0; left: -60%; width: 35%;
          background: linear-gradient(90deg, transparent, rgba(214,181,104,.18), transparent);
          transform: skewX(-20deg); pointer-events: none; }
        .facility-card:hover::after { left: 130%; transition: left .9s ease; }

        .facility-image { position: relative; flex: 0 0 37%; min-height: 205px; overflow: hidden; padding: 10px; }
        .facility-image img { display: block; width: 100%; height: 100%; min-height: 185px; object-fit: cover;
          border-radius: 11px; transition: transform .6s ease; }
        .facility-card:hover .facility-image img { transform: scale(1.07); }
        .facility-number { position: absolute; top: 18px; left: 18px; background: #071A36; color: #F0DDAA;
          font-size: 12px; font-weight: 700; padding: 6px 10px; border-radius: 6px; border: 1px solid #D6B568; }

        .facility-content { flex: 1; min-width: 0; padding: 18px 18px 16px 12px;
          display: flex; flex-direction: column; justify-content: center; }
        .facility-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
        .facility-icon { width: 39px; height: 39px; border-radius: 10px; display: flex; align-items: center;
          justify-content: center; color: #063DAC; background: #EEF4FF; border: 1px solid #DCE7FA;
          transition: transform .4s ease, background .3s ease, color .3s ease; }
        .facility-card:hover .facility-icon { transform: rotate(-8deg) scale(1.1); background: #063DAC; color: #FFF; }
        .facility-arrow { color: #D6B568; transition: transform .3s ease; }
        .facility-card:hover .facility-arrow { transform: translate(3px, -3px); }

        .facility-content h2 { color: #071A36; font-size: 24px; line-height: 1.3; font-weight: 700; margin: 0 0 5px; }
        .facility-content h3 { color: #8C6A1F; font-size: 17px; font-weight: 700; margin: 0 0 9px; }
        .facility-content p { color: #000; font-size: 17px; font-weight: 600; line-height: 1.45; margin: 0; }
        .facility-bottom-line { width: 38px; height: 2px; background: #D6B568; margin-top: 13px;
          border-radius: 5px; transition: width .35s ease; }
        .facility-card:hover .facility-bottom-line { width: 80px; }

        /* SCROLL ANIMATIONS */
        .facilities-page [data-anim] { opacity: 0; }
        .facilities-page [data-anim][data-in] { opacity: 1; animation-duration: 1.3s;
          animation-timing-function: cubic-bezier(.22,1,.36,1); animation-fill-mode: backwards; }
        .facilities-page [data-anim="up"][data-in] { animation-name: fac-up; }
        .facilities-page [data-anim="left"][data-in] { animation-name: fac-left; }
        .facilities-page [data-anim="right"][data-in] { animation-name: fac-right; }
        @keyframes fac-up { from { opacity: 0; translate: 0 35px; } }
        @keyframes fac-left { from { opacity: 0; translate: -70px 0; } }
        @keyframes fac-right { from { opacity: 0; translate: 70px 0; } }

        @media (max-width: 900px) {
          .facilities-page { padding-left: 4%; padding-right: 4%; }
          .facilities-grid { grid-template-columns: 1fr; gap: 18px; }
        }

        @media (max-width: 640px) {
          .facilities-page { padding: 45px 5% 60px; }
          .facilities-heading { margin-bottom: 30px; }
          .facilities-heading p { font-size: 18px; }
          .facility-image { flex-basis: 36%; padding: 8px; }
          .facility-content { padding: 12px 12px 12px 7px; }
          .facility-icon { width: 33px; height: 33px; }
          .facility-content h2 { font-size: 20px; }
          .facility-content h3 { font-size: 14px; }
          .facility-content p { font-size: 15px; }
          .facility-arrow { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .facilities-page [data-anim] { opacity: 1 !important; animation: none !important; }
          .facility-card, .facility-image img, .facility-icon,
          .facility-arrow, .facility-bottom-line { transition: none; }
          .facility-card::after { display: none; }
        }
      `}</style>

    </main>
  );
}