import { useEffect, useRef, useState } from 'react'
import type { Page } from '../App'

interface Props {
  navigate: (p: Page) => void
}

const COURSES = [
  {
    code: 'B.Sc.',
    title: 'Nursing',
    level: 'Undergraduate',
    duration: '4 Years',
    intake: '100 Seats',
    eligibility: [
      '10+2 with Physics, Chemistry, Biology & English',
      'Minimum 45% aggregate (General category)',
      'Minimum 40% aggregate (Reserved category)',
      'Age: 17–35 years as on December 31',
      'Physical fitness certificate required',
    ],
    curriculum: [
      'Semester I: Communicative English, Applied Anatomy, Applied Physiology, Applied Sociology, Applied Psychology, Nursing Foundations I. Mandatory Module: First Aid as part of Nursing Foundation I Course',
      'Semester II: Applied Biochemistry, Applied Nutrition and Dietetics, Nursing Foundations II, Health/Nursing Informatics & Technology. Mandatory Module: Health Assessment as part of Nursing Foundation II Course',
      'Semester III: Applied Microbiology and Infection Control including Safety, Pharmacology I, Pathology I, Adult Health (Medical Surgical) Nursing I with integrated pathophysiology. Mandatory Module: BCLS as part of Adult Health Nursing I',
      'Semester IV: Pharmacology II, Pathology II & Genetics, Adult Health Nursing II with integrated pathophysiology including Geriatric Nursing, Professionalism, Professional Values & Ethics including Bioethics. Mandatory Modules: Fundamentals of Prescribing under Pharmacology II; Palliative care module under Adult Health Nursing II',
      'Semester V: Child Health Nursing I, Mental Health Nursing I, Community Health Nursing I (including Environmental Science & Epidemiology), Educational Technology/Nursing Education, Introduction to Forensic Nursing and Indian Laws. Mandatory Modules: Essential Newborn Care (ENBC), Facility Based Newborn Care (FBNBC), IMNCI and PLS as part of Child Health Nursing',
      'Semester VI: Child Health Nursing II, Mental Health Nursing II, Nursing Management & Leadership, Midwifery/Obstetrics and Gynecology (OBG) Nursing I. Mandatory Module: SBA Module under OBG Nursing I/II (VI/VII Semester)',
      'Semester VII: Community Health Nursing II, Nursing Research & Statistics, Midwifery/Obstetrics and Gynecology (OBG) Nursing II. Mandatory Module: Safe delivery app under OBG Nursing I/II (VI/VII Semester)',
      'Semester VIII: Internship (Intensive Practicum/Residency Posting)',
    ],
    careers: [
      'Staff Nurse — Government & Private Hospitals',
      'ICU / CCU / Operation Theatre Nurse',
      'Nurse Educator & Clinical Trainer',
      'Public Health Nurse',
      'International Nursing (USA, UK, UAE, Australia, Canada)',
    ],
    placements: [
      'Apollo Hospitals, Chennai',
      'Sri Ramachandra Hospital, Chennai',
      'AIIMS, New Delhi',
      'Government General Hospital, Chennai',
      'International placements in 25+ countries',
    ],
    faqs: [
      ['Is INC approval required for nursing admission?', 'Yes. Madha College of Nursing is INC approved and TNMGRMU affiliated, ensuring your degree is recognised across India and internationally.'],
      ['Is the internship paid?', 'Yes. The 12-month internship in the final year is a paid internship at affiliated hospitals with a monthly stipend.'],
      ['Are hostel facilities available?', 'Yes, we have separate, fully furnished hostels for male and female students with mess, Wi-Fi, and 24/7 security.'],
    ],
  },
  {
    code: 'M.Sc.',
    title: 'Nursing',
    level: 'Postgraduate',
    duration: '2 Years',
    intake: '30 Seats',
    eligibility: [
      'B.Sc. Nursing / P.B.B.Sc. Nursing from recognised university',
      'Registered with State Nursing Council',
      'Must have nursing practice experience (preferred)',
    ],
    curriculum: [
      'Year I: Nursing Education, Advanced Nursing Practice, Nursing Research & Statistics, Clinical Specialty I',
      'Year II: Nursing Management, Clinical Specialty II, Dissertation Submission & Viva',
    ],
    careers: [
      'Nursing Faculty / Lecturer',
      'Clinical Nurse Specialist',
      'Nursing Research Associate',
      'Hospital Nursing Superintendent',
      'International Clinical Trainer',
    ],
    placements: [
      'Nursing Faculty positions at affiliated colleges',
      'Clinical Specialist roles at super-specialty hospitals',
    ],
    faqs: [
      ['What specialisations are available?', 'Medical Surgical, Paediatric, OBG, Community Health, Mental Health, and Critical Care Nursing.'],
      ['Is the thesis mandatory?', 'Yes. All M.Sc. students must complete an independent research thesis reviewed by external experts.'],
    ],
  },
  {
    code: 'P.B.B.Sc.',
    title: 'Nursing',
    level: 'Undergraduate',
    duration: '2 Years',
    intake: '30 Seats',
    eligibility: [
      'GNM (General Nursing & Midwifery) diploma',
      'Registered with State Nursing Council',
      'Working as a nurse (preferred but not mandatory)',
    ],
    curriculum: [
      'Year I: Nursing Foundation, Nutrition & Dietetics, Biochemistry & Biophysics, Psychology, Maternal Nursing, Child Health Nursing, Microbiology, Medical-Surgical Nursing, English',
      'Year II: Sociology, Community Health Nursing, Mental Health Nursing, Introduction to Nursing Education, Management & Research',
    ],
    careers: [
      'Upgrade from GNM to B.Sc. credential',
      'Senior Staff Nurse / Charge Nurse',
      'Eligibility to pursue M.Sc. Nursing',
      'Government sector promotions requiring degree',
    ],
    placements: [
      'All government hospital promotional tracks',
      'Private super-specialty hospitals requiring degree qualification',
    ],
    faqs: [
      ['Can I do this while working?', 'The curriculum is designed to accommodate working nurses with blended learning options available.'],
    ],
  },
]

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Jost:wght@400;500;600;700&display=swap');
.cr-page{font-family:'Jost',sans-serif;color:#334155;background:#F0F3FE;overflow-x:clip}
.cr-page *{box-sizing:border-box}
.cr-page button{font-family:'Jost',sans-serif;cursor:pointer}
.cr-page h1,.cr-page h2,.cr-page h3{font-family:'Cormorant Garamond',serif;font-weight:600;color:#111B54;line-height:1.15;margin:0}
.cr-wrap{width:min(1200px,calc(100% - 32px));margin:0 auto}
.cr-hero{position:relative;overflow:hidden;padding:140px 0 55px;text-align:center;background:linear-gradient(135deg,#022186,#04318b 50%,#0f41cc)}
.cr-hero::before,.cr-hero::after{content:'';position:absolute;width:340px;height:340px;border-radius:50%;filter:blur(90px);pointer-events:none;animation:cr-float 12s ease-in-out infinite alternate}
.cr-hero::before{background:rgba(214,181,104,.22);left:-120px;bottom:-180px}
.cr-hero::after{background:rgba(96,145,255,.28);right:-120px;top:-160px}
.cr-hero .cr-wrap{position:relative;z-index:1}
.cr-label{color:#f3bd50;font-size:14px;font-weight:600;letter-spacing:3px}
.cr-hero h1{margin:16px 0;font-size:clamp(38px,5vw,60px);color:#ecf1fa}
.cr-hero p{max-width:680px;margin:0 auto;color:#C5CEE6;font-size:18px;line-height:1.8}
.cr-rule{width:55px;height:3px;border-radius:10px;background:#D6B568;margin:0 auto 18px}
.cr-tabs{position:sticky;top:72px;z-index:30;background:#fff;border-block:1px solid #E5E9F6}
.cr-tabs .cr-wrap{display:flex;overflow-x:auto;scrollbar-width:none}
.cr-tabs button{flex-shrink:0;padding:17px 26px;border:0;border-bottom:3px solid transparent;background:none;color:#55608C;font-size:15px;font-weight:600;transition:all .3s}
.cr-tabs button.on,.cr-tabs button:hover{color:#111B54;border-bottom-color:#B8964E}
.cr-body{padding:42px 0 38px}
.cr-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px;margin-bottom:32px}
.cr-head h2{font-size:clamp(30px,3.5vw,42px);margin:8px 0}
.cr-head p{margin:0;font-size:16px;color:#55608C;line-height:1.7}
.cr-button{padding:13px 28px;border:1px solid #111B54;border-radius:40px;background:#111B54;color:#fff;font-size:15px;font-weight:600;transition:all .3s}
.cr-button:hover{transform:translateY(-3px);border-color:#D6B568;box-shadow:0 10px 24px rgba(214,181,104,.35)}
.cr-button:active{transform:scale(.98)}
.cr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;align-items:start}
.cr-column{display:flex;flex-direction:column;gap:60px;min-width:0}
.cr-card{padding:28px;background:#fff;border:1px solid #E5E9F6;border-radius:20px;box-shadow:0 6px 24px rgba(17,27,84,.035);transition:transform .3s,box-shadow .3s,border-color .3s}
.cr-card:hover{transform:translateY(-5px);border-color:#D6B568;box-shadow:0 22px 45px rgba(6,61,172,.16),0 0 24px rgba(13,76,192,.14)}
.cr-page h3{font-size:25px;margin-bottom:18px}
.cr-card ul{margin:0;padding-left:22px}
.cr-card li{margin-bottom:11px;font-size:16px;line-height:1.75}
.cr-card li::marker{color:#B8964E}
.cr-faq{margin-top:22px}
.cr-faq details{border-top:1px solid #E5E9F6;padding:16px 0;font-size:16px;line-height:1.8}
.cr-faq summary{cursor:pointer;color:#111B54;font-weight:600}
.cr-faq details p{margin:9px 0 0;color:#55608C}
.cr-faq details[open] p{animation:cr-up .9s cubic-bezier(.22,1,.36,1)}
.cr-cta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px;margin-top:22px;padding:32px;border-radius:20px;background:linear-gradient(120deg,#111B54,#0D45A9)}
.cr-page .cr-cta h3{color:#fff;font-size:30px;margin:0}
.cr-cta p{margin:5px 0 0;color:#E5EDFF;font-size:16px;line-height:1.7}
.cr-cta .cr-button{background:#fff;color:#111B54;border-color:#B8964E}

/* Scroll animations */
.cr-page [data-anim]{opacity:0}
.cr-page [data-anim][data-in]{opacity:1;animation-duration:1.8s;animation-timing-function:cubic-bezier(.22,1,.36,1);animation-fill-mode:backwards}
.cr-page [data-anim="left"][data-in]{animation-name:cr-left}
.cr-page [data-anim="right"][data-in]{animation-name:cr-right}
.cr-page [data-anim="up"][data-in]{animation-name:cr-up}
.cr-page [data-in] li{animation:cr-up 1.3s cubic-bezier(.22,1,.36,1) backwards;animation-delay:.9s}
.cr-page [data-in] li:nth-child(1){animation-delay:.3s}
.cr-page [data-in] li:nth-child(2){animation-delay:.45s}
.cr-page [data-in] li:nth-child(3){animation-delay:.6s}
.cr-page [data-in] li:nth-child(4){animation-delay:.75s}
@keyframes cr-left{from{opacity:0;translate:-80px 0}}
@keyframes cr-right{from{opacity:0;translate:80px 0}}
@keyframes cr-up{from{opacity:0;translate:0 36px}}
@keyframes cr-float{to{translate:30px -22px}}

@media(max-width:768px){
.cr-hero{padding:115px 0 40px}
.cr-hero p{font-size:16px}
.cr-grid{grid-template-columns:1fr;gap:14px}
.cr-column{gap:14px}
.cr-card{padding:22px 18px}
.cr-button{width:100%}
.cr-cta{padding:26px 22px}
}
@media(max-width:480px){
.cr-wrap{width:calc(100% - 28px)}
.cr-hero{padding:105px 0 34px}
.cr-hero h1{font-size:34px}
.cr-hero p{font-size:15px}
.cr-label{font-size:12px;letter-spacing:2px}
.cr-page h3{font-size:23px}
.cr-card li,.cr-faq details{font-size:15px}
}
@media(prefers-reduced-motion:reduce){
.cr-page [data-anim]{opacity:1!important}
.cr-page *,.cr-page *::before,.cr-page *::after{animation:none!important;transition:none!important}
}
.cr-curriculum-list li {
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
}
  /* Cormorant Garamond for headings and text */
.cr-page h1, .cr-page h2, .cr-page h3,
.cr-page p, .cr-page li, .cr-page summary {
  font-family: 'Cormorant Garamond', serif;
  font-variant-numeric: lining-nums;
}

/* Text sizes */
.cr-page p, .cr-page .cr-card li, .cr-page .cr-faq details {
  font-size: 19px;
  font-weight: 600;
  line-height: 1.6;
}

/* Black text on light backgrounds */
.cr-page .cr-head p,
.cr-page .cr-card li,
.cr-page .cr-faq details p {
  color: #000000;
}

/* Keep text light on the blue areas */
.cr-page .cr-hero p { color: #ffffff; font-size: 21px; }
.cr-page .cr-cta p { color: #ffffff; }

@media (max-width: 480px) {
  .cr-page p, .cr-page .cr-card li, .cr-page .cr-faq details,
  .cr-page .cr-hero p { font-size: 17px; }
}   
`

export default function Courses({ navigate }: Props) {
  const [active, setActive] = useState(0)
  const course = COURSES[active]
  const pageRef = useRef<HTMLElement>(null)

  /* Scroll animations: replay each time an item comes back into view */
  useEffect(() => {
    const root = pageRef.current
    if (!root) return

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(entries => {
          entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
            const el = target as HTMLElement
            if (intersectionRatio >= 0.05) el.dataset.in = 'true'
            else if (!isIntersecting) delete el.dataset.in
          })
        }, { threshold: [0, 0.05] })
      : null
    if (!observer) return

    const animate = (selector: string, type: string, step = 0.2) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.dataset.anim = type
        el.style.animationDelay = `${i * step}s`
        observer.observe(el)
      })
    }

    animate('.cr-hero .cr-wrap > *', 'up')
    animate('.cr-tabs button', 'up', 0.15)
    animate('.cr-head > div > *, .cr-head > button', 'up', 0.15)
    animate('.cr-column:first-child .cr-card', 'left', 0.15)
    animate('.cr-column:last-child .cr-card', 'right', 0.15)
    animate('.cr-faq', 'up')
    animate('.cr-cta', 'up')

    return () => observer.disconnect()
  }, [active])

  const cards = [
    { heading: 'Eligibility Criteria', items: course.eligibility, side: 'left' },
    { heading: 'Curriculum Overview', items: course.curriculum, side: 'right' },
    { heading: 'Career Opportunities', items: course.careers, side: 'left' },
    { heading: 'Where Our Graduates Work', items: course.placements, side: 'left' },
  ]

  return (
    <main className="cr-page" ref={pageRef}>
      <style>{styles}</style>

      <section className="cr-hero" data-header-theme="dark">
        <div className="cr-wrap">
          <span className="cr-label">MADHA COLLEGE OF NURSING</span>
          <h1>Academic Programmes</h1>
          <div className="cr-rule" />
          <p>Excellence in nursing education through knowledge, clinical practice and professional development.</p>
        </div>
      </section>

      <div className="cr-tabs">
        <div className="cr-wrap">
          {COURSES.map((item, index) => (
            <button
              type="button"
              key={item.code}
              className={active === index ? 'on' : ''}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {item.code} — {item.level}
            </button>
          ))}
        </div>
      </div>

      <section className="cr-body" data-header-theme="light">
        <div className="cr-wrap" key={course.code}>
          <div className="cr-head">
            <div>
              <span className="cr-label">{course.level.toUpperCase()}</span>
              <h2>{course.code} {course.title}</h2>
              <p>
                Duration: <strong>{course.duration}</strong>
                {' · '}
                Intake: <strong>{course.intake}</strong>
              </p>
            </div>
            
          </div>

          <div className="cr-grid">
            {['left', 'right'].map(side => (
              <div className="cr-column" key={side}>
                {cards.filter(card => card.side === side).map(card => (
                  <article className="cr-card" key={card.heading}>
                    <h3>{card.heading}</h3>
                   <ul className={card.heading === 'Curriculum Overview' ? 'cr-curriculum-list' : ''}>
  {card.items.map(item => <li key={item}>{item}</li>)}
</ul>
                  </article>
                ))}
              </div>
            ))}
          </div>

          <div className="cr-card cr-faq">
            <h3>Frequently Asked Questions</h3>
            {course.faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>

          <div className="cr-cta">
            <div>
              <h3>Ready to Apply?</h3>
              <p>Admissions are now open. Limited seats available.</p>
            </div>
            <button type="button" className="cr-button" onClick={() => navigate('contact')}>
              Submit Your Application →
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}