import { useEffect, useRef, useState } from 'react'

type Page = 'home' | 'about' | 'courses' | 'departments' | 'gallery' | 'contact' | 'management' | 'principal'
interface Props { navigate: (p: Page) => void }

const DEPTS = [
  {
    id: 'msn',
    name: 'Medical Surgical Nursing',
    fullName: 'Department of Medical Surgical Nursing',
    abbr: 'MSN',
    color: '#063DAC',
    img: '/departments/Medical-Surgical-Nursing/medical.png',
    head: 'Dr. Kanimozhi',
    headDesig: 'M.Sc. Nursing, Ph.D — Vice-Principal & Head of Department',
    overview: 'The Department of Medical Surgical Nursing is the cornerstone of our nursing curriculum, training students to manage complex medical and surgical patient care across specialties including cardiology, neurology, nephrology, and oncology.',
    facilities: ['40-bed simulation ward with mannequins', 'Cardiac monitoring', 'Wound care simulation centre', 'IV therapy practice', 'Drug calculation room'],
    research: [
      'Simulation Training in IM Injection',
      'Fast Track System in Emergency Department',
      'Emergency Codes',
      'Safe Patient Handoffs',
      'Infection Control Protocols',
    ],
    labs: ['Nursing Skills Lab', 'Clinical Simulation Centre', 'Anatomy & Physiology'],
  },
  {
    id: 'pdn',
    name: 'Paediatric Nursing',
    fullName: 'Department of Paediatric Nursing',
    abbr: 'PDN',
    color: '#063DAC',
    img: '/departments/Child Health Nursing/pediatric.png',
    head: 'Ms Reheetha jeslin A',
    headDesig: 'M.Sc. Nursing (Paediatric) — Associate Professor & Head of Department',
    overview: 'Dedicated to the care of neonates, infants, children, and adolescents, this department equips nurses with specialised skills in growth monitoring, immunisation, paediatric pharmacology, and NICU care.',
    facilities: ['Neonatal care simulation unit', 'Paediatric emergency simulation', 'Growth & development assessment', 'Immunisation training station'],
    research: [
      'Neonatal Hypothermia',
      'Pediatric Pain Scale',
      'Human Milk Donation',
      'Autism Awareness Programme',
      'Newborn Care',
    ],
    labs: ['Paediatric Nursing Skills Lab', 'NICU Simulation Suite'],
  },
  {
    id: 'chn',
    name: 'Community Health Nursing',
    fullName: 'Department of Community Health Nursing',
    abbr: 'CHN',
    color: '#063DAC',
    img: '/departments/Community Health Nursing/community.png',
    head: 'Ms. Kanchana.S',
    headDesig: 'M.Sc. Nursing — Professor & Head of Department',
    overview: 'Community Health Nursing prepares students to serve as change agents in public health, primary care, and rural outreach settings. Special emphasis on epidemiology, school health, and environmental health.',
    facilities: ['Community health simulation centre', 'Epidemiology mapping', 'Mobile health camp vehicle', 'School health demonstration room'],
    research: [
      'Rainbow Growth Chart Awareness Programme',
      'Kayakalp Initiative Programme',
      'TeCHO+ Initiative Awareness Programme',
      'Biomedical Waste Management',
    ],
    labs: ['Community Health Nursing Lab', 'Epidemiology & Statistics Room'],
  },
  {
    id: 'obg',
    name: 'Obstetrics & Gynaecology Nursing',
    fullName: 'Department of Obstetrics & Gynaecological Nursing',
    abbr: 'OBG',
    color: '#063DAC',
    img: '/departments/Obstetrics abd gynecological nsg/obstric.png',
    head: 'Ms. Jessy Rani. P',
    headDesig: 'M.Sc. Nursing (OBG) — Professor & Head of Department',
    overview: 'This department provides comprehensive training in antenatal, intrapartum, and postnatal nursing care, along with gynaecological nursing and reproductive health. Students gain hands-on experience in Madha Medical College Hospital\'s maternity wing.',
    facilities: ['Obstetrics simulation suite (delivery room)', 'Antenatal care assessment', 'Newborn resuscitation station', 'Gynaecology examination'],
    research: [
      'Iron Supplementation for Multipara Mothers',
      'Labour Care Guide Initiatives',
      'Calcium Supplementation Tool Kit Awareness',
      'Skill Training Programme for Primi Gravida',
    ],
    labs: ['OBG Skills Lab', 'Labour Room Simulation Suite'],
  },
  {
    id: 'psy',
    name: 'Psychiatric Nursing',
    fullName: 'Department of Psychiatric Nursing',
    abbr: 'PSY',
    color: '#063DAC',
    img: '/departments/Mental Health Nrsing/psychiatric.png',
    head: 'Dr. Saranya.P',
    headDesig: 'M.Sc. Nursing (Psychiatric), Ph.D. — Associate Professor & Head of Department',
    overview: 'Mental health is a growing priority in Indian healthcare. This department trains nurses in therapeutic communication, de-escalation, psychopharmacology, and evidence-based mental health interventions.',
    facilities: ['Therapeutic communication', 'Mental status examination room', 'Group therapy simulation space', 'Relaxation & mindfulness studio'],
    research: [
      'Lifeskill Training',
      'Bullying Prevention Awareness Programme',
      'Problem-Solving Ability Among Students',
      'Positive Self-Talk Programme',
      'Dual-Task Training on Quality of Life',
    ],
    labs: ['Psychiatric Skills Lab', 'Behavioural Simulation Suite'],
  },
  {
    id: 'rnd',
    name: 'Nursing Research',
    fullName: 'Department of Nursing Research',
    abbr: 'R&D',
    color: '#063DAC',
    img: '/departments/Obstetrics abd gynecological nsg/research.png',
    head: 'Ms. Catherine Baby Suhasini.H',
    headDesig: 'M.Sc. Nursing — Associate Professor & Head of Department',
    overview: 'The Department of Nursing Research drives evidence-based practice, supports faculty research projects, and applies for national and international grants. It serves as the intellectual engine of the institution.',
    facilities: ['Dedicated faculty research room', 'Statistical computing (SPSS, R, STATA)', 'Digital library with e-journals', 'Writing & publication support cell'],
    research: [
      'Systematic reviews in nursing practice',
      'Nursing theory development projects',
      'Interdisciplinary health research with MMCH',
    ],
    labs: ['Research Methodology Lab', 'Biostatistics Computing Centre'],
  },
]

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@400;500;600;700&display=swap');

.departments-page { width: 100%; overflow-x: clip; background: #F3F6FC; font-family: 'Jost', sans-serif; color: #172554; }
.departments-page p, .departments-page span, .departments-page button, .departments-page div { font-family: 'Jost', sans-serif; }
.departments-page h1, .departments-page h2, .departments-page h3, .departments-page h4 { font-family: 'Cormorant Garamond', Georgia, serif !important; }
.departments-page h1 { font-size: clamp(36px, 4.5vw, 60px) !important; }
.departments-page h1 span { font-family: inherit; }
.departments-page h2 { font-size: clamp(30px, 3.4vw, 44px) !important; }
.departments-page h3 { font-size: 30px !important; }
.departments-page h4 { font-size: 25px !important; }

.departments-banner { padding: 100px 40px 60px; }
.departments-section { padding: 80px 40px; }
.departments-container { width: 100%; max-width: 1280px; margin: 0 auto; }

.departments-selector { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-bottom: 64px; padding: 14px 8px 20px; }
.department-selector-card { position: relative; display: block; width: 100%; transition: transform .3s ease, box-shadow .3s ease, background .3s ease !important; }
.department-selector-card:hover { transform: translateY(-7px) scale(1.035) !important; box-shadow: 0 18px 35px rgba(6,61,172,.18) !important; z-index: 10; }
.department-selector-card:focus-visible { outline: 3px solid #D6B568; outline-offset: 4px; }
.department-selector-card > div:nth-child(2) { font-family: 'Cormorant Garamond', Georgia, serif !important; font-size: 21px !important; }

.department-detail-body { padding: 52px; }
.department-detail-grid { display: grid; grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr); gap: 48px; align-items: start; }
.department-main, .department-sidebar { min-width: 0; width: 100%; }
.department-hod { display: flex; align-items: center; gap: 18px; }
.department-hero-title { left: 56px; }

.departments-page .section-tag { background: rgba(214,181,104,.14); color: #D6B568; border: 1px solid rgba(214,181,104,.45); border-radius: 50px; padding: 8px 18px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.departments-page .text-teal-g { color: #D6B568 !important; }
.department-detail-card { border: 1px solid rgba(6,61,172,.10) !important; box-shadow: 0 12px 40px rgba(6,61,172,.07) !important; }
.department-detail-body h3, .department-sidebar h4 { color: #063DAC !important; }
.department-sidebar { color: #334155; }
.department-sidebar > div { border: 1px solid #E3EAF6; }
.department-sidebar button { background: linear-gradient(135deg, #063DAC, #0D4CC0) !important; color: white; border: 1px solid #D6B568 !important; transition: all .3s ease; }
.department-sidebar button:hover { background: #172554 !important; box-shadow: 0 10px 25px rgba(6,61,172,.2); transform: translateY(-2px); }

@media (max-width: 1024px) {
  .departments-selector { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .department-detail-body { padding: 40px; }
  .department-detail-grid { grid-template-columns: 1fr; gap: 32px; }
}

@media (max-width: 768px) {
  .departments-banner { padding: 160px 20px 70px; }
  .departments-section { padding: 48px 16px; }
  .departments-selector { grid-template-columns: 1fr; gap: 18px; padding: 12px 6px 18px; margin-bottom: 32px; }
  .department-detail-card { border-radius: 20px !important; }
  .department-hero { height: 260px !important; }
  .department-hero-title { left: 20px !important; right: 20px; }
  .department-detail-body { padding: 24px 18px; }
  .department-detail-grid { gap: 28px; width: 100%; }
  .department-hod { width: 100%; padding: 18px !important; }
  .department-hod > div:last-child { min-width: 0; }
  .department-hod div { overflow-wrap: anywhere; }
  .department-sidebar { display: flex; flex-direction: column; gap: 16px; }
  .department-sidebar > div { width: 100%; margin-bottom: 0 !important; }
}

@media (max-width: 480px) {
  .departments-banner { padding: 155px 16px 56px; }
  .departments-section { padding: 36px 12px; }
  .department-hero { height: 230px !important; }
  .department-detail-body { padding: 22px 16px; }
  .department-hod { flex-direction: column; align-items: flex-start !important; gap: 14px !important; }
  .department-detail-grid { gap: 24px; }
}

.departments-page [data-anim]:not([data-anim="image"]) { opacity: 0; }
.departments-page [data-anim][data-in]:not([data-anim="image"]) { opacity: 1; animation-duration: 1.8s; animation-timing-function: cubic-bezier(.22,1,.36,1); animation-fill-mode: backwards; }
.departments-page [data-anim="left"][data-in] { animation-name: dept-left; }
.departments-page [data-anim="right"][data-in] { animation-name: dept-right; }
.departments-page [data-anim="up"][data-in] { animation-name: dept-up; }
.departments-page [data-anim="image"] img { clip-path: inset(0 100% 0 0); }
.departments-page [data-anim="image"][data-in] img { clip-path: inset(0); animation: dept-wipe 1.8s cubic-bezier(.22,1,.36,1) backwards; }

@keyframes dept-left { from { opacity: 0; translate: -80px 0; } }
@keyframes dept-right { from { opacity: 0; translate: 80px 0; } }
@keyframes dept-up { from { opacity: 0; translate: 0 36px; } }
@keyframes dept-wipe { from { clip-path: inset(0 100% 0 0); scale: 1.08; } }

@media (prefers-reduced-motion: reduce) {
  .department-selector-card { transition: none !important; }
  .department-selector-card:hover { transform: none !important; }
  .departments-page [data-anim] { opacity: 1 !important; animation: none !important; }
  .departments-page [data-anim] img { clip-path: none !important; animation: none !important; }
}
`

const panelStyle = { background: '#F3F6FC', borderRadius: 20, padding: '28px' }
const sideHeading = { fontWeight: 700, color: '#063DAC', marginBottom: 16, letterSpacing: '.02em' }
const mainHeading = { fontWeight: 700, color: '#063DAC', marginBottom: 16 }

export default function Departments({ navigate }: Props) {
  const [active, setActive] = useState(DEPTS[0])
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    DEPTS.forEach((dept) => {
      const img = new Image()
      img.src = dept.img
    })
  }, [])

  useEffect(() => {
    const root = pageRef.current
    if (!root || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
          const el = target as HTMLElement
          if (intersectionRatio >= 0.12) el.dataset.in = 'true'
          else if (!isIntersecting) delete el.dataset.in // replay next time
        })
      },
      { threshold: [0, 0.12] }
    )

    const animate = (selector: string, type: (i: number) => string, step = 0.15) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.dataset.anim = type(i)
        el.style.animationDelay = `${i * step}s`
        observer.observe(el)
      })
    }

    animate('.departments-banner .section-tag, .departments-banner h1, .departments-banner p', () => 'up', 0.25)
    animate('.department-selector-card', (i) => (i % 2 === 0 ? 'left' : 'right'))
    animate('.department-hero', () => 'image', 0)
    animate('.department-hero-title h2', () => 'up', 0)
    animate('.department-hod', () => 'left', 0)
    animate('.department-main > :not(.department-hod)', () => 'up', 0.1)
    animate('.department-sidebar > *', () => 'right', 0.2)

    return () => observer.disconnect()
  }, [active])

  return (
    <>
      <style>{styles}</style>

      <div className="departments-page" ref={pageRef}>
        {/* Banner */}
        <section
          className="departments-banner"
          data-header-theme="dark"
          style={{
            background: 'linear-gradient(135deg, #072f7e 0%, #01318b 50%, #0a35c4 100%)',
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(circle at 60% 40%, rgba(214,181,104,.16) 0%, transparent 55%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <span className="section-tag" style={{ marginBottom: 20, display: 'inline-flex' }}>
              Academic Departments
            </span>

            <h1 style={{ fontWeight: 600, color: 'white', lineHeight: 1.1, marginTop: 16 }}>
              Six Specialised<br />
              <span className="text-teal-g">Nursing Departments</span>
            </h1>

            <p style={{ color: '#F1F5F9', fontSize: 19, maxWidth: 520, margin: '24px auto 0', lineHeight: 1.75 }}>
              Each department is led by highly qualified faculty with deep clinical and research expertise.
            </p>
          </div>
        </section>

        {/* Department grid selector */}
        <section className="departments-section" data-header-theme="light" style={{ background: '#F3F6FC' }}>
          <div className="departments-container">
            <div className="departments-selector">
              {DEPTS.map((d) => {
                const on = active.id === d.id
                return (
                  <button
                    key={d.id}
                    type="button"
                    className="department-selector-card"
                    onClick={() => setActive(d)}
                    style={{
                      background: on ? 'linear-gradient(135deg, #063DAC, #172554)' : '#FFFFFF',
                      color: on ? '#FFFFFF' : '#172554',
                      borderRadius: 20,
                      padding: '28px',
                      border: `1px solid ${on ? '#D6B568' : '#E1E8F3'}`,
                      cursor: 'pointer',
                      textAlign: 'left',
                      boxShadow: on ? '0 14px 35px rgba(6,61,172,.20)' : '0 5px 18px rgba(23,37,84,.04)',
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-block',
                        background: on ? 'rgba(214,181,104,.20)' : 'rgba(6,61,172,.08)',
                        border: `1px solid ${on ? 'rgba(214,181,104,.55)' : 'transparent'}`,
                        borderRadius: 8,
                        padding: '4px 10px',
                        marginBottom: 12,
                        fontSize: 12,
                        fontWeight: 600,
                        letterSpacing: '.12em',
                        color: on ? '#E8CF94' : '#063DAC',
                      }}
                    >
                      {d.abbr}
                    </div>

                    <div style={{ fontWeight: 700, lineHeight: 1.3 }}>{d.name}</div>

                    <div
                      style={{
                        height: 2,
                        width: on ? 48 : 28,
                        background: '#D6B568',
                        marginTop: 15,
                        borderRadius: 5,
                        transition: 'width .3s ease',
                      }}
                    />
                  </button>
                )
              })}
            </div>

            {/* Active department detail */}
            <div
              key={active.id}
              className="department-detail-card"
              style={{ background: 'white', borderRadius: 28, overflow: 'hidden' }}
            >
              {/* Top image */}
              <div className="department-hero" style={{ position: 'relative', height: 450 }}>
                <img
                  src={active.img}
                  alt={active.name}
                  loading="eager"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />

                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to right, rgba(6,61,172,.96) 0%, rgba(6,61,172,.70) 50%, transparent 100%)',
                  }}
                />

                <div className="department-hero-title" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)' }}>
                  <div
                    style={{
                      display: 'inline-block',
                      background: 'rgba(214,181,104,.20)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(214,181,104,.65)',
                      borderRadius: 100,
                      padding: '6px 16px',
                      marginBottom: 16,
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '.12em',
                      color: '#F4DFAF',
                    }}
                  >
                    {active.abbr}
                  </div>

                  <h2 style={{ fontWeight: 600, color: 'white', lineHeight: 1.15, maxWidth: 480 }}>
                    {active.fullName}
                  </h2>
                </div>
              </div>

              {/* Department content */}
              <div className="department-detail-body">
                <div className="department-detail-grid">
                  <div className="department-main">
                    {/* HOD Card */}
                    <div
                      className="department-hod"
                      style={{
                        background: 'linear-gradient(135deg, #F3F6FC, #FFFFFF)',
                        border: '1px solid #E1E8F3',
                        borderLeft: '4px solid #D6B568',
                        borderRadius: 16,
                        padding: '20px 24px',
                        marginBottom: 32,
                      }}
                    >
                      <div
                        style={{
                          width: 52,
                          height: 52,
                          borderRadius: 14,
                          flexShrink: 0,
                          background: 'linear-gradient(135deg, #063DAC, #172554)',
                          border: '2px solid #D6B568',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </div>

                      <div>
                        <div style={{ color: '#64748B', fontSize: 12, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 4 }}>
                          Head of Department
                        </div>
                        <div style={{ fontWeight: 600, fontSize: 20, color: '#063DAC', lineHeight: 1.2 }}>
                          {active.head}
                        </div>
                        <div style={{ color: '#64748B', fontSize: 15, marginTop: 5 }}>
                          {active.headDesig}
                        </div>
                      </div>
                    </div>

                    <h3 style={mainHeading}>Department Overview</h3>

                   <p
  style={{
    color: '#334155',
    fontSize: 'clamp(16px, 1.35vw, 18px)',
    lineHeight: 1.8,
    marginBottom: 36,
    textAlign: 'justify',
    textAlignLast: 'left',
    textJustify: 'inter-word',
  }}
>
  {active.overview}
</p>

                    <h3 style={mainHeading}>Active Research Projects</h3>

                    {active.research.map((r) => (
                      <div key={r} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12 }}>
                        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#D6B568', border: '1px solid #C3A052', marginTop: 9, flexShrink: 0 }} />
                        <span style={{ color: '#334155', fontSize: 'clamp(15px, 1.3vw, 17px)', lineHeight: 1.7 }}>{r}</span>
                      </div>
                    ))}
                  </div>

                  {/* Sidebar */}
                  <div className="department-sidebar">
                    <div style={{ ...panelStyle, marginBottom: 20 }}>
                      <h4 style={sideHeading}>Facilities</h4>

                      {active.facilities.map((f) => (
                        <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D6B568" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 4, flexShrink: 0 }}>
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span style={{ color: '#475569', fontSize: 15, lineHeight: 1.55 }}>{f}</span>
                        </div>
                      ))}
                    </div>

                    <div style={panelStyle}>
                      <h4 style={sideHeading}>Laboratories</h4>

                      {active.labs.map((l) => (
                        <div
                          key={l}
                          style={{
                            background: 'white',
                            borderRadius: 10,
                            padding: '10px 16px',
                            marginBottom: 8,
                            border: '1px solid #E3EAF6',
                            borderLeft: '3px solid #D6B568',
                            fontSize: 15,
                            color: '#475569',
                          }}
                        >
                          {l}
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="btn-navy"
                      style={{
                        marginTop: 20,
                        width: '100%',
                        justifyContent: 'center',
                        borderRadius: 12,
                        padding: '15px 18px',
                        fontWeight: 600,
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
