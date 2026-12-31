import { useEffect, useRef, useState } from "react";
import type { Page } from "../App";
import { Award, BookOpen, GraduationCap, Users } from "lucide-react";

interface Props {
  navigate: (page: Page) => void;
}

const achievements = [
  { number: 28, suffix: "+", label: "Years in Nursing Education", icon: GraduationCap },
  { number: 22, suffix: "", label: "Research Publications", icon: BookOpen },
  { number: 200, suffix: "+", label: "Ph.D Students Guided", icon: Users },
  { number: 12, suffix: "", label: "National Awards", icon: Award },
];

const awards = [
  "Best Educator Award by Education Today Magazine",
  "100+ research publications in national and international forums",
  "Senate Member of The Tamil Nadu Dr. M.G.R. Medical University",
  "Research Guide at The Tamil Nadu Dr. M.G.R. Medical University",
  "Board of Studies Member in Deemed Universities",
  "Executive Editor on the Editorial Board of the Tamil Nadu Nurses and Midwives Council",
  "Over 100 scholarly contributions through CNE in various colleges across Tamil Nadu",
  "Contributed to CNE modules for the Tamil Nadu Nurses and Midwives Council",
  "Member of Research Advisory Committees in various universities",
  "Subject Matter Expert in the ECHO Programme",
];

// The parent still passes `navigate`, so the Props type is kept.
export default function Principal(_props: Props) {
  const [progress, setProgress] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);

  // Reveal sections and run the counters once
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    let frame = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("pr-visible");
          observer.unobserve(entry.target);

          if (entry.target.classList.contains("pr-stats") && !started) {
            started = true;
            const start = performance.now();
            const animate = (time: number) => {
              const t = Math.min(Math.max((time - start) / 1800, 0), 1);
              setProgress(1 - Math.pow(1 - t, 3));
              if (t < 1) frame = requestAnimationFrame(animate);
            };
            frame = requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.1 }
    );

    root.querySelectorAll(".pr-reveal").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pr-page" ref={pageRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&display=swap');

        .pr-page { --navy:#111B54; --gold:#B8964E; --light-gold:#E4CB8E; --pale:#F0F3FE;
          font-family:'Cormorant Garamond',serif; font-variant-numeric:lining-nums;
          color:var(--navy); background:var(--pale); overflow:hidden; }
        .pr-page * { box-sizing:border-box; }
        .pr-page h1, .pr-page h2 { font-family:'Cormorant Garamond',serif; font-weight:700; line-height:1.15; margin:0; }
        .pr-page p { font-family:'Cormorant Garamond',serif; font-weight:600; color:#000; }
        .pr-wrap { width:min(1140px, calc(100% - 40px)); margin:0 auto; }

        /* HERO */
        .pr-hero { padding:130px 0 55px; color:#fff;
          background:radial-gradient(circle at 75% 30%, #1831ad 0%, transparent 55%), linear-gradient(110deg, #091981, var(--navy)); }
        .pr-hero-grid { display:grid; grid-template-columns:280px 1fr; gap:66px; align-items:center; }
        .pr-photo img { display:block; width:100%; height:340px; object-fit:cover; object-position:top;
          background:#fff; border-radius:16px; box-shadow:0 20px 45px rgba(0,0,0,.3); }
        .pr-intro { padding:14px 0 14px 38px; border-left:2px solid var(--gold); }
        .pr-label { color:var(--light-gold); font-size:15px; font-weight:700; letter-spacing:3px; text-transform:uppercase; }
        .pr-intro h1 { margin:18px 0; font-size:clamp(30px, 4vw, 48px); }
        .pr-intro h1 span { color:var(--light-gold); text-transform:uppercase; }
        .pr-intro p { margin:4px 0; font-size:18px; color:#fff; }
        .pr-intro blockquote { margin:28px 0 0; padding-left:20px; border-left:2px solid var(--gold);
          max-width:580px; font-style:italic; font-weight:500; font-size:20px; line-height:1.45; }

        /* SECTIONS */
        .pr-section { padding:65px 0; }
        .pr-white { background:#fff; }
        .pr-section h2 { font-size:clamp(32px, 3.6vw, 40px); }
        .pr-section h2::after { content:""; display:block; width:70px; height:2px; margin:14px 0 26px; background:var(--gold); }

        /* ACHIEVEMENTS */
        .pr-stats { display:grid; grid-template-columns:repeat(4, 1fr); gap:18px; }
        .pr-stat { padding:26px 14px; border-radius:16px; border-bottom:3px solid var(--gold); background:var(--pale); text-align:center; }
        .pr-stat svg { color:var(--gold); }
        .pr-stat strong { display:block; font-size:44px; font-weight:700; }
        .pr-stat span { color:#000; font-size:19px; font-weight:600; }

        /* MESSAGE (LEFT) AND AWARDS (RIGHT) */
        .pr-columns { display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1fr); gap:56px; align-items:start; }
        .pr-message p { margin:0 0 18px; font-size:20px; line-height:1.7; text-align:justify; }
        .pr-message .pr-sign { margin-top:28px; text-align:left; font-weight:700; }
        .pr-awards { display:grid; gap:12px; margin:0; padding:0; list-style:none; }
        .pr-awards li { display:flex; gap:14px; align-items:center; padding:15px 18px; border-radius:12px; background:#fff;
          color:#000; font-size:19px; font-weight:600; line-height:1.4; }
        .pr-awards b { color:var(--gold); font-size:24px; }

        /* ANIMATIONS */
        .pr-reveal, .pr-sides li { opacity:0; transition:opacity 1.4s ease, transform 1.4s cubic-bezier(.22,1,.36,1); }
        .pr-left { transform:translateX(-60px); }
        .pr-right, .pr-sides li { transform:translateX(60px); }
        .pr-sides { opacity:1; }
        .pr-reveal.pr-visible, .pr-sides.pr-visible li { opacity:1; transform:translateX(0); }

        @media (max-width:900px) {
          .pr-columns { grid-template-columns:1fr; gap:48px; }
        }
        @media (max-width:768px) {
          .pr-hero { padding-top:105px; }
          .pr-hero-grid { grid-template-columns:1fr; gap:30px; }
          .pr-photo { width:min(280px, 100%); margin:0 auto; }
          .pr-intro { padding:24px 0 0; border-left:0; border-top:2px solid var(--gold); }
          .pr-stats { grid-template-columns:repeat(2, 1fr); }
          .pr-message p { text-align:left; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pr-reveal, .pr-sides li { opacity:1 !important; transform:none !important; transition:none !important; }
        }
      `}</style>

      {/* HERO */}
      <section className="pr-hero" data-header-theme="dark">
        <div className="pr-wrap pr-hero-grid">
          <div className="pr-photo pr-reveal pr-left">
            <img src="https://madhanursing.in/principal/Tamilarasi-principal11.png" alt="Dr. B. Tamilarasi, Principal" />
          </div>

          <div className="pr-intro pr-reveal pr-right">
            <span className="pr-label">Our Principal</span>
            <h1>Dr. B. <span>Tamilarasi</span></h1>
            <p>M.Sc. Nursing, M.Phil, Ph.D</p>
            <p>Academic Leadership · Research · Compassionate Care</p>
            <blockquote>“Nursing is not a profession you choose — it is a calling you answer.”</blockquote>
          </div>
        </div>
      </section>


      {/* MESSAGE + AWARDS */}
      <section className="pr-section" data-header-theme="light">
        <div className="pr-wrap pr-columns">
          <div className="pr-message pr-reveal pr-left">
            <h2>A Message from the Principal</h2>
            <p>Dear aspiring nurses,</p>
            <p>
              Nursing is not a profession you choose — it is a calling you answer. When you walk through the doors of
              Madha College of Nursing, you are joining a tradition of care, compassion, and clinical excellence that
              has touched over 3,200 lives and, through them, countless patients across the world.
            </p>
            <p>
              At Madha, we don’t just teach nursing — we shape nurses. Our curriculum bridges rigorous academic theory
              with immersive clinical training at 18 affiliated hospitals. Our faculty are researchers, clinicians, and
              mentors who invest deeply in your growth, not just your grades.
            </p>
            <p>
              I invite you to explore our campus, meet our faculty, and discover for yourself why Madha College has
              earned its reputation as one of South India’s premier nursing institutions. Your journey toward becoming
              an exceptional nurse begins here.
            </p>
            <p>Come, let us serve together.</p>
            <p className="pr-sign">
              Dr. B. Tamilarasi
              <br />
              Principal, Madha College of Nursing
            </p>
          </div>

          <div>
            <h2>Awards &amp; Recognition</h2>
            <ul className="pr-awards pr-reveal pr-sides">
              {awards.map((award, index) => (
                <li key={award}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  {award}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      
      {/* ACHIEVEMENTS */}
      <section className="pr-section pr-white" data-header-theme="light">
        <div className="pr-wrap">
          <h2>Achievements &amp; Contributions</h2>
          <div className="pr-stats pr-reveal pr-right">
            {achievements.map(({ icon: Icon, number, suffix, label }) => (
              <div className="pr-stat" key={label}>
                <Icon size={26} />
                <strong>{Math.round(number * progress)}{suffix}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}