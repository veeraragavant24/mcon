import { useEffect } from "react";
import {
  BedDouble,
  Bus,
  FlaskConical,
  BookOpen,
  Utensils,
  MonitorPlay,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const facilities = [
  {
    number: "01",
    title: "Hostel Facilities",
    subtitle: "A comfortable home away from home",
    description:
      "Our hostel provides a safe, comfortable and welcoming residential environment where students can relax, focus on their studies and build lasting friendships.",
    features: ["Spacious and comfortable rooms", "Safe residential environment", "Clean and hygienic surroundings"],
    image: "/facilities/hostel.jpg",
    icon: BedDouble,
  },
  {
    number: "02",
    title: "Transport Facilities",
    subtitle: "Safe and convenient campus travel",
    description:
      "College transportation offers convenient connectivity for students and staff, helping make daily travel comfortable and dependable.",
    features: ["Convenient transport services", "Well-maintained vehicles", "Reliable daily travel"],
    image: "/facilities/transport.jpg",
    icon: Bus,
  },
  {
    number: "03",
    title: "Nursing Laboratories",
    subtitle: "Learning through practical experience",
    description:
      "Well-equipped nursing laboratories provide students with opportunities to develop essential clinical skills through practical demonstrations and simulation-based learning.",
    features: ["Advanced nursing equipment", "Clinical practice facilities", "Hands-on skill development"],
    image: "/facilities/laboratory.jpg",
    icon: FlaskConical,
  },
  {
    number: "04",
    title: "Library",
    subtitle: "A space for knowledge and discovery",
    description:
      "Our library provides a peaceful academic environment with learning resources that support nursing education, research and continuous professional development.",
    features: ["Nursing textbooks and journals", "Academic reference materials", "Quiet reading environment"],
    image: "/facilities/library.jpg",
    icon: BookOpen,
  },
  {
    number: "05",
    title: "Mess & Dining",
    subtitle: "A welcoming space to refresh and recharge",
    description:
      "The dining facility offers students a comfortable place to enjoy their meals and spend time together in a clean and welcoming environment.",
    features: ["Comfortable dining space", "Clean surroundings", "Organised dining facilities"],
    image: "/facilities/mess.jpg",
    icon: Utensils,
  },
  {
    number: "06",
    title: "Smart Classrooms",
    subtitle: "Technology-enabled learning",
    description:
      "Modern classroom facilities support interactive teaching and help students engage with academic concepts through digital learning resources.",
    features: ["Digital teaching displays", "Audio-visual learning tools", "Interactive learning environment"],
    image: "/facilities/smart-classroom.jpg",
    icon: MonitorPlay,
  },
];

export default function Facilities() {
  useEffect(() => {
    const elements = document.querySelectorAll(".facility-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="facilities-page overflow-hidden bg-[#F5F7FC] text-[#071A36]">
      {/* HERO - NO BACKGROUND IMAGE */}
      <section
        data-header-theme="dark"
        className="relative isolate overflow-hidden bg-[#063DAC] pt-32 pb-20 sm:pt-36 sm:pb-24"
      >
        {/* Decorative circles */}
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#0D4CC0]/50 blur-3xl" />

        <div className="container-x relative mx-auto px-5 lg:px-10">
          <div className="mx-auto max-w-4xl text-center">
            {/* Label */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D6B568]/50 bg-white/10 px-5 py-2 text-sm font-medium text-[#F2D99A]">
              <Sparkles size={15} />
               Student Life & Infrastructure
            </div>

            {/* Heading */}
            <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
              Our <span className="text-[#F2D99A]">Facilities</span>
            </h1>

            {/* Gold underline */}
            <div className="mx-auto mt-6 h-[3px] w-28 rounded-full bg-[#D6B568]" />

            {/* Description */}
            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              A supportive campus environment designed to nurture learning,
              encourage personal growth and prepare compassionate nursing
              professionals for the future.
            </p>
          </div>
        </div>

        {/* Bottom gold accent */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#D6B568] to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section data-header-theme="light" className="px-5 py-16 sm:py-20">
        <div className="container-x mx-auto max-w-4xl text-center facility-reveal facility-content">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#0D4CC0]">
            Experience Campus Life
          </p>

          <h2 className="text-4xl font-semibold text-[#071A36] sm:text-5xl">
            Everything You Need to <span className="text-[#063DAC]">Grow</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
            From comfortable accommodation to practical learning spaces, our
            facilities create an environment where students can learn, develop
            and achieve their ambitions.
          </p>
        </div>
      </section>

      {/* FACILITY SECTIONS */}
      <section data-header-theme="light" className="container-x mx-auto space-y-16 px-5 pb-20 sm:space-y-24 lg:px-10">
        {facilities.map((facility, index) => {
          const Icon = facility.icon;
          const reverse = index % 2 !== 0;

          return (
            <article
              key={facility.number}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                reverse ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              {/* IMAGE REVEAL */}
              <div className="facility-reveal facility-image relative">
                <div className="relative overflow-hidden rounded-2xl border border-[#D6B568]/30 bg-white p-2 shadow-[0_15px_45px_rgba(7,26,54,0.10)]">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="h-64 w-full rounded-xl object-cover sm:h-80 lg:h-[360px]"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-2 rounded-xl ring-1 ring-inset ring-white/20" />
                </div>

                <div className="absolute -bottom-4 left-5 rounded-xl bg-[#063DAC] px-5 py-3 text-white shadow-lg">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#F2D99A]">
                    FACILITY
                  </span>
                  <p className="text-xl font-semibold">{facility.number}</p>
                </div>
              </div>

              {/* CONTENT FADE UP */}
              <div className="facility-reveal facility-content pt-3">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#063DAC] text-[#F2D99A] shadow-lg shadow-[#063DAC]/20">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D4CC0]">
                      {facility.number} / Campus Facilities
                    </p>
                    <div className="mt-2 h-[2px] w-12 rounded-full bg-[#D6B568]" />
                  </div>
                </div>

                <h3 className="text-4xl font-semibold leading-tight text-[#071A36] sm:text-5xl">
                  {facility.title}
                </h3>

                <p className="mt-3 text-base font-medium text-[#063DAC]">
                  {facility.subtitle}
                </p>

                <p className="mt-5 text-base leading-8 text-slate-600">
                  {facility.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {facility.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-[15px] text-slate-700"
                    >
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-[#D6B568]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      {/* CLOSING SECTION */}
      <section data-header-theme="dark" className="relative overflow-hidden bg-[#071A36] px-5 py-16 text-center sm:py-20">
        <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#063DAC]/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#0D4CC0]/30 blur-3xl" />

        <div className="relative mx-auto max-w-3xl facility-reveal facility-content">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6B568]">
            Madha College of Nursing
          </p>

          <h2 className="mt-5 text-4xl font-semibold text-white sm:text-6xl">
            A Better Environment for a
            <span className="block text-[#F2D99A]">Brighter Tomorrow</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/70">
            Every facility contributes to a campus experience that supports
            academic excellence, practical skills and personal development.
          </p>

          <div className="mx-auto mt-8 h-[3px] w-20 rounded-full bg-[#D6B568]" />
        </div>
      </section>

      {/* FONTS AND ANIMATIONS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@300;400;500;600;700&display=swap');

        .facilities-page,
        .facilities-page p,
        .facilities-page li {
          font-family: 'Jost', system-ui, sans-serif;
        }

        .facilities-page h1,
        .facilities-page h2,
        .facilities-page h3 {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        .facility-reveal {
          opacity: 0;
          transition:
            opacity 900ms ease,
            transform 900ms cubic-bezier(.2,.7,.2,1),
            clip-path 1100ms cubic-bezier(.2,.7,.2,1);
        }

        /* Images reveal from left to right */
        .facility-image {
          transform: translateX(-55px);
          clip-path: inset(0 100% 0 0);
        }

        .facility-image.is-visible {
          opacity: 1;
          transform: translateX(0);
          clip-path: inset(0 0 0 0);
        }

        /* Content fades upward */
        .facility-content {
          transform: translateY(45px);
        }

        .facility-content.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .facility-reveal,
          .facility-image,
          .facility-content {
            opacity: 1;
            transform: none;
            clip-path: none;
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}