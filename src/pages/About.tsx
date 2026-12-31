
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
 
} from "react";
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  
  Hospital,
  Lightbulb,
  Microscope,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import JourneyTimeline from "@/components/JourneyTimeline";

type Page = "home" | "about" | "contact";

interface AboutProps {
  navigate?: (page: Page) => void;
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const JOURNEY = [
  {
    year: "1998",
    title: "The Beginning",
    description:
      "Madha College of Nursing was established in Chennai with a vision to produce world-class nursing professionals.",
    icon: GraduationCap,
  },
  {
    year: "2000",
    title: "University Affiliation",
    description:
      "Formally affiliated with The Tamil Nadu Dr. M.G.R. Medical University.",
    icon: BookOpen,
  },
  {
    year: "2002",
    title: "INC Recognition",
    description:
      "Received recognition from the Indian Nursing Council, establishing its commitment to national nursing education standards.",
    icon: ShieldCheck,
  },
  {
    year: "2006",
    title: "Campus Expansion",
    description:
      "New campus building inaugurated with nursing labs, a simulation centre, and hostel facilities.",
    icon: Building2,
  },
  {
    year: "2009",
    title: "Postgraduate Programmes",
    description:
      "Started M.Sc. Nursing specialities to provide advanced education and professional development.",
    icon: GraduationCap,
  },
  {
    year: "2010",
    title: "P.B.B.Sc. Nursing",
    description:
      "Introduced the Post Basic B.Sc. Nursing programme to support continuing nursing education.",
    icon: BookOpen,
  },
  {
    year: "2010",
    title: "Research Centre",
    description:
      "Strengthened academic excellence through research activities and evidence-based nursing practices.",
    icon: Microscope,
  },
  {
    year: "2015",
    title: "Seat Enhancement",
    description:
      "Expanded student intake and learning opportunities to serve more aspiring nursing professionals.",
    icon: Users,
  },
  {
    year: "2018",
    title: "Smart Campus",
    description:
      "Enhanced the learning environment with modern facilities and technology-enabled education.",
    icon: Lightbulb,
  },
  {
    year: "2026",
    title: "Silver Jubilee",
    description:
      "Celebrating a journey of nursing education, service, dedication, and commitment to healthcare.",
    icon: Award,
  },
];

const VISION_MISSION = [
  {
    title: "Our Vision",
    description:
      "To nurture students by developing their dedication, commitment, compassion, and goodwill towards patient care in both hospital and community settings. To establish a centre of excellence in nursing that offers outstanding, evidence-based educational programmes to advance patient care.",
    icon: Lightbulb,
  
  },
  {
    title: "Our Mission",
    description:
      "Madha College of Nursing is dedicated to educating and producing nurses prepared to lead within the profession while advancing nursing research. We place immense importance on preparing highly trained professionals who are caring, innovative, and capable of addressing evolving healthcare needs while adhering to ethical and cultural values.",
    icon: Target,
   
  },
];

const ACHIEVEMENTS = [
  {
    number: "3,200+",
    title: "Alumni",
    description:
      "A growing community of nursing professionals contributing to healthcare.",
    icon: GraduationCap,
  },
  {
    number: "18+",
    title: "Hospital Connections",
    description:
      "Clinical learning and professional exposure through hospital connections.",
    icon: Hospital,
  },
  {
    number: "48+",
    title: "Research Papers",
    description:
      "Contributions to nursing knowledge and evidence-based healthcare.",
    icon: Microscope,
  },
  {
    number: "INC",
    title: "Approved",
    description:
      "Recognition reflecting commitment to nursing education standards.",
    icon: ShieldCheck,
  },
  {
    number: "98%",
    title: "Placement",
    description:
      "Supporting students as they begin their professional nursing careers.",
    icon: Award,
  },
];

function Reveal({
  children,
  delay = 0,
  className = "",
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("about-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`about-reveal ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default function About({ navigate = () => {} }: AboutProps) {
  const [activeAchievement, setActiveAchievement] = useState<number | null>(
    null
  );
  // 👇 add this here
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

 
  return (
    <main className="about-page">
      <style>{`
       @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@400;500;600;700&display=swap');
     .about-page {
  --about-navy: #172554;
  --about-deep: #071A36;
  --about-royal: #063DAC;
  --about-blue: #0D4CC0;
  --about-gold: #D6B568;
  --about-light-gold: #F0DDAA;
  --about-lavender: #F3F6FC;
  --about-muted: #526078;
  --about-white: #FFFFFF;

  font-family: 'Inter', sans-serif;
  color: var(--about-navy);
  overflow: hidden;
  background: #FFFFFF;
}

        .about-page * {
          box-sizing: border-box;
        }

        .about-page h1,
        .about-page h2,
        .about-page h3,
        .about-page .about-display {
          font-family: 'Playfair Display', serif;
        }

        .about-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* TYPOGRAPHY */

        .about-page p {
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.9;
          letter-spacing: 0.12px;
        }

        .about-section-heading p,
        .about-vm-card p,
        .about-timeline-content p,
        .about-campus p {
          font-size: 15px;
          line-height: 1.9;
          letter-spacing: 0.15px;
        }

        .about-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--about-gold);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2.8px;
          text-transform: uppercase;
        }

        .about-eyebrow::before {
          content: "";
          width: 27px;
          height: 2px;
          background: currentColor;
        }

        .about-section-heading {
          max-width: 700px;
          margin: 0 auto 48px;
          text-align: center;
        }

        .about-section-heading h2 {
          margin: 15px 0;
          font-size: clamp(34px, 5vw, 53px);
          line-height: 1.15;
          color: var(--about-navy);
        }

        .about-section-heading p {
          max-width: 620px;
          margin: 0 auto;
          color: var(--about-muted);
        }

        /* GENERAL SCROLL REVEAL */

        .about-reveal {
          opacity: 0;
          transform: translateY(45px);
          transition:
            opacity .85s ease,
            transform .85s cubic-bezier(.22, 1, .36, 1);
        }

        .about-reveal.about-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* HERO */

.about-hero {
  position: relative;
  min-height: 220px;
  display: flex;
  align-items: center;
  isolation: isolate;
  color: white;

  background:
    linear-gradient(
      105deg,
      rgba(6, 61, 172, 0.97) 0%,
      rgba(7, 26, 54, 0.90) 48%,
      rgba(13, 76, 192, 0.65) 100%
    ),
    url('/images/MCON.png') center/cover no-repeat;
}

        .about-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            radial-gradient(circle at 78% 25%, rgba(221, 159, 27, 0.17), transparent 28%),
            radial-gradient(circle at 15% 90%, rgba(59,95,196,.25), transparent 35%);
        }

        .about-hero::after {
          content: "";
          position: absolute;
          width: 430px;
          height: 430px;
          border: 1px solid rgba(223,182,94,.2);
          border-radius: 50%;
          right: -100px;
          top: 60px;
          box-shadow:
            0 0 0 35px rgba(223,182,94,.035),
            0 0 0 75px rgba(223,182,94,.025);
          pointer-events: none;
        }

        .about-hero-content {
  position: relative;
  z-index: 2;
  padding: 140px 0 60px;
  max-width: 760px;
}

        .about-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 16px;
          border: 1px solid rgba(223,182,94,.4);
          border-radius: 50px;
          background: rgba(223,182,94,.09);
          color: #f1d18c;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .about-hero h1 {
          max-width: 760px;
          margin: 28px 0 22px;
          font-size: clamp(38px, 5vw, 58px);
          font-weight: 600;
          line-height: 1.08;
          letter-spacing: -1.8px;
        }

        .about-hero h1 span {
          color: var(--about-gold);
          font-style: italic;
        }

        .about-hero-description {
          max-width: 600px;
          color: rgba(255,255,255,.82);
          font-size: 15px;
          line-height: 1.9;
        }

        .about-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 34px;
        }

        .about-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 23px;
          border: 1px solid transparent;
          border-radius: 6px;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          transition: .3s ease;
        }

        .about-btn-gold {
          color: var(--about-deep);
          background: var(--about-gold);
        }

        .about-btn-gold:hover {
          background: #f1d18c;
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(223,182,94,.2);
        }

        .about-btn-outline {
          color: white;
          border-color: rgba(255,255,255,.45);
          background: rgba(255,255,255,.05);
        }

        .about-btn-outline:hover {
          color: var(--about-gold);
          border-color: var(--about-gold);
          transform: translateY(-4px);
        }

        .about-hero-note {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 55px;
          color: rgba(255,255,255,.7);
          font-size: 12px;
        }

        .about-hero-note strong {
          color: var(--about-gold);
          font-size: 14px;
        }

        /* VISION AND MISSION */

       .about-vision {
  position: relative;
  padding: 105px 0;
  background:
    radial-gradient(
      circle at 0% 20%,
      rgba(13, 76, 192, .07),
      transparent 25%
    ),
    #F3F6FC;
}

        .about-vision-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 26px;
        }

      .about-vm-card {
  position: relative;
  min-height: 340px;
  padding: 38px;
  overflow: hidden;
  border: 1px solid rgba(6, 61, 172, .10);
  border-radius: 16px;
  background: #FFFFFF;
  box-shadow: 0 15px 45px rgba(23, 37, 84, .055);
  transition:
    transform .4s ease,
    box-shadow .4s ease,
    border-color .4s ease;
}
        .about-vm-card:hover {
          transform: translateY(-10px);
          border-color: var(--about-gold);
          box-shadow: 0 25px 55px rgba(16,26,53,.12);
        }

        .about-vm-card::after {
          content: "";
          position: absolute;
          width: 170px;
          height: 170px;
          right: -65px;
          bottom: -70px;
          border: 1px solid rgba(223,182,94,.28);
          border-radius: 50%;
          box-shadow: 0 0 0 20px rgba(223,182,94,.05);
          transition: transform .5s ease;
        }

        .about-vm-card:hover::after {
          transform: scale(1.25);
        }

        .about-vm-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .about-vm-icon {
          display: grid;
          width: 58px;
          height: 58px;
          place-items: center;
          border-radius: 14px;
          color: var(--about-gold);
          background: var(--about-navy);
          transition: transform .4s ease;
        }

        .about-vm-card:hover .about-vm-icon {
          transform: rotate(-8deg) scale(1.08);
        }

      

        .about-vm-card h3 {
          margin: 0 0 15px;
          color: var(--about-navy);
          font-size: 29px;
        }

       .about-vm-card p {
  position: relative;
  z-index: 1;
  margin: 0;
  color: var(--about-muted);
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
}
        .about-vm-line {
          width: 48px;
          height: 3px;
          margin-top: 24px;
          background: var(--about-gold);
          transition: width .4s ease;
        }

        .about-vm-card:hover .about-vm-line {
          width: 90px;
        }

        /* JOURNEY OF EXCELLENCE */

        .about-journey {
  position: relative;
  padding: 105px 0 115px;
  color: white;

  background:
    radial-gradient(
      circle at 12% 12%,
      rgba(13, 76, 192, .30),
      transparent 32%
    ),
    radial-gradient(
      circle at 88% 88%,
      rgba(214, 181, 104, .13),
      transparent 30%
    ),
    linear-gradient(
      135deg,
      #071A36 0%,
      #172554 55%,
      #063DAC 100%
    );
}

        .about-journey .about-section-heading h2 {
          color: white;
        }

        .about-journey .about-section-heading p {
          color: rgba(255,255,255,.75);
        }

        .about-journey .about-eyebrow {
          color: var(--about-gold);
        }

        .about-timeline {
          position: relative;
          max-width: 1050px;
          margin: 65px auto 0;
        }

        .about-timeline::before {
          content: "";
          position: absolute;
          width: 2px;
          top: 0;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%) scaleY(0);
          transform-origin: top;
          background: linear-gradient(
            to bottom,
            #dfb65e,
            #f1d18c,
            #dfb65e
          );
        }

        .about-timeline.journey-visible::before {
          animation: journeyLineGrow 2.5s ease forwards;
        }

        @keyframes journeyLineGrow {
          to {
            transform: translateX(-50%) scaleY(1);
          }
        }

        /* TIMELINE ROW LAYOUT */

        .about-timeline-item {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 60px minmax(0, 1fr);
          align-items: stretch;
          min-height: 0;
          margin-bottom: 28px;
        }

        .about-timeline-item:last-child {
          margin-bottom: 0;
        }

        .about-timeline-left,
        .about-timeline-right {
          display: flex;
          align-items: center;
          width: 100%;
          min-width: 0;
          padding: 15px 25px;
          opacity: 0;
        }

        .about-timeline-left {
          grid-column: 1;
          grid-row: 1;
          justify-content: flex-end;
          --from-x: -100px;
        }

        .about-timeline-right {
          grid-column: 3;
          grid-row: 1;
          justify-content: flex-start;
          --from-x: 100px;
        }

        /* TIMELINE CARDS */

        .about-timeline-content {
          position: relative;
          width: 100%;
          max-width: 410px;
          min-height: 160px;
          padding: 25px 27px;
          border: 1px solid rgba(223,182,94,.22);
          border-radius: 14px;
          background: rgba(255,255,255,.97);
          box-shadow: 0 10px 30px rgba(0,0,0,.13);
          transition:
            border-color .35s ease,
            background .35s ease,
            transform .4s ease,
            box-shadow .4s ease;
        }

        .about-timeline-content:hover {
          border-color: var(--about-gold);
          transform: translateY(-9px) scale(1.015);
          box-shadow: 0 22px 45px rgba(0,0,0,.22);
        }

        /* CONNECTOR LINES */

        .about-timeline-left .about-timeline-content::after,
        .about-timeline-right .about-timeline-content::before {
          content: "";
          position: absolute;
          top: 50%;
          width: 26px;
          height: 2px;
          background: var(--about-gold);
          transform: scaleX(0);
          transition: transform .55s ease;
        }

        .about-timeline-left .about-timeline-content::after {
          right: -26px;
          transform-origin: right;
        }

        .about-timeline-right .about-timeline-content::before {
          left: -26px;
          transform-origin: left;
        }

        .about-timeline.journey-visible
        .about-timeline-left .about-timeline-content::after,
        .about-timeline.journey-visible
        .about-timeline-right .about-timeline-content::before {
          transform: scaleX(1);
        }

        /* TIMELINE TEXT */

        .about-timeline-year {
          display: inline-block;
          margin-bottom: 10px;
          padding: 5px 12px;
          border-radius: 30px;
          color: #98702c;
          background: rgba(223,182,94,.18);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .about-timeline-content h3 {
          margin: 0 0 9px;
          color: var(--about-navy);
          font-size: 22px;
        }

        .about-timeline-content p {
  margin: 0;
  color: var(--about-muted);
  font-size: 14px;
  line-height: 1.85;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
}

/* Alternating timeline card movement */
/* TIMELINE CARDS MOVE TO THEIR OWN CENTRE DOT */

.about-timeline-left {
  --from-x: -100px;
  --meet-x: 32px;
}

.about-timeline-right {
  --from-x: 100px;
  --meet-x: -32px;
}

.about-timeline-left,
.about-timeline-right {
  opacity: 0;
  transform: translateX(var(--from-x));
  will-change: transform, opacity;
}

.about-timeline.journey-visible .about-timeline-left,
.about-timeline.journey-visible .about-timeline-right {
  animation: journeyCardMeet 6s ease-in-out infinite;
  animation-delay: var(--item-delay, 0s);
}

@keyframes journeyCardMeet {
  0% {
    opacity: 0;
    transform: translateX(var(--from-x));
  }

  25% {
    opacity: 1;
    transform: translateX(var(--meet-x));
  }

  75% {
    opacity: 1;
    transform: translateX(var(--meet-x));
  }

  100% {
    opacity: 0;
    transform: translateX(var(--from-x));
  }
}
        /* FADE-UP TEXT INSIDE TIMELINE CARDS */

        .about-timeline-content h3,
        .about-timeline-content p,
        .about-timeline-year {
          opacity: 0;
          transform: translateY(20px);
          transition:
            opacity 1.4s ease,
            transform 1.4s cubic-bezier(.22, 1, .36, 1);
        }

        .about-timeline.journey-visible .about-timeline-content h3,
        .about-timeline.journey-visible .about-timeline-content p,
        .about-timeline.journey-visible .about-timeline-year {
          opacity: 1;
          transform: translateY(0);
          transition-delay: calc(var(--item-delay, 0s) + .6s);
        }

        /* CENTRE DOTS */

        .about-timeline-dot {
          grid-column: 2;
          grid-row: 1;
          z-index: 2;
          display: grid;
          width: 46px;
          height: 46px;
          place-items: center;
          justify-self: center;
          align-self: center;
          border: 5px solid #101a35;
          border-radius: 50%;
          color: var(--about-deep);
          background: var(--about-gold);
          box-shadow: 0 0 0 2px rgba(223,182,94,.5);
          opacity: 0;
          transform: scale(.3);
        }

        .about-timeline-dot {
  grid-column: 2;
  grid-row: 1;
  z-index: 2;

  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  justify-self: center;
  align-self: center;

  border: 5px solid #172554;
  border-radius: 50%;

  color: #071A36;
  background: #D6B568;

  box-shadow:
    0 0 0 2px rgba(214, 181, 104, .55),
    0 0 20px rgba(214, 181, 104, .25);

  opacity: 0;
  transform: scale(.3);
}

.about-timeline.journey-visible .about-timeline-dot {
  animation: journeyDot 1s ease forwards;
  animation-delay: var(--item-delay, 0s);
}

@keyframes journeyDot {
  0% {
    opacity: 0;
    transform: scale(.3);
  }

  70% {
    opacity: 1;
    transform: scale(1.2);
  }

  100% {
    opacity: 1;
    transform: scale(1);
  }
}
        /* ACHIEVEMENTS */

        .about-achievements {
          padding: 105px 0;
          background: #f3f3fa;
        }

        .about-achievement-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
        }

        .about-achievement-card {
          min-height: 260px;
          perspective: 1000px;
          cursor: pointer;
          outline: none;
          transition:
            transform .4s ease,
            filter .4s ease;
        }

        .about-achievement-card:hover {
          transform: translateY(-9px);
          filter: drop-shadow(0 15px 15px rgba(16,26,53,.12));
        }

        .about-achievement-inner {
          position: relative;
          width: 100%;
          height: 260px;
          transform-style: preserve-3d;
          transition: transform .7s cubic-bezier(.2,.7,.2,1);
        }

        .about-achievement-card:hover .about-achievement-inner,
        .about-achievement-card.is-flipped .about-achievement-inner,
        .about-achievement-card:focus-visible .about-achievement-inner {
          transform: rotateY(180deg);
        }

        .about-achievement-front,
        .about-achievement-back {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          border: 1px solid rgba(41,75,155,.1);
          border-radius: 13px;
          backface-visibility: hidden;
          text-align: center;
        }

        .about-achievement-front {
          background: white;
          box-shadow: 0 12px 35px rgba(16,26,53,.06);
        }

        .about-achievement-back {
          color: white;
          background: linear-gradient(145deg, var(--about-navy), var(--about-royal));
          transform: rotateY(180deg);
        }

        .about-achievement-icon {
          display: grid;
          width: 52px;
          height: 52px;
          place-items: center;
          margin-bottom: 17px;
          border-radius: 14px;
          color: var(--about-gold);
          background: var(--about-navy);
        }

        .about-achievement-number {
          margin-bottom: 7px;
          color: var(--about-royal);
          font-family: 'Playfair Display', serif;
          font-size: 30px;
          font-weight: 700;
        }

        .about-achievement-front h3 {
          margin: 0;
          color: var(--about-navy);
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 800;
        }

        .about-achievement-back h3 {
          margin: 0 0 12px;
          color: var(--about-gold);
          font-size: 23px;
        }

        .about-achievement-back p {
          margin: 0;
          color: rgba(255,255,255,.85);
          font-size: 13px;
          line-height: 1.8;
        }

        .about-flip-hint {
          margin-top: 14px;
          color: #a0a8bf;
          font-size: 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        /* CAMPUS FEATURE */

        .about-campus {
          position: relative;
          min-height: 440px;
          display: flex;
          align-items: center;
          color: white;
          background:
            linear-gradient(90deg, rgba(7,15,37,.95), rgba(16,26,53,.72)),
            url('/campus/college-image.png') center/cover no-repeat;
        }

        .about-campus-content {
          max-width: 650px;
          padding: 85px 0;
        }

        .about-campus h2 {
          margin: 18px 0;
          font-size: clamp(35px, 5vw, 55px);
          line-height: 1.15;
        }

        .about-campus p {
          max-width: 570px;
          color: rgba(255,255,255,.82);
        }

        .about-campus .about-btn {
          margin-top: 20px;
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {
          .about-achievement-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 768px) {
          .about-container {
            width: min(100% - 36px, 600px);
          }

          .about-hero {
            min-height: 600px;
            background-position: 60% center;
          }

          .about-hero-content {
            padding: 90px 0 75px;
          }

          .about-hero h1 {
            font-size: clamp(43px, 11vw, 65px);
          }

          .about-hero-description {
            font-size: 14px;
          }

          .about-vision,
          .about-journey,
          .about-achievements {
            padding: 75px 0;
          }

          .about-section-heading {
            margin-bottom: 35px;
          }

          .about-vision-grid {
            grid-template-columns: 1fr;
          }

          .about-vm-card {
            min-height: auto;
            padding: 28px;
          }

          /* MOBILE TIMELINE */

          .about-timeline {
            margin-top: 40px;
            padding-left: 30px;
          }

          .about-timeline::before {
            left: 11px;
            transform: scaleY(0);
          }

          .about-timeline.journey-visible::before {
            animation: journeyMobileLine 2.5s ease forwards;
          }

          @keyframes journeyMobileLine {
            to {
              transform: scaleY(1);
            }
          }

          .about-timeline-item {
            display: grid;
            grid-template-columns: 25px minmax(0, 1fr);
            align-items: stretch;
            gap: 12px;
            min-height: 0;
            margin-bottom: 25px;
          }

        .about-timeline-left,
.about-timeline-right {
  grid-column: 2;
  grid-row: 1;
  justify-content: flex-start;
  width: 100%;
  padding: 0;
}

/* MOBILE TIMELINE ANIMATION */

.about-timeline-item:nth-child(odd) .about-timeline-left,
.about-timeline-item:nth-child(odd) .about-timeline-right {
  --from-x: -45px;
  --meet-x: 0px;
}

.about-timeline-item:nth-child(even) .about-timeline-left,
.about-timeline-item:nth-child(even) .about-timeline-right {
  --from-x: 45px;
  --meet-x: 0px;
}

          .about-timeline-content {
            width: 100%;
            max-width: none;
            min-height: 0;
            padding: 21px;
          }

        .about-timeline-dot {
  grid-column: 1;
  grid-row: 1;
  align-self: start;
  width: 23px;
  height: 23px;
  border-width: 3px;
}
          .about-timeline-left .about-timeline-content::after,
          .about-timeline-right .about-timeline-content::before {
            display: none;
          }

          .about-timeline-content h3 {
            font-size: 19px;
          }

          .about-achievement-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .about-campus {
            min-height: 400px;
          }
        }

        @media (max-width: 480px) {
          .about-container {
            width: calc(100% - 30px);
          }

          .about-hero {
            min-height: 570px;
          }

          .about-hero h1 {
            letter-spacing: -1px;
          }

          .about-hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .about-btn {
            width: 100%;
          }

          .about-hero-note {
            margin-top: 35px;
            flex-wrap: wrap;
          }

          .about-vm-card {
            padding: 24px;
          }

          .about-vm-card h3 {
            font-size: 26px;
          }

          .about-timeline {
            padding-left: 25px;
          }

          .about-timeline-content {
            padding: 18px;
          }

          .about-timeline-content p {
            font-size: 13px;
          }

          .about-achievement-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .about-achievement-inner {
            height: 225px;
          }

          .about-achievement-card {
            min-height: 225px;
          }

          .about-achievement-front,
          .about-achievement-back {
            padding: 13px;
          }

          .about-achievement-number {
            font-size: 25px;
          }

          .about-achievement-front h3 {
            font-size: 11px;
          }

          .about-achievement-back h3 {
            font-size: 19px;
          }

          .about-achievement-back p {
            font-size: 11px;
          }

          .about-campus-content {
            padding: 70px 0;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .about-page *,
          .about-page *::before,
          .about-page *::after {
            scroll-behavior: auto !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }

          .about-reveal {
            opacity: 1;
            transform: none;
          }

          .about-timeline-left,
          .about-timeline-right,
          .about-timeline-dot {
            opacity: 1;
            transform: none;
            animation: none !important;
          }

          .about-timeline-content h3,
          .about-timeline-content p,
          .about-timeline-year {
            opacity: 1;
            transform: none;
          }
        }
          /* Reference fonts */
.about-page,
.about-page p,
.about-page span,
.about-page div,
.about-page button {
  font-family: 'Jost', sans-serif;
}

.about-page h1,
.about-page h2,
.about-page h3,
.about-page h1 span,
.about-page h2 span,
.about-page .about-vm-number,
.about-page .about-achievement-number {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 600;
  letter-spacing: 0;
  font-style: normal;
}

.about-page .about-section-heading p,
.about-page .about-vm-card p {
  font-size: 16px;
  line-height: 1.7;
  letter-spacing: 0;
}

.about-page .about-eyebrow {
  color: #B8964E;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 3px;
}
  /* Cormorant Garamond for headings and paragraphs */
.about-page h1,
.about-page h2,
.about-page h3,
.about-page p,
.about-page p * {
  font-family: 'Cormorant Garamond', serif !important;
  font-variant-numeric: lining-nums;
  letter-spacing: normal !important;
}

/* Heading sizes */
.about-page .about-hero h1 { font-size: clamp(42px, 6vw, 64px); }
.about-page .about-section-heading h2,
.about-page .about-campus h2 { font-size: clamp(36px, 5vw, 56px); }
.about-page .about-vm-card h3 { font-size: 32px; }
.about-page .about-timeline-content h3 { font-size: 24px; }

/* Paragraph size */
.about-page p {
  font-size: 18px !important;
  font-weight: 500;
  line-height: 1.6 !important;
}

/* Smaller text inside the flip cards so it fits */
.about-page .about-achievement-back p { font-size: 14px !important; }

@media (max-width: 480px) {
  .about-page .about-achievement-back p { font-size: 12px !important; }
}

/* Black paragraphs on light backgrounds */
.about-page .about-vision p,
.about-page .about-achievements .about-section-heading p,
.about-page .about-timeline-content p {
  color: #000000 !important;
}
      `}</style>

      {/* HERO */}
      <section className="about-hero" data-header-theme="dark">
        <div className="about-container">
          <div className="about-hero-content">
            <Reveal>
              <div className="about-hero-badge">
                <Sparkles size={15} />
                Madha College of Nursing
              </div>

              <h1>
                Shaping the
                <br />
                Future of <span>Nursing.</span>
              </h1>

              <p className="about-hero-description">
                Discover our journey of education, compassion, innovation,
                and excellence. We are committed to preparing caring and
                skilled nursing professionals for tomorrow's healthcare.
              </p>

              <div className="about-hero-actions">
                
                <button
                  className="about-btn about-btn-gold"
                  onClick={() => scrollToSection("about-vision")}
                >
                  Discover Our Story
                  <ChevronRight size={17} />
                </button>

                <button
                  className="about-btn about-btn-outline"
                  onClick={() => navigate("contact")}
                >
                  Contact Us
                </button>
              </div>

              
            </Reveal>
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section
        className="about-vision"
        id="about-vision"
        data-header-theme="light"
      >
        <div className="about-container">
          <Reveal>
            <div className="about-section-heading">
              <span className="about-eyebrow">Our Purpose</span>
              <h2>
                Guided by Purpose,
                <br />
                Driven by <span style={{ color: "#294b9b" }}>Compassion.</span>
              </h2>
              <p>
                Our vision and mission shape every learning experience,
                inspire our students, and guide our commitment to quality
                nursing education.
              </p>
            </div>
          </Reveal>

          <div className="about-vision-grid">
            {VISION_MISSION.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.15}>
                  <article className="about-vm-card">
                    <div className="about-vm-top">
                      <div className="about-vm-icon">
                        <Icon size={27} />
                      </div>
                     
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="about-vm-line" />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

           {/* JOURNEY TIMELINE */}
      <section
        className="about-journey"
        id="about-journey"
        data-header-theme="dark"
      >
        <div className="about-container">
          <Reveal>
            <div className="about-section-heading">
              <span className="about-eyebrow">Our History</span>
              <h2>
                A Journey of
                <br />
                <span style={{ color: "#dfb65e" }}>Excellence.</span>
              </h2>
              <p>
                Every milestone represents our continued dedication to
                nursing education, student development, and healthcare.
              </p>
            </div>
          </Reveal>

          <JourneyTimeline items={JOURNEY} />
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section
        className="about-achievements"
        id="about-achievements"
        data-header-theme="light"
      >
        <div className="about-container">
          <Reveal>
            <div className="about-section-heading">
              <span className="about-eyebrow">Our Achievements</span>
              <h2>
                Milestones That
                <br />
                <span style={{ color: "#294b9b" }}>Inspire Us.</span>
              </h2>
              <p>
                Our achievements reflect our commitment to academic
                development, research, and professional nursing education.
                Hover over or tap a card to discover more.
              </p>
            </div>
          </Reveal>

          <div className="about-achievement-grid">
            {ACHIEVEMENTS.map((item, index) => {
              const Icon = item.icon;
              const isFlipped = activeAchievement === index;

              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <div
                    className={`about-achievement-card ${
                      isFlipped ? "is-flipped" : ""
                    }`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${item.title}: ${item.description}`}
                    aria-pressed={isFlipped}
                    onClick={() =>
                      setActiveAchievement(isFlipped ? null : index)
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveAchievement(isFlipped ? null : index);
                      }
                    }}
                  >
                    <div className="about-achievement-inner">
                      <div className="about-achievement-front">
                        <div className="about-achievement-icon">
                          <Icon size={24} />
                        </div>

                        <div className="about-achievement-number">
                          {item.number}
                        </div>

                        <h3>{item.title}</h3>

                        <span className="about-flip-hint">
                          Discover more
                        </span>
                      </div>

                      <div className="about-achievement-back">
                        <CheckCircle2
                          size={27}
                          color="#dfb65e"
                          style={{ marginBottom: 15 }}
                        />

                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAMPUS FEATURE */}
      <section className="about-campus" data-header-theme="dark">
        <div className="about-container">
          <Reveal>
            <div className="about-campus-content">
              <span className="about-eyebrow">Experience Our Campus</span>

              <h2>
                Where Knowledge
                <br />
                Meets <span style={{ color: "#dfb65e" }}>Compassion.</span>
              </h2>

              <p>
                Explore an environment designed to support learning,
                practical experience, personal growth, and the development
                of future nursing professionals.
              </p>

              <button
                className="about-btn about-btn-gold"
                onClick={() => navigate("contact")}
              >
                Get in Touch
                <ChevronRight size={17} />
              </button>
            </div>
          </Reveal>

        </div>
      </section>
    </main>
  );
}
