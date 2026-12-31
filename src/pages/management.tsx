import { useEffect, useRef, useState } from "react";
import { UserRound, X, Award, Sparkles } from "lucide-react";

const MEMBERS = [
  {
    name: "Dr. Ln. S. Peter",
    role: "Chairman",
    details: "Founder & Visionary",
    about:
      "Dr. Ln. S. Peter is one of the pioneering visionaries in the field of education in Tamil Nadu, hailing from Thirumaiyam in Pudukkottai District. Driven by a passion for transforming lives through quality education, he founded the Soosaiya Peter Educational Trust and established the first engineering college in 1998. Under his visionary leadership, the Madha Educational Institutions have grown into a renowned educational group offering excellence across Medicine, Dentistry, Physiotherapy, Nursing, Management, Arts & Science, as well as several CBSE and Matriculation Schools across Chennai. As the Chairman of Madha College of Nursing, his unwavering commitment to academic excellence, innovation, and holistic development continues to inspire generations of students and strengthen the institution's reputation as a center of quality education and professional excellence.",
    photo: "/management/image2.png",
  },
  {
    name: "Ms. Mercy Florence Peter",
    role: "Vice Chairperson",
    details: "Strategy & Policy",
    about:
      "Ms. Mercy Florence Peter is an accomplished professional with a strong academic foundation in Electronics and Communication Engineering and a Master of Science (M.S.) in Management Information Systems from the New Jersey Institute of Technology, USA. With expertise that combines technology, innovation, and strategic management, she brings a global perspective to academic administration. As the Chairperson of Madha College of Nursing, she is committed to fostering excellence in education, promoting innovation, and creating an environment that empowers students to become skilled, compassionate, and future-ready healthcare professionals. Her visionary leadership continues to strengthen the institution's commitment to quality education and holistic development.",
    photo: "/management/image3.png",
  },
  {
    name: "Mr. Ajay Ravindra Kumar",
    role: "Managing Director",
    details: "Operations & Growth",
    about:
      "Mr. Ajay Ravindra Kumar was one of the early employees of Tesla, Inc., in California, USA, and had worked with the company in its start-up days. He has an undergraduate degree in Electronics and Communication Engineering and a postgraduate degree (MS) in Information Technology Management from the University of Texas at Dallas, USA. He brings with him corporate experience from Tesla, Inc., where he worked with the Engineering Team in the development of Tesla's revolutionary vehicle programs Roadster, Model S and Model X. He has also completed his Bachelor's Degree in Law (LLB) from The Tamil Nadu Dr. Ambedkar Law University.",
    photo: "/management/image 1.png",
  },
];

function Photo({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="mgmt-photo">
      {failed ? (
        <UserRound size={65} aria-hidden="true" />
      ) : (
        <img src={src} alt={name} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function Management() {
  const [selected, setSelected] = useState<(typeof MEMBERS)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pageRef = useRef<HTMLElement | null>(null);

  /* Scroll animations: replay each time an item comes back into view */
  useEffect(() => {
    const root = pageRef.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
          const el = target as HTMLElement;
          if (intersectionRatio >= 0.12) el.dataset.in = "true";
          else if (!isIntersecting) delete el.dataset.in;
        });
      },
      { threshold: [0, 0.12] }
    );

    const animate = (selector: string, type: (i: number) => string, step: number) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.dataset.anim = type(i);
        el.style.animationDelay = `${i * step}s`;
        observer.observe(el);
      });
    };

    animate(".mgmt-heading > *", () => "up", 0.2);
    animate(".mgmt-card", (i) => ["left", "up", "right"][i % 3], 0.25);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selected]);

  return (
    <main className="mgmt" data-header-theme="light" ref={pageRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Jost:wght@400;500;600&display=swap');

        .mgmt {
          --gold: #DDB65E; --gold-light: #F5DEA0; --navy: #101A35;
          min-height: 100vh;padding: 160px 0 90px; overflow: hidden; color: var(--navy);
          font-family: 'Jost', sans-serif;
          background:
            radial-gradient(circle at 10% 15%, rgba(41,75,155,.08), transparent 30%),
            radial-gradient(circle at 90% 85%, rgba(221,182,94,.09), transparent 28%), #F3F3FA;
        }
        .mgmt *, .mgmt-popup * { box-sizing: border-box; }
        .mgmt-popup { --gold: #DDB65E; --gold-light: #F5DEA0; --navy: #101A35; font-family: 'Jost', sans-serif; }

        /* HEADING */
        .mgmt-heading { width: min(900px, calc(100% - 32px)); margin: 0 auto; text-align: center; }
        .mgmt-label { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 12px; color: #294B9B;
          font-size: 12px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; }
        .mgmt-label::before, .mgmt-label::after { content: ""; width: 28px; height: 1px; background: var(--gold); }
        .mgmt-heading h1 { margin: 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(32px, 4.2vw, 46px);
          font-weight: 700; line-height: 1.2; }
        .mgmt-subtitle { max-width: 570px; margin: 13px auto 0; color: #707B94; font-size: 14px; line-height: 1.8; }
        .mgmt-heading-line { width: 60px; height: 3px; margin: 20px auto 0; border-radius: 10px;
          background: linear-gradient(90deg, #0E53D7, #DDB65E); }

        /* GRID AND CARDS */
        .mgmt-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px;
          width: min(1120px, calc(100% - 40px)); margin: 115px auto 0; }
        .mgmt-card { position: relative; display: flex; flex-direction: column; align-items: center; min-width: 0;
          padding: 0 22px 30px; border: 1px solid rgba(221,182,94,.65); border-radius: 24px; color: #fff;
          text-align: center; cursor: pointer; box-shadow: 0 12px 30px rgba(16,26,53,.12);
          transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease; }
        .mgmt-card:nth-child(1) { background: linear-gradient(145deg, #063b9e, #053baf); }
        .mgmt-card:nth-child(2) { background: linear-gradient(145deg, #063896, #063eaf); }
        .mgmt-card:nth-child(3) { background: linear-gradient(145deg, #0D45A9, #072F7E); }
        .mgmt-card:hover { transform: translateY(-9px); border-color: var(--gold-light);
          box-shadow: 0 22px 40px rgba(16,26,53,.2), 0 0 28px rgba(13,76,192,.3); }
        .mgmt-card:focus-visible { outline: 2px solid var(--gold); outline-offset: 5px; }

        /* PHOTO: fills the frame with no gaps */
        .mgmt-photo { display: grid; place-items: center; flex-shrink: 0; width: min(190px, 100%); aspect-ratio: 1;
          margin-top: -68px; padding: 0; overflow: hidden; border: 2px solid var(--gold); border-radius: 50%;
          color: #163A78; background: linear-gradient(160deg, #EEF3FD, #CFDCF5); box-shadow: 0 8px 20px rgba(0,0,0,.16); transition: transform .35s ease; }
        .mgmt-photo img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 12%; transition: transform .6s ease; }
        .mgmt-card:hover .mgmt-photo { transform: scale(1.035); }
        .mgmt-card:hover .mgmt-photo img { transform: scale(1.06); }

        .mgmt-card h2 { margin: 28px 0 7px; font-family: 'Cormorant Garamond', serif; font-size: 23px; font-weight: 700; line-height: 1.3; }
        .mgmt-role { display: inline-flex; align-items: center; gap: 8px; margin: 0; color: var(--gold-light);
          font-size: 11px; font-weight: 600; letter-spacing: 1.8px; text-transform: uppercase; }
        .mgmt-role::before, .mgmt-role::after { content: ""; width: 13px; height: 1px; background: var(--gold); }
        .mgmt-details { max-width: 290px; margin: 18px 0 0; color: rgba(255,255,255,.85); font-size: 14px; line-height: 1.8; }
        .mgmt-view { display: inline-flex; align-items: center; gap: 7px; margin-top: 21px; padding: 9px 17px;
          border: 1px solid rgba(245,222,160,.65); border-radius: 30px; background: rgba(255,255,255,.08);
          font-size: 12px; font-weight: 600; transition: background .3s ease, color .3s ease; }
        .mgmt-card:hover .mgmt-view { color: var(--navy); background: var(--gold-light); }

        /* POPUP */
        .mgmt-popup { width: min(980px, calc(100% - 30px)); max-height: 88vh; margin: auto; padding: 0; overflow: auto;
          border: 1px solid var(--gold); border-radius: 20px; color: #17345F; background: #F1F6FF;
          box-shadow: 0 25px 80px rgba(0,0,0,.3); }
        .mgmt-popup[open] { animation: mgmtPop .9s cubic-bezier(.22, 1, .36, 1); }
        .mgmt-popup::backdrop { background: rgba(5,13,34,.78); backdrop-filter: blur(6px); }
        .mgmt-popup-layout { position: relative; display: grid; grid-template-columns: 290px 1fr; min-height: 410px; }

        .mgmt-popup-image { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 17px;
          padding: 35px 25px; color: #fff; background: #073894; border-right: 1px solid rgba(221,182,94,.45); }
        .mgmt-popup .mgmt-photo { width: 210px; height: 265px; aspect-ratio: auto; margin: 0; border-radius: 12px; box-shadow: none; }
        .mgmt-popup .mgmt-photo img { object-position: center 10%; }
        .mgmt-popup-image h2 { margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 23px; font-weight: 700; text-align: center; line-height: 1.3; }
        .mgmt-popup-caption { display: flex; align-items: center; gap: 7px; color: var(--gold-light);
          font-size: 11px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }

        .mgmt-popup-content { display: flex; flex-direction: column; justify-content: center; padding: 55px 40px 40px; }
        .mgmt-popup-kicker { margin: 0 0 12px; color: #294B9B; font-size: 12px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; }
        .mgmt-popup-content h3 { margin: 0; color: var(--navy); font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 700; line-height: 1.3; }
        .mgmt-popup-divider { width: 55px; height: 2px; margin: 17px 0 22px; background: var(--gold); }
        .mgmt-about { margin: 0 0 15px; color: #53627C; font-size: 14.5px; line-height: 1.85; }

        /* popup content fades up one piece at a time */
        .mgmt-popup[open] .mgmt-popup-image > * { animation: mgmtRise 1.2s cubic-bezier(.22, 1, .36, 1) backwards; }
        .mgmt-popup[open] .mgmt-popup-content > * { animation: mgmtRise 1.3s cubic-bezier(.22, 1, .36, 1) backwards; }
        .mgmt-popup[open] .mgmt-popup-content > :nth-child(1) { animation-delay: .25s; }
        .mgmt-popup[open] .mgmt-popup-content > :nth-child(2) { animation-delay: .4s; }
        .mgmt-popup[open] .mgmt-popup-content > :nth-child(3) { animation-delay: .55s; }
        .mgmt-popup[open] .mgmt-popup-content > :nth-child(4) { animation-delay: .7s; }
        .mgmt-popup[open] .mgmt-popup-content > :nth-child(5) { animation-delay: .85s; }

        .mgmt-close { position: absolute; top: 14px; right: 14px; z-index: 3; display: grid; place-items: center;
          width: 35px; height: 35px; border: 1px solid rgba(13,76,192,.25); border-radius: 50%; color: #17345F;
          background: rgba(255,255,255,.8); cursor: pointer; transition: transform .3s ease, background .3s ease; }
        .mgmt-close:hover { transform: rotate(90deg); background: var(--gold-light); }

        @keyframes mgmtPop { from { opacity: 0; transform: translateY(24px) scale(.97); } to { opacity: 1; transform: none; } }
        @keyframes mgmtRise { from { opacity: 0; translate: 0 22px; } to { opacity: 1; translate: 0 0; } }

        /* SCROLL ANIMATIONS */
        .mgmt [data-anim] { opacity: 0; }
        .mgmt [data-anim][data-in] {
          opacity: 1;
          animation-duration: 1.8s;
          animation-timing-function: cubic-bezier(.22, 1, .36, 1);
          animation-fill-mode: backwards;
        }
        .mgmt [data-anim="left"][data-in] { animation-name: mgmtLeft; }
        .mgmt [data-anim="right"][data-in] { animation-name: mgmtRight; }
        .mgmt [data-anim="up"][data-in] { animation-name: mgmtUp; }
        @keyframes mgmtLeft { from { opacity: 0; translate: -80px 0; } }
        @keyframes mgmtRight { from { opacity: 0; translate: 80px 0; } }
        @keyframes mgmtUp { from { opacity: 0; translate: 0 40px; } }

        @media (max-width: 950px) {
          .mgmt-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 100px; }
          .mgmt-card:last-child { grid-column: 1 / -1; width: min(100%, 390px); justify-self: center; }
        }
        @media (max-width: 650px) {
          .mgmt { padding: 130px 0 65px; }   /* was 95px 0 65px */
          .mgmt-grid { grid-template-columns: minmax(0, 1fr); max-width: 350px; gap: 100px; margin-top: 105px; }
          .mgmt-card, .mgmt-card:last-child { width: 100%; grid-column: auto; padding: 0 18px 28px; }
          .mgmt-photo { width: 180px; }
          .mgmt-popup { width: calc(100% - 24px); max-height: 90vh; }
          .mgmt-popup-layout { grid-template-columns: 1fr; }
          .mgmt-popup-image { padding: 35px 25px 25px; border-right: 0; border-bottom: 1px solid rgba(221,182,94,.45); }
          .mgmt-popup .mgmt-photo { width: 165px; height: 205px; }
          .mgmt-popup-content { padding: 28px 25px 30px; }
          .mgmt-popup-content h3 { font-size: 24px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .mgmt [data-anim] { opacity: 1 !important; animation: none !important; }
          .mgmt-card, .mgmt-photo, .mgmt-photo img, .mgmt-view, .mgmt-close { transition: none; }
          .mgmt-card:hover, .mgmt-close:hover { transform: none; }
          .mgmt-popup[open], .mgmt-popup[open] * { animation: none !important; }
        }
          
/* Cormorant Garamond for headings and paragraphs */
.mgmt h1, .mgmt h2, .mgmt h3, .mgmt p {
  font-family: 'Cormorant Garamond', serif !important;
  font-variant-numeric: lining-nums;
  letter-spacing: normal;
}

/* Heading sizes */
.mgmt .mgmt-heading h1 { font-size: clamp(38px, 5vw, 56px); }
.mgmt .mgmt-card h2,
.mgmt .mgmt-popup-image h2 { font-size: 27px; }
.mgmt .mgmt-popup-content h3 { font-size: 32px; }

/* Paragraph sizes */
.mgmt .mgmt-subtitle,
.mgmt .mgmt-about { font-size: 19px; font-weight: 600; line-height: 1.6; }
.mgmt .mgmt-details { font-size: 18px; font-weight: 600; }

/* Black paragraphs on light backgrounds */
.mgmt .mgmt-subtitle,
.mgmt .mgmt-about { color: #000000; }
/* Justify the About paragraph */
.mgmt .mgmt-about {
  text-align: justify;
  text-align-last: left;
  text-justify: inter-word;
  hyphens: auto;
}
      `}</style>

      <header className="mgmt-heading">
        <p className="mgmt-label">
          <Sparkles size={14} />
          Our Leadership
        </p>
        <h1>Great Minds Behind Our Work</h1>
        <p className="mgmt-subtitle">
          Dedicated leadership, strong vision and a commitment to excellence in nursing education.
        </p>
        <div className="mgmt-heading-line" />
      </header>

      <div className="mgmt-grid">
        {MEMBERS.map((member) => (
          <article
            className="mgmt-card"
            key={member.role}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            onClick={() => setSelected(member)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelected(member);
              }
            }}
          >
            <Photo src={member.photo} name={member.name} />
            <h2>{member.name}</h2>
            <p className="mgmt-role">{member.role}</p>
            <p className="mgmt-details">{member.details}</p>
            <span className="mgmt-view">
              View Profile
              <Award size={14} />
            </span>
          </article>
        ))}
      </div>

      {selected && (
        <dialog
          ref={dialogRef}
          className="mgmt-popup"
          aria-label={`${selected.name} profile`}
          onClose={() => setSelected(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <div className="mgmt-popup-layout">
            <button
              type="button"
              className="mgmt-close"
              aria-label="Close profile"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={19} />
            </button>

            <div className="mgmt-popup-image">
              <Photo key={selected.role} src={selected.photo} name={selected.name} />
              <h2>{selected.name}</h2>
              <p className="mgmt-role">{selected.role}</p>
              <div className="mgmt-popup-caption">
                <Award size={14} />
                MCON Leadership
              </div>
            </div>

            <div className="mgmt-popup-content">
              <p className="mgmt-popup-kicker">Leadership Profile</p>
              <h3>About {selected.role}</h3>
              <div className="mgmt-popup-divider" />
              <p className="mgmt-about">{selected.details}</p>
              <p className="mgmt-about">{selected.about}</p>
            </div>
          </div>
        </dialog>
      )}
    </main>
  );
}