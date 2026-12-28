import { useEffect, useRef, useState } from "react";
import type { Page } from "../App";
import { ArrowRight, Award, BookOpen, GraduationCap, Users } from "lucide-react";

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

export default function Principal({ navigate }: Props) {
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
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=Jost:wght@300;400;500;600&display=swap');

        .pr-page { --navy:#111B54; --gold:#B8964E; --light-gold:#E4CB8E; --pale:#F0F3FE; --text:#55608C;
          font-family:'Jost',sans-serif; color:var(--navy); background:var(--pale); overflow:hidden; }
        .pr-page * { box-sizing:border-box; }
        .pr-page h1, .pr-page h2 { font-family:'Cormorant Garamond',serif; font-weight:700; line-height:1.15; margin:0; }
        .pr-wrap { width:min(1100px, calc(100% - 40px)); margin:0 auto; }

        .pr-hero { padding:120px 0 40px; color:#fff;
          background:radial-gradient(circle at 75% 30%, #1831ad 0%, transparent 55%), linear-gradient(110deg, #091981, var(--navy)); }
        .pr-hero-grid { display:grid; grid-template-columns:280px 1fr; gap:66px; align-items:center; }
        .pr-card { overflow:hidden; border:2px solid var(--gold); border-radius:16px; text-align:center;
          box-shadow:0 20px 45px rgba(0,0,0,.3); }
        .pr-card img { display:block; width:100%; height:285px; object-fit:cover; object-position:top; background:#fff; }
        .pr-caption { padding:12px 10px 16px; color:var(--navy);
          background:linear-gradient(120deg, var(--gold), #f3e2b0 55%, var(--gold)); font-size:14px; line-height:1.55; }
        .pr-caption strong { display:block; font-size:15px; }
        .pr-intro { padding:14px 0 14px 38px; border-left:2px solid var(--gold); }
        .pr-label { color:var(--light-gold); font-size:12px; font-weight:600; letter-spacing:3px; text-transform:uppercase; }
        .pr-intro h1 { margin:18px 0; font-size:clamp(36px, 5vw, 56px); }
        .pr-intro h1 span { color:var(--light-gold); text-transform:uppercase; }
        .pr-intro p { margin:4px 0; font-size:16px; }
        .pr-intro blockquote { margin:28px 0 0; padding-left:20px; border-left:2px solid var(--gold);
          max-width:580px; font:italic 500 23px/1.5 'Cormorant Garamond',serif; }

        .pr-section { padding:65px 0; }
        .pr-white { background:#fff; }
        .pr-section h2 { font-size:clamp(30px, 4vw, 40px); }
        .pr-section h2::after { content:""; display:block; width:70px; height:2px; margin:14px 0 26px; background:var(--gold); }
        .pr-message p { margin:0 0 18px; color:var(--text); font-size:16px; line-height:1.85; text-align:justify; }
        .pr-message .pr-sign { margin-top:28px; color:var(--navy); font-weight:600; text-align:left; }

        .pr-stats { display:grid; grid-template-columns:repeat(4, 1fr); gap:18px; }
        .pr-stat { padding:26px 14px; border-radius:16px; border-bottom:3px solid var(--gold); background:var(--pale); text-align:center; }
        .pr-stat svg { color:var(--gold); }
        .pr-stat strong { display:block; font:700 40px 'Cormorant Garamond',serif; }
        .pr-stat span { color:var(--text); font-size:14px; }

        .pr-awards { display:grid; grid-template-columns:repeat(2, 1fr); gap:14px; margin:0; padding:0; list-style:none; }
        .pr-awards li { display:flex; gap:14px; align-items:center; padding:18px; border-radius:12px; background:#fff;
          color:var(--text); line-height:1.6; }
        .pr-awards b { color:var(--gold); font:700 24px 'Cormorant Garamond',serif; }

        .pr-banner { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:22px;
          padding:36px; border-radius:20px; color:#fff; background:var(--navy); }
        .pr-banner h2 { font-size:34px; }
        .pr-banner p { margin:8px 0 0; max-width:580px; opacity:.85; line-height:1.7; }
        .pr-button { display:inline-flex; align-items:center; gap:10px; padding:14px 28px; border:1px solid var(--light-gold);
          border-radius:40px; background:var(--light-gold); color:var(--navy); font:600 14px 'Jost',sans-serif; cursor:pointer; }
        .pr-button:hover { background:#fff; }

        .pr-reveal, .pr-sides li { opacity:0; transition:opacity 1.8s ease, transform 1.8s cubic-bezier(.22,1,.36,1); }
        .pr-left, .pr-sides li:nth-child(odd) { transform:translateX(-90px); }
        .pr-right, .pr-sides li:nth-child(even) { transform:translateX(90px); }
        .pr-reveal.pr-visible, .pr-sides.pr-visible li { opacity:1; transform:translateX(0); }
        .pr-sides li:nth-child(n+3) { transition-delay:.15s; }
        .pr-sides li:nth-child(n+5) { transition-delay:.3s; }
        .pr-sides li:nth-child(n+7) { transition-delay:.45s; }
        .pr-sides li:nth-child(n+9) { transition-delay:.6s; }

        @media (max-width:768px) {
          .pr-hero { padding-top:96px; }
          .pr-left, .pr-sides li:nth-child(odd) { transform:translateX(-40px); }
          .pr-right, .pr-sides li:nth-child(even) { transform:translateX(40px); }
          .pr-reveal.pr-visible, .pr-sides.pr-visible li { transform:translateX(0); }
          .pr-hero-grid { grid-template-columns:1fr; gap:30px; }
          .pr-card { width:min(280px, 100%); margin:0 auto; }
          .pr-intro { padding:24px 0 0; border-left:0; border-top:2px solid var(--gold); }
          .pr-stats { grid-template-columns:repeat(2, 1fr); }
          .pr-awards { grid-template-columns:1fr; }
          .pr-message p { text-align:left; }
          .pr-banner { padding:26px; }
        }
        @media (prefers-reduced-motion: reduce) { .pr-reveal, .pr-sides li { opacity:1 !important; transform:none !important; transition:none !important; } }
      `}</style>

      <section className="pr-hero" data-header-theme="dark">
        <div className="pr-wrap pr-hero-grid">
          <div className="pr-card pr-reveal pr-left">
            <img src="https://madhanursing.in/principal/Tamilarasi-principal11.png" alt="Dr. B. Tamilarasi" />
            <div className="pr-caption">
              <strong>Dr. B. TAMILARASI</strong>
              Principal
              <br />
              Madha College of Nursing
            </div>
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

      <section className="pr-section" data-header-theme="light">
        <div className="pr-wrap pr-message pr-reveal pr-left">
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
      </section>

     

      <section className="pr-section" data-header-theme="light">
        <div className="pr-wrap">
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
      </section>

      <section className="pr-section pr-white" data-header-theme="light">
        <div className="pr-wrap pr-banner pr-reveal pr-right">
          <div>
            <h2>Meet Us in Person</h2>
            <p>
              Schedule a meeting with the Principal’s office for admissions guidance, research collaboration, or
              campus visits.
            </p>
          </div>
          <button type="button" className="pr-button" onClick={() => navigate("contact")}>
            Book an Appointment
            <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}