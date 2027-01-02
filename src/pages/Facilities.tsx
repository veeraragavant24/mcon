import { useEffect, useRef } from 'react';
import { BedDouble, BusFront, FlaskConical, BookOpen, Utensils, MonitorPlay } from 'lucide-react';

const facilities = [
  {
    title: 'Hostel Facilities',
    subtitle: 'A comfortable home away from home',
    description:
      'Our hostel provides a safe, comfortable and welcoming residential environment where students can relax and focus on their studies.',
    points: ['Separate hostels for boys and girls', 'Mess and Wi-Fi available', '24/7 security'],
    icon: BedDouble,
  },
  {
    title: 'Transport Facilities',
    subtitle: 'Safe and convenient transportation',
    description:
      'College transportation offers convenient connectivity for students and staff, making daily travel comfortable.',
    points: ['Transport for students and staff', 'Convenient daily connectivity', 'Less stress on the way to campus'],
    icon: BusFront,
  },
  {
    title: 'Nursing Laboratories',
    subtitle: 'Learning through practical experience',
    description:
      'Well-equipped nursing laboratories provide hands-on training to develop essential clinical knowledge and practical skills.',
    points: ['Hands-on skills practice', 'Simulation before ward duty', 'Builds confidence in patient care'],
    icon: FlaskConical,
  },
  {
    title: 'Library',
    subtitle: 'A space for knowledge and discovery',
    description:
      'Our library provides a peaceful academic environment with valuable resources for nursing education and research.',
    points: ['Nursing books and study resources', 'AV theater for visual learning', 'Quiet space for study and research'],
    icon: BookOpen,
  },
  {
    title: 'Mess & Dining',
    subtitle: 'A welcoming space to refresh and recharge',
    description:
      'The dining facility offers a comfortable and hygienic environment for students to enjoy their meals.',
    points: ['Hygienic dining environment', 'Comfortable seating for students', 'A place to relax between classes'],
    icon: Utensils,
  },
  {
    title: 'Smart Classrooms',
    subtitle: 'Technology-enabled learning',
    description:
      'Modern classrooms with digital teaching tools support interactive, engaging and effective learning.',
    points: ['Digital teaching tools', 'Interactive lessons', 'Supports better understanding of concepts'],
    icon: MonitorPlay,
  },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&display=swap');
.facilities-page{width:100%;min-height:100vh;overflow:hidden;background:#F3F6FC;padding:135px 24px 90px}
.facilities-page h1,.facilities-page h2,.facilities-page h3,.facilities-page p,.facilities-page li,.facilities-page span{font-family:'Cormorant Garamond',serif;font-variant-numeric:lining-nums}

.facilities-heading{max-width:700px;margin:0 auto 70px;text-align:center}
.facilities-label{color:#8C6A1F;font-size:14px;font-weight:700;letter-spacing:2px}
.facilities-heading h1{margin:10px 0 0;color:#071A36;font-size:clamp(32px,4vw,44px);font-weight:700}
.facilities-heading h1 span{color:#063DAC}
.heading-line{width:65px;height:3px;margin:17px auto;background:#D6B568;border-radius:10px}
.facilities-heading p{margin:0;color:#000;font-size:18px;font-weight:600;line-height:1.6}

/* Open text columns, no photos or cards */
.facilities-list{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:60px 72px}
.facility-text{padding-top:28px;border-top:1px solid rgba(214,181,104,.6)}

.facility-title{display:flex;align-items:center;gap:14px}
.facility-title svg{flex-shrink:0;color:#063DAC}
.facility-text h2{margin:0;color:#071A36;font-size:clamp(24px,2.4vw,30px);font-weight:700;line-height:1.2}
.facility-text h3{margin:10px 0 0;color:#8C6A1F;font-size:15px;font-weight:700;line-height:1.4}
.facility-text p{max-width:470px;margin:12px 0 0;color:#000;font-size:17px;font-weight:600;line-height:1.6}
.facility-text ul{max-width:470px;margin:12px 0 0;padding-left:20px}
.facility-text li{color:#000;font-size:17px;font-weight:600;line-height:1.7}
.facility-text li::marker{color:#B8964E}

/* Reveal once */
.facilities-page [data-anim]{opacity:0}
.facilities-page [data-anim][data-in]{opacity:1;animation:1.2s cubic-bezier(.22,1,.36,1) backwards}
.facilities-page [data-anim="up"][data-in]{animation-name:fac-up}
@keyframes fac-up{from{opacity:0;translate:0 35px}}

@media(max-width:768px){
.facilities-page{padding:130px 20px 60px}
.facilities-heading{margin-bottom:45px}
.facilities-heading p{font-size:17px}
.facilities-list{grid-template-columns:1fr;gap:40px}
.facility-text p,.facility-text ul{max-width:none}
.facility-text p,.facility-text li{font-size:16px}
.facility-text h3{font-size:14px}
}
@media(prefers-reduced-motion:reduce){
.facilities-page [data-anim]{opacity:1!important;animation:none!important}
}
`;

export default function Facilities() {
  const pageRef = useRef<HTMLElement>(null);

  // Scroll animations: play once
  useEffect(() => {
    const root = pageRef.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          (target as HTMLElement).dataset.in = 'true';
          observer.unobserve(target);
        });
      },
      { threshold: 0.12 }
    );

    const animate = (selector: string, type: (i: number) => string, step = 0) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.dataset.anim = type(i);
        el.style.animationDelay = `${i * step}s`;
        observer.observe(el);
      });
    };

    animate('.facilities-heading > *', () => 'up', 0.15);
    animate('.facility-text', () => 'up');

    return () => observer.disconnect();
  }, []);

  return (
    <main className="facilities-page" data-header-theme="light" ref={pageRef}>
      <style>{styles}</style>

      <section className="facilities-heading">
        <span className="facilities-label">STUDENT LIFE & INFRASTRUCTURE</span>
        <h1>
          Our <span>Facilities</span>
        </h1>
        <div className="heading-line" />
        <p>
          Creating a supportive environment that encourages learning, personal
          growth and professional excellence.
        </p>
      </section>

      <section className="facilities-list">
        {facilities.map(({ title, subtitle, description, points, icon: Icon }) => (
          <article className="facility-text" key={title}>
              <div className="facility-title">
                <Icon size={30} strokeWidth={1.6} />
                <h2>{title}</h2>
              </div>
              <h3>{subtitle}</h3>
              <p>{description}</p>
              <ul>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
          </article>
        ))}
      </section>
    </main>
  );
}