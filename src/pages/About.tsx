import { useEffect, useRef, type ReactNode } from "react";
import {
  Award,
  BookOpen,
  Building2,
  ChevronRight,
  GraduationCap,
  Hospital,
  Lightbulb,
  Microscope,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import JourneyTimeline from "@/components/JourneyTimeline";

type Page = "home" | "about" | "contact";

interface AboutProps {
  navigate?: (page: Page) => void;
}

const JOURNEY = [
  { year: "1998", title: "The Beginning", icon: GraduationCap, description: "Madha College of Nursing was established in Chennai with a vision to produce world-class nursing professionals." },
  { year: "2000", title: "University Affiliation", icon: BookOpen, description: "Formally affiliated with The Tamil Nadu Dr. M.G.R. Medical University." },
  { year: "2002", title: "INC Recognition", icon: ShieldCheck, description: "Received recognition from the Indian Nursing Council, establishing its commitment to national nursing education standards." },
  { year: "2006", title: "Campus Expansion", icon: Building2, description: "New campus building inaugurated with nursing labs, a simulation centre, and hostel facilities." },
  { year: "2009", title: "Postgraduate Programmes", icon: GraduationCap, description: "Started M.Sc. Nursing specialities to provide advanced education and professional development." },
  { year: "2010", title: "P.B.B.Sc. Nursing", icon: BookOpen, description: "Introduced the Post Basic B.Sc. Nursing programme to support continuing nursing education." },
  { year: "2010", title: "Research Centre", icon: Microscope, description: "Strengthened academic excellence through research activities and evidence-based nursing practices." },
  { year: "2015", title: "Seat Enhancement", icon: Users, description: "Expanded student intake and learning opportunities to serve more aspiring nursing professionals." },
  { year: "2018", title: "Smart Campus", icon: Lightbulb, description: "Enhanced the learning environment with modern facilities and technology-enabled education." },
  { year: "2026", title: "Silver Jubilee", icon: Award, description: "Celebrating a journey of nursing education, service, dedication, and commitment to healthcare." },
];

const VISION_MISSION = [
  {
    title: "Our Vision",
    icon: Lightbulb,
    description:
      "To nurture students by developing their dedication, commitment, compassion, and goodwill towards patient care in both hospital and community settings. To establish a centre of excellence in nursing that offers outstanding, evidence-based educational programmes to advance patient care.",
  },
  {
    title: "Our Mission",
    icon: Target,
    description:
      "Madha College of Nursing is dedicated to educating and producing nurses prepared to lead within the profession while advancing nursing research. We place immense importance on preparing highly trained professionals who are caring, innovative, and capable of addressing evolving healthcare needs while adhering to ethical and cultural values.",
  },
];

const ACHIEVEMENTS = [
  { number: "3,200+", title: "Alumni", icon: GraduationCap, description: "A growing community of nursing professionals contributing to healthcare." },
  { number: "18+", title: "Hospital Connections", icon: Hospital, description: "Clinical learning and professional exposure through hospital connections." },
  { number: "48+", title: "Research Papers", icon: Microscope, description: "Contributions to nursing knowledge and evidence-based healthcare." },
  { number: "INC", title: "Approved", icon: ShieldCheck, description: "Recognition reflecting commitment to nursing education standards." },
  { number: "98%", title: "Placement", icon: Award, description: "Supporting students as they begin their professional nursing careers." },
];

// Fades content in once, then leaves it visible
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("about-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="about-reveal" style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@400;500;600;700&display=swap');
.about-page{--navy:#172554;--gold:#D6B568;overflow:hidden;background:#fff;color:var(--navy);font-family:'Jost',sans-serif}
.about-page *{box-sizing:border-box}
.about-page h1,.about-page h2,.about-page h3,.about-page p,.about-page p *,.about-number{font-family:'Cormorant Garamond',serif;font-variant-numeric:lining-nums}
.about-page p{font-size:18px;font-weight:500;line-height:1.6}
.about-container{width:min(1180px,calc(100% - 48px));margin:0 auto}
.about-eyebrow{display:inline-flex;align-items:center;gap:9px;color:#B8964E;font-size:12px;font-weight:600;letter-spacing:3px;text-transform:uppercase}
.about-eyebrow::before{content:"";width:27px;height:2px;background:currentColor}
.about-section-heading{max-width:700px;margin:0 auto 48px;text-align:center}
.about-section-heading h2{margin:15px 0;font-size:clamp(36px,5vw,56px);line-height:1.15}
.about-section-heading p{max-width:620px;margin:0 auto;color:#000}
.about-reveal{height:100%;opacity:0;transform:translateY(45px);transition:opacity .85s ease,transform .85s cubic-bezier(.22,1,.36,1)}
.about-reveal.about-visible{opacity:1;transform:none}

.about-hero{min-height:220px;display:flex;align-items:center;color:#fff;background:linear-gradient(105deg,rgba(6,61,172,.97),rgba(7,26,54,.9) 48%,rgba(13,76,192,.65)),url('/images/MCON.png') center/cover no-repeat}
.about-hero-content{max-width:760px;padding:140px 0 20px}
.about-hero h1{margin:28px 0 22px;font-size:clamp(42px,6vw,64px);font-weight:600;line-height:1.08}
.about-hero h1 span{color:var(--gold)}
.about-hero p{max-width:600px;color:rgba(255,255,255,.85)}

.about-vision{padding:105px 0;background:#F3F6FC}
.about-vision-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px}
.about-vm-card{height:100%;padding:38px;border:1px solid rgba(6,61,172,.1);border-radius:16px;background:#fff;box-shadow:0 15px 45px rgba(23,37,84,.055);transition:transform .4s,border-color .4s}
.about-vm-card:hover{transform:translateY(-8px);border-color:var(--gold)}
.about-icon{display:grid;width:56px;height:56px;place-items:center;margin-bottom:20px;border-radius:14px;color:var(--gold);background:var(--navy)}
.about-vm-card h3{margin:0 0 15px;font-size:32px}
.about-vm-card p{margin:0;color:#000;text-align:justify;text-align-last:left}
.about-vm-line{width:48px;height:3px;margin-top:24px;background:var(--gold)}

.about-journey{padding:105px 0 115px;color:#fff;background:linear-gradient(135deg,#071A36,#172554 55%,#063DAC)}
.about-journey .about-section-heading p{color:rgba(255,255,255,.8)}
.about-timeline{position:relative;max-width:1050px;margin:65px auto 0}
.about-timeline::before{content:"";position:absolute;top:0;bottom:0;left:50%;width:2px;background:var(--gold);transform:translateX(-50%) scaleY(0);transform-origin:top}
.about-timeline.journey-visible::before{animation:journeyLine 2.5s ease forwards}
@keyframes journeyLine{to{transform:translateX(-50%) scaleY(1)}}
.about-timeline-item{display:grid;grid-template-columns:minmax(0,1fr) 60px minmax(0,1fr);margin-bottom:28px}
.about-timeline-left,.about-timeline-right{grid-row:1;display:flex;align-items:center;min-width:0;padding:15px 25px;opacity:0}
.about-timeline-left{grid-column:1;justify-content:flex-end;transform:translateX(-80px)}
.about-timeline-right{grid-column:3;justify-content:flex-start;transform:translateX(80px)}
.journey-visible .about-timeline-left,.journey-visible .about-timeline-right{animation:journeyCard 1.5s ease forwards;animation-delay:var(--item-delay,0s)}
@keyframes journeyCard{to{opacity:1;transform:none}}
.about-timeline-content{width:100%;max-width:410px;padding:25px 27px;border:1px solid rgba(214,181,104,.25);border-radius:14px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.13)}
.about-timeline-year{display:inline-block;margin-bottom:10px;padding:5px 12px;border-radius:30px;color:#98702c;background:rgba(214,181,104,.18);font-size:12px;font-weight:700;letter-spacing:1.5px}
.about-timeline-content h3{margin:0 0 9px;color:var(--navy);font-size:24px}
.about-timeline-content p{margin:0;color:#000;text-align:justify;text-align-last:left}
.about-timeline-dot{grid-column:2;grid-row:1;z-index:2;display:grid;width:46px;height:46px;place-items:center;justify-self:center;align-self:center;border:5px solid var(--navy);border-radius:50%;color:#071A36;background:var(--gold);opacity:0}
.journey-visible .about-timeline-dot{animation:journeyDot 1s ease forwards;animation-delay:var(--item-delay,0s)}
@keyframes journeyDot{to{opacity:1}}

.about-achievements{padding:105px 0;background:#f3f3fa}
.about-achievement-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
.about-stat{height:100%;display:flex;flex-direction:column;align-items:center;padding:24px 18px;border:1px solid rgba(41,75,155,.1);border-radius:13px;background:#fff;box-shadow:0 12px 35px rgba(16,26,53,.06);text-align:center}
.about-number{color:#063DAC;font-size:34px;font-weight:700}
.about-stat h3{margin:0 0 8px;font-size:20px}
.about-page .about-stat p{margin:0;color:#000;font-size:16px}

.about-campus{min-height:440px;display:flex;align-items:center;color:#fff;background:linear-gradient(90deg,rgba(7,15,37,.95),rgba(16,26,53,.72)),url('/campus/college-image.png') center/cover no-repeat}
.about-campus-content{max-width:650px;padding:85px 0}
.about-campus h2{margin:18px 0;font-size:clamp(36px,5vw,56px);line-height:1.15}
.about-campus p{max-width:570px;color:rgba(255,255,255,.85)}
.about-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;margin-top:20px;padding:14px 23px;border:0;border-radius:6px;color:#071A36;background:var(--gold);font:700 13px 'Jost',sans-serif;cursor:pointer;transition:transform .3s}
.about-btn:hover{transform:translateY(-4px)}

@media(max-width:1000px){.about-achievement-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:768px){
.about-container{width:min(100% - 36px,600px)}
.about-hero-content{padding:130px 0 40px}
.about-vision,.about-journey,.about-achievements{padding:75px 0}
.about-vision-grid{grid-template-columns:1fr}
.about-vm-card{padding:26px}
.about-timeline{margin-top:40px}
.about-timeline::before{left:12px}
.about-timeline-item{grid-template-columns:25px minmax(0,1fr);column-gap:12px}
.about-timeline-left,.about-timeline-right{grid-column:2;justify-content:flex-start;padding:0}
.about-timeline-content{max-width:none;padding:20px}
.about-timeline-dot{grid-column:1;align-self:start;width:25px;height:25px;border-width:3px}
.about-timeline-dot svg{width:11px;height:11px}
.about-achievement-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:480px){
.about-container{width:calc(100% - 30px)}
.about-achievement-grid{grid-template-columns:1fr}
}
@media(prefers-reduced-motion:reduce){
.about-reveal,.about-timeline-left,.about-timeline-right,.about-timeline-dot{opacity:1!important;transform:none!important;animation:none!important;transition:none!important}
.about-timeline::before{transform:translateX(-50%)!important;animation:none!important}
}
`;

export default function About({ navigate = () => {} }: AboutProps) {
  return (
    <main className="about-page">
      <style>{styles}</style>

      {/* HERO */}
      <section className="about-hero" data-header-theme="dark">
        <div className="about-container">
          <div className="about-hero-content">
            <Reveal>
              <h1>
                Shaping the
                <br />
                Future of <span>Nursing.</span>
              </h1>
              <p>
                Discover our journey of education, compassion, innovation, and
                excellence. We are committed to preparing caring and skilled
                nursing professionals for tomorrow's healthcare.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="about-vision" id="about-vision" data-header-theme="light">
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
                Our vision and mission shape every learning experience, inspire
                our students, and guide our commitment to quality nursing
                education.
              </p>
            </div>
          </Reveal>

          <div className="about-vision-grid">
            {VISION_MISSION.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 0.15}>
                <article className="about-vm-card">
                  <div className="about-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="about-vm-line" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY TIMELINE */}
      <section className="about-journey" id="about-journey" data-header-theme="dark">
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
                Every milestone represents our continued dedication to nursing
                education, student development, and healthcare.
              </p>
            </div>
          </Reveal>

          <JourneyTimeline items={JOURNEY} />
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="about-achievements" id="about-achievements" data-header-theme="light">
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
                Our achievements reflect our commitment to academic development,
                research, and professional nursing education.
              </p>
            </div>
          </Reveal>

          <div className="about-achievement-grid">
            {ACHIEVEMENTS.map(({ number, title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="about-stat">
                  <div className="about-icon">
                    <Icon size={24} />
                  </div>
                  <div className="about-number">{number}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      
    </main>
  );
}