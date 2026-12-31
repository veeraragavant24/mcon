
import { useEffect, useRef, useState } from 'react'

interface Props {
  navigate: (p: 'contact') => void
}

const DEPTS = [
  {
    id: 'msn',
    name: 'Medical Surgical Nursing',
    fullName: 'Department of Medical Surgical Nursing',
    abbr: 'MSN',
    img: '/departments/Medical-Surgical-Nursing/medical.png',
    head: 'Dr. Kanimozhi',
    headDesig: 'M.Sc. Nursing, Ph.D — Vice-Principal & Head of Department',
    overview:
      'The Department of Medical Surgical Nursing is the cornerstone of our nursing curriculum, training students to manage complex medical and surgical patient care across specialties including cardiology, neurology, nephrology, and oncology.',
    facilities: [
      '40-bed simulation ward with mannequins',
      'Cardiac monitoring',
      'Wound care simulation centre',
      'IV therapy practice',
      'Drug calculation room',
    ],
    research: [
      'Simulation Training in IM Injection',
      'Fast Track System in Emergency Department',
      'Emergency Codes',
      'Safe Patient Handoffs',
      'Infection Control Protocols',
    ],
    labs: [
      'Nursing Skills Lab',
      'Clinical Simulation Centre',
      'Anatomy & Physiology',
    ],
  },
  {
    id: 'pdn',
    name: 'Paediatric Nursing',
    fullName: 'Department of Paediatric Nursing',
    abbr: 'PDN',
    img: '/departments/Child Health Nursing/pediatric.png',
    head: 'Ms Reheetha jeslin A',
    headDesig:
      'M.Sc. Nursing (Paediatric) — Associate Professor & Head of Department',
    overview:
      'Dedicated to the care of neonates, infants, children, and adolescents, this department equips nurses with specialised skills in growth monitoring, immunisation, paediatric pharmacology, and NICU care.',
    facilities: [
      'Neonatal care simulation unit',
      'Paediatric emergency simulation',
      'Growth & development assessment',
      'Immunisation training station',
    ],
    research: [
      'Neonatal Hypothermia',
      'Pediatric Pain Scale',
      'Human Milk Donation',
      'Autism Awareness Programme',
      'Newborn Care',
    ],
    labs: [
      'Paediatric Nursing Skills Lab',
      'NICU Simulation Suite',
    ],
  },
  {
    id: 'chn',
    name: 'Community Health Nursing',
    fullName: 'Department of Community Health Nursing',
    abbr: 'CHN',
    img: '/departments/Community Health Nursing/community.png',
    head: 'Ms. Kanchana.S',
    headDesig: 'M.Sc. Nursing — Professor & Head of Department',
    overview:
      'Community Health Nursing prepares students to serve as change agents in public health, primary care, and rural outreach settings. Special emphasis on epidemiology, school health, and environmental health.',
    facilities: [
      'Community health simulation centre',
      'Epidemiology mapping',
      'Mobile health camp vehicle',
      'School health demonstration room',
    ],
    research: [
      'Rainbow Growth Chart Awareness Programme',
      'Kayakalp Initiative Programme',
      'TeCHO+ Initiative Awareness Programme',
      'Biomedical Waste Management',
    ],
    labs: [
      'Community Health Nursing Lab',
      'Epidemiology & Statistics Room',
    ],
  },
  {
    id: 'obg',
    name: 'Obstetrics & Gynaecology Nursing',
    fullName: 'Department of Obstetrics & Gynaecological Nursing',
    abbr: 'OBG',
    img: '/departments/Obstetrics abd gynecological nsg/obstric.png',
    head: 'Ms. Jessy Rani. P',
    headDesig: 'M.Sc. Nursing (OBG) — Professor & Head of Department',
    overview:
      "This department provides comprehensive training in antenatal, intrapartum, and postnatal nursing care, along with gynaecological nursing and reproductive health. Students gain hands-on experience in Madha Medical College Hospital's maternity wing.",
    facilities: [
      'Obstetrics simulation suite (delivery room)',
      'Antenatal care assessment',
      'Newborn resuscitation station',
      'Gynaecology examination',
    ],
    research: [
      'Iron Supplementation for Multipara Mothers',
      'Labour Care Guide Initiatives',
      'Calcium Supplementation Tool Kit Awareness',
      'Skill Training Programme for Primi Gravida',
    ],
    labs: [
      'OBG Skills Lab',
      'Labour Room Simulation Suite',
    ],
  },
  {
    id: 'psy',
    name: 'Psychiatric Nursing',
    fullName: 'Department of Psychiatric Nursing',
    abbr: 'PSY',
    img: '/departments/Mental Health Nrsing/psychiatric.png',
    head: 'Dr. Saranya.P',
    headDesig:
      'M.Sc. Nursing (Psychiatric), Ph.D. — Associate Professor & Head of Department',
    overview:
      'Mental health is a growing priority in Indian healthcare. This department trains nurses in therapeutic communication, de-escalation, psychopharmacology, and evidence-based mental health interventions.',
    facilities: [
      'Therapeutic communication',
      'Mental status examination room',
      'Group therapy simulation space',
      'Relaxation & mindfulness studio',
    ],
    research: [
      'Lifeskill Training',
      'Bullying Prevention Awareness Programme',
      'Problem-Solving Ability Among Students',
      'Positive Self-Talk Programme',
      'Dual-Task Training on Quality of Life',
    ],
    labs: [
      'Psychiatric Skills Lab',
      'Behavioural Simulation Suite',
    ],
  },
  {
    id: 'rnd',
    name: 'Nursing Research',
    fullName: 'Department of Nursing Research',
    abbr: 'R&D',
    img: '/departments/Obstetrics abd gynecological nsg/research.png',
    head: 'Ms. Catherine Baby Suhasini.H',
    headDesig:
      'M.Sc. Nursing — Associate Professor & Head of Department',
    overview:
      'The Department of Nursing Research drives evidence-based practice, supports faculty research projects, and applies for national and international grants. It serves as the intellectual engine of the institution.',
    facilities: [
      'Dedicated faculty research room',
      'Statistical computing (SPSS, R, STATA)',
      'Digital library with e-journals',
      'Writing & publication support cell',
    ],
    research: [
      'Systematic reviews in nursing practice',
      'Nursing theory development projects',
      'Interdisciplinary health research with MMCH',
    ],
    labs: [
      'Research Methodology Lab',
      'Biostatistics Computing Centre',
    ],
  },
]

type Department = (typeof DEPTS)[number]

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap');

.departments-page {
  width: 100%;
  overflow-x: clip;
  background: #F3F6FC;
  color: #071A36;
  font-family: 'DM Sans', sans-serif;
}

.departments-page,
.departments-page * {
  box-sizing: border-box;
}

.departments-page h1,
.departments-page h2,
.departments-page h3,
.departments-page h4 {
  font-family: 'Playfair Display', Georgia, serif;
}

.departments-page h1 {
  font-size: clamp(32px, 4vw, 48px);   /* was clamp(36px, 5vw, 62px) */
}

.departments-page h3 {
  font-size: 25px;
}

.departments-page h4 {
  font-size: 23px;
}

.departments-banner {
  padding: 140px 30px 10px;   /* was 105px 30px 65px */
}

.departments-section {
  padding: 55px 40px 90px;
}

.departments-container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
}

/* DEPARTMENT SELECTOR */

.departments-selector {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-bottom: 55px;
  padding: 8px 5px;
}

.department-selector-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  padding: 0;
  border-radius: 18px;
  text-align: left;
  cursor: pointer;
  transition: transform .35s ease, box-shadow .35s ease;
}

.department-selector-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 38px rgba(6, 61, 172, .16);
}

.department-selector-card:focus-visible {
  outline: 3px solid #D6B568;
  outline-offset: 4px;
}

.department-selector-card.is-active {
  border-color: #D6B568 !important;
  box-shadow: 0 0 0 2px #D6B568,
    0 15px 35px rgba(6, 61, 172, .13);
}

.department-selector-image {
  position: relative;
  width: 100%;
  height: 205px;
  overflow: hidden;
  background: #E5EAF4;
}

.department-selector-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .65s ease;
}

.department-selector-card:hover .department-selector-image img {
  transform: scale(1.07);
}

.department-selector-info {
  padding: 21px 23px 23px;
  min-height: 125px;
  background: white;
}

.department-code {
  display: inline-block;
  color: #063DAC;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .16em;
  margin-bottom: 9px;
}

.department-selector-info h3 {
  color: #071A36;
  font-weight: 700;
  font-size: 21px;
  line-height: 1.4;
  margin: 0;
  transition: color .3s ease;
}

.department-selector-card:hover h3,
.department-selector-card.is-active h3 {
  color: #063DAC;
}

.department-selector-line {
  width: 38px;
  height: 3px;
  margin-top: 15px;
  background: #D6B568;
  border-radius: 5px;
  transition: width .35s ease;
}

.department-selector-card:hover .department-selector-line,
.department-selector-card.is-active .department-selector-line {
  width: 72px;
}

/* SELECTED DEPARTMENT DETAILS */

.department-detail-card {
  scroll-margin-top: 110px;
  border: 1px solid rgba(6, 61, 172, .10);
  box-shadow: 0 14px 45px rgba(6, 61, 172, .07);
}

.department-detail-body {
  padding: 48px;
}

.department-detail-grid {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);
  gap: 45px;
  align-items: start;
}

.department-main,
.department-sidebar {
  min-width: 0;
  width: 100%;
}

.department-hod {
  display: flex;
  align-items: center;
  gap: 18px;
}

.department-detail-body h3,
.department-sidebar h4 {
  color: #063DAC;
}

.department-sidebar {
  color: #475569;
}

.department-sidebar > div {
  border: 1px solid #E3EAF6;
}

.department-sidebar button {
  background: linear-gradient(135deg, #063DAC, #0D4CC0);
  color: white;
  border: 1px solid #D6B568;
  transition: all .3s ease;
}

.department-sidebar button:hover {
  background: #172554;
  box-shadow: 0 10px 25px rgba(6, 61, 172, .2);
  transform: translateY(-2px);
}

/* TEXT */

.department-overview {
  color: #475569;
  font-size: clamp(16px, 1.3vw, 18px);
  line-height: 1.95;
  font-weight: 400;
  text-align: justify;
  text-align-last: left;
  margin-bottom: 38px;
}

.department-research-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 13px;
  color: #475569;
  font-size: 16px;
  line-height: 1.8;
}

.department-facility-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin-bottom: 12px;
  color: #475569;
  font-size: 15px;
  line-height: 1.7;
}

/* ANIMATIONS */

.departments-page [data-anim] {
  opacity: 0;
}

.departments-page [data-anim][data-in] {
  opacity: 1;
  animation-duration: 1.2s;
  animation-timing-function: cubic-bezier(.22, 1, .36, 1);
  animation-fill-mode: both;
}

.departments-page [data-anim="left"][data-in] {
  animation-name: dept-left;
}

.departments-page [data-anim="right"][data-in] {
  animation-name: dept-right;
}

.departments-page [data-anim="up"][data-in] {
  animation-name: dept-up;
}

@keyframes dept-left {
  from { opacity: 0; translate: -45px 0; }
  to { opacity: 1; translate: 0 0; }
}

@keyframes dept-right {
  from { opacity: 0; translate: 45px 0; }
  to { opacity: 1; translate: 0 0; }
}

@keyframes dept-up {
  from { opacity: 0; translate: 0 25px; }
  to { opacity: 1; translate: 0 0; }
}

/* TABLET */

@media (max-width: 1024px) {
  .departments-selector {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .department-detail-body {
    padding: 38px;
  }

  .department-detail-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

/* MOBILE */

@media (max-width: 768px) {
  .departments-banner {
    padding: 145px 20px 55px;
  }

  .departments-section {
    padding: 38px 16px 60px;
  }

  .departments-selector {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
    margin-bottom: 38px;
  }

  .department-selector-image {
    height: 150px;
  }

  .department-selector-info {
    padding: 15px;
    min-height: 110px;
  }

  .department-selector-info h3 {
    font-size: 18px;
  }

  .department-detail-body {
    padding: 25px 19px;
  }

  .department-detail-grid {
    gap: 28px;
  }

  .department-overview {
    text-align: left;
    line-height: 1.85;
  }

  .department-hod {
    padding: 18px !important;
  }

  .department-sidebar {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .department-sidebar > div {
    width: 100%;
    margin-bottom: 0 !important;
  }
}

@media (max-width: 480px) {
  .departments-selector {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .department-selector-image {
    height: 195px;
  }

  .department-selector-info {
    min-height: auto;
    padding: 18px;
  }

  .department-detail-body {
    padding: 22px 16px;
  }

  .department-hod {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 14px;
  }
}

/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {
  .department-selector-card {
    transition: none !important;
  }

  .department-selector-card:hover {
    transform: none !important;
  }

  .departments-page [data-anim] {
    opacity: 1 !important;
    animation: none !important;
  }
}
  /* Cormorant Garamond for headings and text */
.departments-page h1, .departments-page h2,
.departments-page h3, .departments-page h4,
.departments-page p,
.departments-page .department-research-item,
.departments-page .department-facility-item,
.departments-page .department-hod div,
.departments-page .department-sidebar > div > div {
  font-family: 'Cormorant Garamond', serif !important;
  font-variant-numeric: lining-nums;
}

/* Text sizes */
.departments-page .department-overview,
.departments-page .department-research-item,
.departments-page .department-facility-item,
.departments-page .department-sidebar > div > div {
  font-size: 19px !important;
  font-weight: 600;
  line-height: 1.6;
}

/* Black text on light backgrounds */
.departments-page .department-overview,
.departments-page .department-research-item,
.departments-page .department-facility-item,
.departments-page .department-sidebar > div > div {
  color: #000000 !important;
}

/* Banner text stays white on blue */
.departments-page .departments-banner p {
  color: #ffffff !important;
  font-size: 21px !important;
  font-weight: 600 !important;
}
`

const panelStyle = {
  background: '#F3F6FC',
  borderRadius: 20,
  padding: '28px',
}

const sideHeading = {
  fontWeight: 700,
  color: '#063DAC',
  marginBottom: 16,
  letterSpacing: '.02em',
}

const mainHeading = {
  fontWeight: 700,
  color: '#063DAC',
  marginBottom: 16,
}

export default function Departments({ navigate }: Props) {
  const [active, setActive] = useState<Department>(DEPTS[0])
  const pageRef = useRef<HTMLDivElement>(null)
  const detailRef = useRef<HTMLDivElement>(null)

  // Preload department images
  useEffect(() => {
    DEPTS.forEach((dept) => {
      const img = new Image()
      img.src = dept.img
    })
  }, [])

  // Smoothly scroll to selected department content
  const handleDepartmentSelect = (dept: Department) => {
    setActive(dept)

    window.setTimeout(() => {
      detailRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 200)
  }

  // Scroll reveal animations
  useEffect(() => {
    const root = pageRef.current

    if (!root || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement

          if (entry.isIntersecting) {
            element.dataset.in = 'true'
          } else {
            delete element.dataset.in
          }
        })
      },
      {
        threshold: 0.08,
      }
    )

    const animate = (
      selector: string,
      type: (index: number) => string,
      delay = 0.12
    ) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        element.dataset.anim = type(index)
        element.style.animationDelay = `${index * delay}s`
        observer.observe(element)
      })
    }

    animate(
      '.departments-banner .section-tag, .departments-banner h1, .departments-banner p',
      () => 'up',
      0.15
    )

    animate(
      '.department-selector-card',
      (index) => (index % 2 === 0 ? 'left' : 'right'),
      0.12
    )

    animate('.department-hod', () => 'left', 0)
    animate(
      '.department-main > :not(.department-hod)',
      () => 'up',
      0.08
    )
    animate('.department-sidebar > *', () => 'right', 0.12)

    return () => observer.disconnect()
  }, [active])

  return (
    <>
      <style>{styles}</style>

      <div className="departments-page" ref={pageRef}>

        {/* MAIN DEPARTMENT BANNER */}

        <section
          className="departments-banner"
          data-header-theme="dark"
          style={{
            background:
              'linear-gradient(135deg, #071A36 0%, #063DAC 55%, #0D4CC0 100%)',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'radial-gradient(circle at 60% 40%, rgba(214,181,104,.18) 0%, transparent 55%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <span
              className="section-tag"
              style={{
                marginBottom: 20,
                display: 'inline-flex',
                background: 'rgba(214,181,104,.14)',
                color: '#F0DDAA',
                border: '1px solid rgba(214,181,104,.45)',
                borderRadius: 50,
                padding: '8px 18px',
                fontWeight: 700,
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                fontSize: 12,
              }}
            >
              Academic Departments
            </span>

            <h1
              style={{
                fontWeight: 600,
                color: 'white',
                lineHeight: 1.15,
                marginTop: 16,
              }}
            >
              Six Specialised
              <br />
              <span style={{ color: '#D6B568' }}>
                Nursing Departments
              </span>
            </h1>

            <p
              style={{
                color: '#E2EAF5',
                fontSize: 18,
                maxWidth: 600,
                margin: '24px auto 0',
                lineHeight: 1.9,
                fontWeight: 400,
              }}
            >
              Each department is led by highly qualified faculty with deep
              clinical and research expertise.
            </p>
          </div>
        </section>

        {/* DEPARTMENT SELECTOR AND CONTENT */}

        <section
          className="departments-section"
          data-header-theme="light"
          style={{ background: '#F3F6FC' }}
        >
          <div className="departments-container">

            {/* SIX DEPARTMENT CARDS */}

            <div className="departments-selector">
              {DEPTS.map((dept) => {
                const isActive = active.id === dept.id

                return (
                  <button
                    key={dept.id}
                    type="button"
                    className={`department-selector-card ${
                      isActive ? 'is-active' : ''
                    }`}
                    onClick={() => handleDepartmentSelect(dept)}
                    aria-pressed={isActive}
                    style={{
                      background: '#FFFFFF',
                      border: isActive
                        ? '1px solid #D6B568'
                        : '1px solid #E1E8F3',
                      boxShadow: isActive
                        ? '0 12px 30px rgba(6,61,172,.13)'
                        : '0 5px 18px rgba(23,37,84,.05)',
                    }}
                  >
                    <div className="department-selector-image">
                      <img
                        src={dept.img}
                        alt={dept.name}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div className="department-selector-info">
                      <span className="department-code">
                        {dept.abbr}
                      </span>

                      <h3>{dept.name}</h3>

                      <div className="department-selector-line" />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* SELECTED DEPARTMENT CONTENT - NO IMAGE BANNER */}

            <div
              ref={detailRef}
              className="department-detail-card"
              key={active.id}
              style={{
                background: '#FFFFFF',
                borderRadius: 28,
                overflow: 'hidden',
              }}
            >
              <div className="department-detail-body">
                <div className="department-detail-grid">

                  {/* MAIN CONTENT */}

                  <div className="department-main">

                    {/* HEAD OF DEPARTMENT */}

                    <div
                      className="department-hod"
                      style={{
                        background:
                          'linear-gradient(135deg, #F3F6FC, #FFFFFF)',
                        border: '1px solid #E1E8F3',
                        borderLeft: '4px solid #D6B568',
                        borderRadius: 16,
                        padding: '20px 24px',
                        marginBottom: 35,
                      }}
                    >
                      <div
                        style={{
                          width: 54,
                          height: 54,
                          borderRadius: 15,
                          flexShrink: 0,
                          background:
                            'linear-gradient(135deg, #063DAC, #172554)',
                          border: '2px solid #D6B568',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="23"
                          height="23"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </div>

                      <div>
                        <div
                          style={{
                            color: '#64748B',
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: '.15em',
                            textTransform: 'uppercase',
                            marginBottom: 6,
                          }}
                        >
                          Head of Department
                        </div>

                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 20,
                            color: '#063DAC',
                            lineHeight: 1.35,
                          }}
                        >
                          {active.head}
                        </div>

                        <div
                          style={{
                            color: '#64748B',
                            fontSize: 14,
                            lineHeight: 1.7,
                            marginTop: 6,
                          }}
                        >
                          {active.headDesig}
                        </div>
                      </div>
                    </div>

                    {/* DEPARTMENT OVERVIEW */}

                    <h3 style={mainHeading}>
                      Department Overview
                    </h3>

                    <p className="department-overview">
                      {active.overview}
                    </p>

                    {/* RESEARCH PROJECTS */}

                    <h3 style={mainHeading}>
                      Active Research Projects
                    </h3>

                    {active.research.map((research) => (
                      <div
                        key={research}
                        className="department-research-item"
                      >
                        <div
                          style={{
                            width: 9,
                            height: 9,
                            borderRadius: '50%',
                            background: '#D6B568',
                            border: '1px solid #C3A052',
                            marginTop: 9,
                            flexShrink: 0,
                          }}
                        />

                        <span>{research}</span>
                      </div>
                    ))}
                  </div>

                  {/* RIGHT SIDEBAR */}

                  <div className="department-sidebar">

                    {/* FACILITIES */}

                    <div
                      style={{
                        ...panelStyle,
                        marginBottom: 20,
                      }}
                    >
                      <h4 style={sideHeading}>
                        Facilities
                      </h4>

                      {active.facilities.map((facility) => (
                        <div
                          key={facility}
                          className="department-facility-item"
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#D6B568"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{
                              marginTop: 5,
                              flexShrink: 0,
                            }}
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>

                          <span>{facility}</span>
                        </div>
                      ))}
                    </div>

                    {/* LABORATORIES */}

                    <div style={panelStyle}>
                      <h4 style={sideHeading}>
                        Laboratories
                      </h4>

                      {active.labs.map((lab) => (
                        <div
                          key={lab}
                          style={{
                            background: '#FFFFFF',
                            borderRadius: 10,
                            padding: '11px 16px',
                            marginBottom: 9,
                            border: '1px solid #E3EAF6',
                            borderLeft: '3px solid #D6B568',
                            fontSize: 14,
                            lineHeight: 1.6,
                            color: '#475569',
                          }}
                        >
                          {lab}
                        </div>
                      ))}
                    </div>

                    {/* ENQUIRY BUTTON */}

                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="btn-navy"
                      style={{
                        marginTop: 20,
                        width: '100%',
                        justifyContent: 'center',
                        borderRadius: 12,
                        padding: '16px 18px',
                        fontWeight: 700,
                        fontSize: 14,
                        cursor: 'pointer',
                      }}
                    >
                      Enquire About This Department
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
