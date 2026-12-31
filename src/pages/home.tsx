import { useEffect, useRef, useState } from 'react';

import {
 Stethoscope,
Baby,
Users,
HeartPulse,
Brain,
GraduationCap,
Hospital,
BadgeCheck,
TrendingUp,
MapPin,
Phone,
Mail,
ArrowRight,
BookOpen,
Building2,
ShieldCheck,
X,
ChevronLeft,
ChevronRight,
ClipboardCheck,
ChartNoAxesCombined,
Microscope,
Dna,

} from 'lucide-react';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import { SectionHeading } from '@/components/SectionHeading';
import NewsEvents from "@/components/NewsEvents";
import {
  college,
  departments,
  whyChoose,
  facilities,
  galleryImages,
  aboutImage,
  trainingImage,
  campusImage,
  labImage,
  graduationImage,
} from '@/lib/content';
import Hero from '@/components/Hero';
import type { Page } from "../App";

interface HomeProps {
  navigate: (page: Page) => void;
}


const iconMap: Record<string, typeof Stethoscope> = {
  Stethoscope, Baby, Users, HeartPulse, Brain, GraduationCap, Hospital, BadgeCheck, TrendingUp,
};
/* ---------- Programme Data ---------- */
const PROGRAMS = [
  {
    code: 'B.Sc',
    name: 'Bachelor of Science in Nursing',
    duration: '4 Years',
    intake: '100 Seats',
    level: 'Undergraduate',
  },
  {
    code: 'M.Sc',
    name: 'Master of Science in Nursing',
    duration: '2 Years',
    intake: '30 Seats',
    level: 'Postgraduate',
  },
  {
    code: 'P.B.B.Sc',
    name: 'Post Basic B.Sc. Nursing',
    duration: '2 Years',
    intake: '30 Seats',
    level: 'Undergraduate',
  },
];


/* ---------- 1. Introduction split ---------- */

function Introduction({ navigate }: HomeProps) {
  return (
    <section
      id="intro"
      data-header-theme="light"
      className="relative overflow-visible bg-lavender py-16 sm:py-20 lg:py-28"
    >
      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* LEFT IMAGE AND EXPERIENCE BADGE */}
        <Reveal variant="left" className="relative z-10 overflow-visible">
          <div className="relative isolate overflow-visible pb-7 pr-7">

          
<img
  src='/campus/welcome.jpeg'
  alt="Madha College of Nursing campus"
  loading="lazy"
  className="relative z-0 block aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
/>

            {/* EXPERIENCE BADGE */}
            <div className="absolute bottom-0 right-0 z-20 rounded-2xl border border-gold/30 bg-navy px-6 py-4 shadow-cardHover transition-transform duration-500 hover:-translate-y-2 sm:px-7 sm:py-5">

              <p className="font-display text-3xl font-semibold text-gold sm:text-4xl">
                <CountUp target={25} suffix="+" />
              </p>

              <p className="mt-1 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] text-lavender/80 sm:text-xs sm:tracking-widest">
                Years of Excellence
              </p>

              

            </div>
          </div>
        </Reveal>

        {/* RIGHT CONTENT */}
        <Reveal variant="right" className="flex flex-col gap-5">

          {/* LABEL */}
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
            <span className="h-px w-8 bg-gold" aria-hidden />
            Welcome
          </p>

          {/* HEADING */}
          <h2 className="font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            Where Compassion Meets
            <br />
           Clinical Excellence
          </h2>
{/* DESCRIPTION */}
<p className="text-justify [text-align-last:left] [text-justify:inter-word] leading-relaxed text-navy/70">
  At Madha College of Nursing, we believe that great nurses are made
  through rigorous academic training, hands-on clinical exposure,
  and character development rooted in compassion. Our 25-year legacy
  reflects a deep commitment to producing healthcare professionals
  who lead with both skill and heart.
</p>

<p className="text-justify [text-align-last:left] [text-justify:inter-word] leading-relaxed text-navy/70">
  Learning and practical training take precedence here — our alumni
  have been placed at several prestigious hospitals and healthcare
  groups across India and abroad.
</p>

          {/* BUTTON */}
<div className="flex flex-wrap gap-4 pt-2">
  <button
    type="button"
    onClick={() => navigate("about")}
    className="btn-navy"
  >
    Discover More
    <ArrowRight className="h-4 w-4" />
  </button>
</div>

        </Reveal>

      </div>
    </section>
  );
}

/* ---------- 2. Why Choose ---------- */
function WhyChoose() {
  return (
    <section id="why" data-header-theme="light" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          label="Why Choose Madha"
          title={<>Education That Puts <span className="text-gold-deep">Practice First</span></>}
          description="A student-friendly environment where learning and hands-on training take precedence at every step."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {(whyChoose as Array<{
  title: string;
  description: string;
  icon?: string;
}>).map((item, i) => {
  const Icon = iconMap[item.icon ?? ''] ?? BadgeCheck;
            return (
              <Reveal key={item.title} variant="up" delay={i * 120}>
                <div className="group h-full rounded-3xl border border-navy/10 bg-lavender p-7 transition-all duration-300 hover:-translate-y-2 hover:border-gold/60 hover:shadow-cardHover">
                  <span className="mb-5 flex items-center justify-center rounded-2xl bg-sapphire-gradient text-gold transition-transform duration-300 group-hover:scale-110" style={{ height: 52, width: 52 }}>
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mb-2 font-display text-xl font-semibold text-navy">{item.title}</h3>
<p className="why-text text-justify text-black">
  {item.description}
</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. Stats (dark band) ---------- */

function Stats() {
  const stats = [
    { value: 25, suffix: '+', label: 'Years of Service' },
    { value: 3200, suffix: '+', label: 'Alumni Placed Globally' },
    { value: 18, suffix: '', label: 'Affiliated Hospitals' },
    { value: 98, suffix: '%', label: 'Placement Rate' },
    { value: 120, suffix: '+', label: 'Faculty Members' },
  ];

  const [runCount, setRunCount] = useState(0);
  const statsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = statsRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRunCount((prev) => prev + 1);
        }
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={statsRef}
      data-header-theme="dark"
      className="bg-sapphire-gradient py-14 sm:py-16"
    >
      <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-5">
        {stats.map((s, i) => (
          <Reveal
            key={`${s.label}-${runCount}`}
            variant="up"
            delay={i * 110}
            className="text-center"
          >
            <p className="font-display text-4xl font-semibold text-gold sm:text-5xl">
              <CountUp
                key={`${s.value}-${runCount}`}
                target={s.value}
                suffix={s.suffix}
              />
            </p>

            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-white">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}





/* ---------- 3. Programmes ---------- */

function Programmes({ navigate }: { navigate: (page: Page) => void }) {
  const goToAcademics = () => navigate('courses');

  return (
    <section
      id="programmes"
      data-header-theme="light"
      className="bg-lavender py-16 sm:py-20 lg:py-28"
    >
      <div className="container-x">
        <SectionHeading
          label="Academic Programmes"
          title={
            <>
              Pathways to a{' '}
              <span className="text-gold-deep">Nursing Career</span>
            </>
          }
          description={`Affiliated to ${college.university}. Our programmes combine academic excellence with practical clinical training.`}
        />

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <Reveal key={p.code} variant="up" delay={i * 140}>
              <article
                onClick={goToAcademics}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    goToAcademics();
                  }
                }}
                role="link"
                tabIndex={0}
                aria-label={`Explore ${p.name}`}
                className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-500 hover:-translate-y-3 hover:shadow-cardHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="h-1.5 w-full bg-gold" />

                <div className="relative overflow-hidden bg-sapphire-gradient px-7 pb-8 pt-8">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />
                  <div className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 rounded-full border border-white/10" />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-gold-light">
                      {p.level}
                    </span>

                    <BookOpen className="h-7 w-7 text-gold" strokeWidth={1.5} />
                  </div>

                  <h3 className="relative z-10 mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {p.code}
                  </h3>

                  <p className="relative z-10 mt-3 max-w-[260px] text-base font-medium leading-relaxed text-white/85">
                    {p.name}
                  </p>
                </div>

                <div className="flex flex-1 flex-col px-7 py-7">
                  <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-navy/45">
                    Programme Overview
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-gold/30 bg-lavender px-3 py-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-navy/55">
                        Duration
                      </p>
                      <p className="mt-1.5 text-xl font-bold text-royal">
                        {p.duration}
                      </p>
                    </div>

                    <div className="rounded-xl border border-gold/30 bg-lavender px-3 py-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-navy/55">
                        Annual Intake
                      </p>
                      <p className="mt-1.5 text-xl font-bold text-royal">
                        {p.intake}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto mt-7 border-t border-navy/10 pt-6">
                    <div className="flex w-full items-center justify-between text-sm font-semibold text-royal transition-colors duration-300 group-hover:text-gold-deep">
                      <span>Explore Programme</span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lavender transition-all duration-300 group-hover:translate-x-1 group-hover:bg-gold">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center lg:mt-16">
          <Reveal>
            <button
              type="button"
              onClick={goToAcademics}
              className="inline-flex items-center gap-3 rounded-full bg-sapphire-gradient px-8 py-4 text-sm font-semibold text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover"
            >
              Explore Admissions & Curriculum
              <ArrowRight className="h-4 w-4 text-gold" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}




/* ---------- 4. Departments ---------- */

function Departments({ navigate }: { navigate: (page: Page) => void }) {
  const goToDepartments = () => navigate('departments');

  return (
    <section
      id="departments"
      data-header-theme="light"
      className="bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="container-x">
        <SectionHeading
          label="Departments"
          title={
            <>
              Speciality <span className="text-gold-deep">Departments</span>
            </>
          }
          description="Specialised academic departments guiding students through every branch of nursing practice."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {departments.map((d, i) => {
            const Icon = iconMap[d.icon] ?? Stethoscope;
            const fromLeft = i % 2 === 0;

            return (
              <Reveal
                key={d.name}
                variant={fromLeft ? 'left' : 'right'}
                delay={Math.floor(i / 2) * 100}
              >
                <article
                  onClick={goToDepartments}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      goToDepartments();
                    }
                  }}
                  role="link"
                  tabIndex={0}
                  aria-label={`Explore ${d.name} department`}
                  className="group flex h-full cursor-pointer items-start gap-5 rounded-3xl border border-navy/10 bg-lavender p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold/60 hover:shadow-cardHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-7"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold transition-all duration-300 group-hover:scale-110 group-hover:bg-sapphire-gradient">
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="mb-1.5 font-display text-lg font-semibold leading-snug text-navy transition-colors duration-300 group-hover:text-royal">
                      {d.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-navy/65">
                      {d.description}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal transition-all duration-300 group-hover:gap-3 group-hover:text-gold-deep">
                      Explore Department
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}


/* ---------- ResearchInnovation ---------- */

function AnimatedResearchNumber({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  start,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number | null = null;
    let animationFrame = 0;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Number((value * eased).toFixed(decimals)));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, value, decimals]);

  return (
    <>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </>
  );
}

function ResearchInnovation() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const researchCards = [
    {
      icon: Microscope,
      title: 'Infectious Disease Management',
      highlight: '14 Published Papers',
      description:
        'Pioneering research on post-COVID respiratory care protocols adopted across Tamil Nadu.',
    },
    {
      icon: Dna,
      title: 'Paediatric Care Innovation',
      highlight: '₹28L Research Grant',
      description:
        'DST-funded project on neonatal care practices improving outcomes in rural healthcare settings.',
    },
    {
      icon: Hospital,
      title: 'Community Health Outreach',
      highlight: '12,000+ Patients Served',
      description:
        'Longitudinal study on community nursing interventions in urban slums of Chennai.',
    },
    {
      icon: TrendingUp,
      title: 'Evidence-Based Practice',
      highlight: '96 Conference Presentations',
      description:
        'Faculty and students presenting research at national and international nursing conferences.',
    },
  ];

  const stats = [
    { value: 48, suffix: '+', label: 'Research Papers' },
    {
      value: 1.2,
      prefix: '₹',
      suffix: 'Cr',
      decimals: 1,
      label: 'Grant Funding',
    },
    { value: 6, label: 'Active Projects' },
  ];

  return (
    <section
      ref={sectionRef}
      id="research"
      data-header-theme="light"
      className="relative isolate overflow-hidden bg-[#F3F6FC] px-5 py-20 sm:px-8 lg:py-28"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#0D4CC0]/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#D6B568]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT CONTENT */}
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-12 opacity-0'
          }`}
        >
          <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-[#D6B568]">
            <span className="h-[2px] w-9 rounded-full bg-[#D6B568]" />
            Research & Innovation
          </p>

          <h2 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#172554] sm:text-5xl lg:text-[54px]">
            Advancing Nursing
            <br />
            Science in
            <br />
            <span className="relative inline-block text-[#063DAC]">
              South Asia
              <span className="absolute -bottom-2 left-0 h-[3px] w-0 rounded-full bg-[#D6B568] transition-all delay-700 duration-1000"
                style={{ width: isVisible ? '100%' : '0%' }}
              />
            </span>
          </h2>

         <p
  className={`mt-8 max-w-xl text-justify [text-align-last:left] [text-justify:inter-word] text-base leading-8 text-[#526078] transition-all delay-200 duration-1000 sm:text-lg ${
    isVisible
      ? 'translate-y-0 opacity-100'
      : 'translate-y-8 opacity-0'
  }`}
>
  Our faculty and research scholars pursue impactful research
  funded by DST, ICMR, and international bodies — driving
  meaningful improvements in patient care and healthcare policy.
</p>

          {/* ANIMATED STATISTICS */}
          <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                style={{
                  transitionDelay: `${400 + index * 180}ms`,
                }}
                className={`transition-all duration-700 ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
              >
                <h3 className="whitespace-nowrap text-3xl font-extrabold tracking-tight text-[#D6B568] sm:text-5xl">
                  <AnimatedResearchNumber
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    decimals={stat.decimals}
                    start={isVisible}
                  />
                </h3>

                <div className="mt-3 h-[2px] w-9 rounded-full bg-[#063DAC] transition-all duration-700"
                  style={{
                    width: isVisible ? '36px' : '0px',
                  }}
                />

                <p className="mt-3 text-xs font-semibold leading-5 text-[#526078] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT RESEARCH CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {researchCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                style={{
                  transitionDelay: `${index * 160}ms`,
                }}
                className={`group relative overflow-hidden rounded-[22px] border border-[#D6B568]/35 bg-white p-6 shadow-[0_8px_30px_rgba(6,61,172,0.05)] transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#D6B568] hover:shadow-[0_18px_40px_rgba(6,61,172,0.12)] sm:p-7 ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-14 opacity-0'
                }`}
              >
                {/* GOLD TOP ACCENT */}
                <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#D6B568] transition-all duration-700 group-hover:w-full" />

                {/* ICON */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#063DAC]/10 text-[#063DAC] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#063DAC] group-hover:text-white">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#172554] transition-colors duration-300 group-hover:text-[#063DAC]">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm font-bold text-[#0D4CC0]">
                  {card.highlight}
                </p>

  <p className="mt-4 text-justify [text-align-last:left] [text-justify:inter-word] text-sm sm:text-base lg:text-lg leading-[1.7] text-black">
  {card.description}
</p>

                {/* BOTTOM ACCENT */}
                <div className="mt-5 h-[2px] w-0 rounded-full bg-[#D6B568] transition-all duration-500 group-hover:w-14" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}






/* ---------- 5. Clinical Training ---------- */

function ClinicalTraining() {
  const trainingFeatures = [
    {
      icon: Hospital,
      text: 'Regular clinical postings across partner hospitals',
    },
    {
      icon: Building2,
      text: 'Simulation labs for skill practice before ward duty',
    },
    {
      icon: ShieldCheck,
      text: 'Supervised training aligned to university standards',
    },
  ];

  return (
    <section
      id="training"
      data-header-theme="dark"
      className="relative isolate overflow-hidden bg-[#071A36] py-16 sm:py-20 lg:py-28"
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-20 opacity-[0.12]" aria-hidden>
        <img
          src={campusImage}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      {/* BLUE OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071A36] via-[#0A2450]/95 to-[#063DAC]/75" />

      {/* BLUE GLOW */}
      <div className="clinical-glow-loop pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#063DAC]/20 blur-[120px]" />

      {/* GOLD GLOW */}
      <div className="clinical-glow-loop clinical-glow-delay pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#D6B568]/10 blur-[120px]" />

      <div className="container-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="order-2 lg:order-1">

          <Reveal variant="right">
            <div className="flex flex-col gap-5">

              {/* LABEL */}
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#D6B568]">
                <span className="h-[2px] w-8 rounded-full bg-[#D6B568]" />
                Clinical Training
              </p>

              {/* HEADING */}
              <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Hands-On Training at Premier{' '}
                <span className="text-[#D6B568]">
                  Hospitals
                </span>
              </h2>

              {/* DESCRIPTION */}
              <p className="max-w-xl text-justify [text-align-last:left] [text-justify:inter-word] text-base leading-8 text-[#DCE5F3]/80 sm:text-lg">
  Our students spend 50% of their academic time in live hospital
  environments. Through structured rotations across 18 affiliated
  hospitals, they develop clinical competency that employers
  recognise from day one.
</p>
              {/* FEATURES */}
              <ul className="mt-3 space-y-4">
                {trainingFeatures.map((f, index) => (
                  <li
                    key={f.text}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-sm text-[#F1F5F9] transition-all duration-500 hover:translate-x-2 hover:border-[#D6B568]/50 hover:bg-white/[0.08] sm:text-base"
                    style={{
                      transitionDelay: `${index * 150}ms`,
                    }}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6B568]/25 bg-[#D6B568]/10 text-[#D6B568] transition-all duration-300 group-hover:bg-[#D6B568] group-hover:text-[#071A36]">
                      <f.icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>

                    <span className="leading-relaxed">
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>

            </div>
          </Reveal>

        </div>

        {/* RIGHT IMAGE */}
        <div className="order-1 lg:order-2">
          <Reveal variant="clip-side">
            <div className="group relative">

              {/* GOLD BORDER */}
              <div className="absolute -inset-2 rounded-[28px] border border-[#D6B568]/35 transition-all duration-700 group-hover:-inset-3 group-hover:border-[#D6B568]/75" />

              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.3)]">
                <img
                  src={trainingImage}
                  alt="Nursing students engaged in practical clinical learning"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A36]/65 via-transparent to-transparent" />

                {/* CAPTION */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B568]/40 bg-[#071A36]/75 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#D6B568]" />
                    Practical Clinical Learning
                  </span>
                </div>
              </div>

              {/* GOLD CORNER */}
              <div className="absolute -bottom-4 -right-4 h-16 w-16 rounded-br-[28px] border-b-2 border-r-2 border-[#D6B568]/80" />

            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}


/* ---------- ALUMNI STORIES ---------- */

function AlumniStories() {
  const alumni = [
    {
      name: 'Muthamil Selvam M',
      initials: 'PV',
      course: 'B.Sc. Nursing, Batch 2017',
      workplace: 'AIIMS, Delhi',
      quote:
        'My college was not just a place where I earned my B.Sc. Nursing degree; it was where I discovered my strength, confidence, and passion for caring. The guidance of my faculty, clinical exposure, and supportive learning environment shaped me both personally and professionally. I will always be proud to be an alumnus of my college.',
    },
    {
      name: 'Hari Gobu H',
      initials: 'AK',
      course: 'M.Sc. Nursing, Batch 2010',
      workplace: 'Government Medical College & Hospital, Chandigarh',
      quote:
        'From classrooms to clinical practice, every experience during my M.Sc. Nursing journey contributed to who I am today. The experiences I gained here continue to guide me in my professional journey. Forever grateful for the foundation my institution gave me.',
    },
    {
      name: 'Kanimozhi T',
      initials: 'KR',
      course: 'Post Basic B.Sc., Batch 2022',
      workplace: 'Kanniyappa Community College, Minjur',
      quote:
        'Joining P.B.B.Sc. Nursing was a significant step in my professional journey. My college gave me opportunities to learn, grow, and discover my potential. The knowledge, values, and memories I gained here will always remain a treasured part of my career.',
    },
  ];

  return (
    <section
      id="alumni"
      data-header-theme="dark"
      className="relative isolate overflow-hidden bg-[#071A36] py-20 sm:py-24 lg:py-28"
    >
     {/* SUBTLE BACKGROUND GRID */}
<div
  className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
  style={{
    backgroundImage:
      'linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)',
    backgroundSize: '55px 55px',
  }}
/>

      <div className="container-x relative">

        {/* SECTION HEADER */}
        <Reveal variant="up">
          <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">

            {/* LABEL */}
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#D6B568]/30 bg-[#D6B568]/10 px-5 py-2">
              <span className="h-2 w-2 rounded-full bg-[#D6B568]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D6B568]">
                Alumni Voices
              </span>
            </div>

            {/* HEADING */}
            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Stories That Inspire.
              <span className="block mt-2 text-[#D6B568]">
                Legacies That Continue.
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#DCE5F3]/75 sm:text-base">
              Every graduate carries a story of dedication, growth, and
              achievement. Discover how the MCON learning journey continues
              to shape nursing professionals and inspire future generations.
            </p>

            {/* GOLD DIVIDER */}
            <div className="mx-auto mt-7 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D6B568]" />
              <span className="h-2 w-2 rotate-45 bg-[#D6B568]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D6B568]" />
            </div>

          </div>
        </Reveal>

        {/* ALUMNI TESTIMONIAL CARDS */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">

          {alumni.map((person, index) => (
            <Reveal
              key={person.name}
              variant="up"
              delay={index * 150}
              className="h-full"
            >
              <article className="alumni-card group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-br from-[#FFFFFF]/[0.10] to-[#FFFFFF]/[0.035] p-6 shadow-[0_15px_45px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-[#D6B568]/60 hover:shadow-[0_25px_55px_rgba(0,0,0,0.3)] sm:p-7">

                {/* TOP GOLD ACCENT */}
                <div className="absolute left-0 top-0 h-[3px] w-0 bg-gradient-to-r from-[#D6B568] to-[#F0DDAA] transition-all duration-700 group-hover:w-full" />

              {/* DECORATIVE QUOTE */}
<div className="pointer-events-none absolute right-5 top-4 select-none font-serif text-8xl leading-none text-[#D6B568]/10 transition-all duration-500 group-hover:text-[#D6B568]/20">
  “
</div>

                {/* STAR RATINGS */}
                <div className="mb-6 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className="text-lg text-[#D6B568] transition-transform duration-300 group-hover:scale-110"
                      style={{ transitionDelay: `${star * 40}ms` }}
                    >
                      ★
                    </span>
                  ))}
                  <span className="ml-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#DCE5F3]/55">
                    Alumni Story
                  </span>
                </div>

                {/* TESTIMONIAL */}
                <blockquote className="relative flex-1">
                  <p className="font-display text-base italic leading-8 text-[#F1F5F9]/90 sm:text-[17px]">
                    “{person.quote}”
                  </p>
                </blockquote>

                {/* DIVIDER */}
                <div className="my-7 h-px w-full bg-gradient-to-r from-[#D6B568]/40 via-white/10 to-transparent" />

                {/* ALUMNI PROFILE */}
                <div className="flex items-start gap-4">

                  {/* INITIALS AVATAR */}
                  <div className="relative shrink-0">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D6B568]/45 bg-gradient-to-br from-[#0D4CC0] to-[#071A36] text-sm font-bold text-white shadow-lg transition-all duration-500 group-hover:rotate-3 group-hover:scale-110 group-hover:border-[#D6B568]">
                      {person.initials}
                    </div>
                    <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-[3px] border-[#10294A] bg-[#D6B568]" />
                  </div>

                  {/* DETAILS */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#F0DDAA]">
                      {person.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium leading-5 text-[#DCE5F3]/65 sm:text-sm">
                      {person.course}
                    </p>

                    <p className="mt-2 text-sm font-medium leading-6 text-[#D6B568]">
                      {person.workplace}
                    </p>
                  </div>

                </div>

                {/* BOTTOM DECORATIVE LINE */}
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
                    Madha College of Nursing
                  </span>
                  <span className="h-1.5 w-8 rounded-full bg-[#D6B568]/60 transition-all duration-500 group-hover:w-14 group-hover:bg-[#D6B568]" />
                </div>

              </article>
            </Reveal>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <Reveal variant="up" delay={250}>
          <div className="mt-12 text-center sm:mt-16">
            <p className="font-display text-lg italic text-[#DCE5F3]/80 sm:text-xl">
              “Once a part of MCON, always a part of our story.”
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-[#D6B568]">
              The MCON Alumni Community
            </p>
          </div>
        </Reveal>

      </div>
    </section>
  );
}



/* ---------- 6. Infrastructure ---------- */
function Infrastructure() {
  return (
    <section id="infrastructure" data-header-theme="light" className="bg-lavender py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          label="Infrastructure"
          title={<>Labs, Library & <span className="text-gold-deep">Campus Facilities</span></>}
          description="A well-equipped campus designed to support every aspect of nursing education and student life."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          <Reveal variant="clip">
            <img src={labImage} alt="Microscopes in the college science laboratory" loading="lazy" className="aspect-[16/10] w-full rounded-3xl object-cover shadow-card" />
          </Reveal>
          <Reveal variant="zoom-in" delay={120}>
            <img src={campusImage} alt="College campus building" loading="lazy" className="aspect-[16/10] w-full rounded-3xl object-cover shadow-card" />
          </Reveal>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {facilities.map((f, i) => (
            <Reveal key={f} variant="up" delay={Math.min(i * 60, 400)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-medium text-navy shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold-deep">
                <BadgeCheck className="h-4 w-4 text-gold-deep" /> {f}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. Faculty (dark) ---------- */
function Faculty() {
  return (
    <section id="faculty" data-header-theme="dark" className="bg-navy-deep py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          dark
          label="Faculty & Academic Team"
          title={<>Guided by Experienced Educators</>}
          description="Quality education imparted by well-experienced, capable faculty who mentor students personally and professionally."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:mt-16">
          {[
            { img: 'https://images.pexels.com/photos/4930705/pexels-photo-4930705.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Faculty nurse smiling in a hospital corridor', role: 'Experienced Nurse Educators', note: 'Dedicated teaching staff across all five speciality departments.' },
            { img: 'https://images.pexels.com/photos/32115899/pexels-photo-32115899.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Nurse standing confidently with stethoscope', role: 'Clinical Instructors', note: 'Supervising hands-on ward training and simulation practice.' },
            { img: 'https://images.pexels.com/photos/35645527/pexels-photo-35645527.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Healthcare professional conducting a patient check', role: 'Principal’s Office', note: 'Academic leadership committed to student success.' },
          ].map((m, i) => (
            <Reveal key={m.role} variant="rotate" delay={i * 140}>
              <figure className="group overflow-hidden rounded-3xl bg-royal/30 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-cardHover">
                <div className="overflow-hidden">
                  <img src={m.img} alt={m.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <figcaption className="px-6 py-5">
                  <p className="font-display text-lg font-semibold text-lavender">{m.role}</p>
                  <p className="mt-1 text-sm leading-relaxed text-lavender/65">{m.note}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Gallery with lightbox ---------- */
function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? null : (o + 1) % galleryImages.length));
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? null : (o - 1 + galleryImages.length) % galleryImages.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <section id="gallery" data-header-theme="light" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          label="Campus Life & Gallery"
          title={<>Moments From <span className="text-gold-deep">Campus Life</span></>}
          description="Training sessions, student life, and celebration — a glimpse of everyday life at Madha College of Nursing."
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:mt-16 lg:grid-cols-4">
          {galleryImages.map((img, i) => (
            <Reveal key={img.url} variant="zoom-in" delay={(i % 4) * 100}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open image: ${img.alt}`}
                className="group block w-full overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <button type="button" onClick={() => setOpen(null)} aria-label="Close image viewer" className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-gold hover:text-navy">
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + galleryImages.length) % galleryImages.length); }}
            className="absolute left-3 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-gold hover:text-navy sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure className="max-h-[85vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={galleryImages[open].url} alt={galleryImages[open].alt} className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center text-sm text-lavender/75">{galleryImages[open].alt}</figcaption>
          </figure>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % galleryImages.length); }}
            className="absolute right-3 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-gold hover:text-navy sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------- 9. Student life (split, light) ---------- */
function StudentLife() {
  return (
    <section id="student-life" data-header-theme="light" className="bg-lavender py-16 sm:py-20 lg:py-28">
      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="clip">
          <img src={graduationImage} alt="Graduates celebrating with diplomas" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card" />
        </Reveal>
        <Reveal variant="left" className="flex flex-col gap-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
            <span className="h-px w-8 bg-gold" aria-hidden /> Student Life
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            A Campus Where Careers and Friendships Grow
          </h2>
          <p className="leading-relaxed text-navy/70">
            Hostel accommodation for boys and girls, sports, gym, transport, and a well-stocked library — campus
            facilities that support students through every stage of their nursing journey, from first semester to
            graduation.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {['Separate boys & girls hostels', 'Library & AV theater', 'Sports and gym facilities', 'Transport & 24/7 security'].map((f) => (
              <div key={f} className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-sm">
                <BadgeCheck className="h-5 w-5 shrink-0 text-gold-deep" />
                <span className="text-sm font-medium text-navy">{f}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}



/* ---------- 11. Contact ---------- */
function Contact() {
  const cards = [
    { icon: MapPin, title: 'Visit Us', lines: [college.address], href: 'https://www.google.com/maps/search/?api=1&query=Madha+College+of+Nursing+Kundrathur+Chennai', action: 'Open in Maps' },
    { icon: Phone, title: 'Call Us', lines: [college.phone, college.phoneAlt], href: college.phoneHref, action: 'Call now' },
    { icon: Mail, title: 'Email Us', lines: [college.email], href: college.emailHref, action: 'Send email' },
  ];
  return (
    <section id="contact" data-header-theme="light" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          label="Contact"
          title={<>Get in Touch</>}
          description="Questions about admissions, eligibility, or campus life? Reach out — we are happy to help."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16">
          {cards.map((c, i) => (
            <Reveal key={c.title} variant={i === 1 ? 'down' : 'up'} delay={i * 120}>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex h-full flex-col items-center gap-3 rounded-3xl border border-navy/10 bg-lavender p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-gold/60 hover:shadow-cardHover"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sapphire-gradient text-gold transition-transform duration-300 group-hover:scale-110">
                  <c.icon className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <h3 className="font-display text-xl font-semibold text-navy">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className="text-sm leading-relaxed text-navy/70">{l}</p>
                ))}
                <span className="mt-auto pt-2 text-sm font-semibold text-royal group-hover:text-gold-deep">{c.action} →</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 12. Admissions CTA ---------- */
function AdmissionsCTA() {
  return (
    <section id="admissions" data-header-theme="dark" className="relative overflow-hidden bg-navy py-16 sm:py-20 lg:py-24">
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sapphire/30 blur-3xl" aria-hidden />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-royal/40 blur-3xl" aria-hidden />
      <div className="container-x relative text-center">
        <Reveal variant="blur" className="mx-auto flex max-w-2xl flex-col items-center gap-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden /> Admissions Open <span className="h-px w-8 bg-gold" aria-hidden />
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Begin Your Nursing Journey With Madha
          </h2>
          <p className="max-w-xl text-lavender/75">
            Applications are open for the new academic year. Contact the college office to learn about eligibility,
            the application process, and hostel facilities.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href={college.phoneHref} className="btn-gold">
              <Phone className="h-4 w-4" /> Call {college.phone}
            </a>
            <a href={college.emailHref} className="btn-outline-light">
              <Mail className="h-4 w-4" /> Email the Office
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@400;500;600;700&display=swap');
  .home-page { font-family: 'Jost', sans-serif; }
  .home-page h1, .home-page h2, .home-page h3, .home-page .font-display,
  .home-page p, .home-page p * {
    font-family: 'Cormorant Garamond', serif !important;
    font-variant-numeric: lining-nums;
    letter-spacing: normal !important;
  }
  .home-page h2, .home-page h3 { font-weight: 600 !important; }

  .home-page p:is(.leading-relaxed, .leading-7, .leading-8) {
    font-weight: 500;
    font-size: 18px !important;
    line-height: 1.6;
  }
    
    
  .home-page [data-header-theme="light"] p:is(.leading-relaxed, .leading-7, .leading-8) {
    color: #000000 !important;
  }

  @media (min-width: 640px) {
    .home-page p:is(.leading-relaxed, .leading-7, .leading-8) { font-size: 20px !important; }
  }
    @media (min-width: 1024px) {
  .home-page #why p.why-text {
    font-size: 17px !important;
    line-height: 1.6 !important;
   
  }
}
`;


export default function Home({ navigate }: HomeProps) {
  return (
    <main className="home-page">
      <style>{fontStyles}</style>

      <Hero />

      <Introduction navigate={navigate} />
      <NewsEvents />
      <WhyChoose />
      <Stats />
      

      {/* Programme cards navigate to Academic page */}
      

      {/* Department cards navigate to Departments page */}
     

      <ResearchInnovation />
      <ClinicalTraining />
     

      <AdmissionsCTA />
    </main>
  );
}
