import { useEffect, useRef, useState } from 'react'

interface Props {
  navigate: (p: 'contact') => void
}

const DEPTS = [
  {
    id: 'msn',
    name: 'Medical Surgical Nursing',
    abbr: 'MSN',
    img: '/departments/Medical-Surgical-Nursing/medical.png',
    head: 'Dr. Kanimozhi',
    headDesig: 'M.Sc. Nursing, Ph.D — Vice-Principal & Head of Department',
    overview:
      'The Department of Medical Surgical Nursing is the cornerstone of our nursing curriculum, training students to manage complex medical and surgical patient care across specialties including cardiology, neurology, nephrology, and oncology.',
    facilities: ['40-bed simulation ward with mannequins', 'Cardiac monitoring', 'Wound care simulation centre', 'IV therapy practice', 'Drug calculation room'],
    research: ['Simulation Training in IM Injection', 'Fast Track System in Emergency Department', 'Emergency Codes', 'Safe Patient Handoffs', 'Infection Control Protocols'],
    labs: ['Nursing Skills Lab', 'Clinical Simulation Centre', 'Anatomy & Physiology'],
  },
  {
    id: 'pdn',
    name: 'Paediatric Nursing',
    abbr: 'PDN',
    img: '/departments/Child Health Nursing/pediatric.png',
    head: 'Ms Reheetha jeslin A',
    headDesig: 'M.Sc. Nursing (Paediatric) — Associate Professor & Head of Department',
    overview:
      'Dedicated to the care of neonates, infants, children, and adolescents, this department equips nurses with specialised skills in growth monitoring, immunisation, paediatric pharmacology, and NICU care.',
    facilities: ['Neonatal care simulation unit', 'Paediatric emergency simulation', 'Growth & development assessment', 'Immunisation training station'],
    research: ['Neonatal Hypothermia', 'Pediatric Pain Scale', 'Human Milk Donation', 'Autism Awareness Programme', 'Newborn Care'],
    labs: ['Paediatric Nursing Skills Lab', 'NICU Simulation Suite'],
  },
  {
    id: 'chn',
    name: 'Community Health Nursing',
    abbr: 'CHN',
    img: '/departments/Community Health Nursing/community.png',
    head: 'Ms. Kanchana.S',
    headDesig: 'M.Sc. Nursing — Professor & Head of Department',
    overview:
      'Community Health Nursing prepares students to serve as change agents in public health, primary care, and rural outreach settings. Special emphasis on epidemiology, school health, and environmental health.',
    facilities: ['Community health simulation centre', 'Epidemiology mapping', 'Mobile health camp vehicle', 'School health demonstration room'],
    research: ['Rainbow Growth Chart Awareness Programme', 'Kayakalp Initiative Programme', 'TeCHO+ Initiative Awareness Programme', 'Biomedical Waste Management'],
    labs: ['Community Health Nursing Lab', 'Epidemiology & Statistics Room'],
  },
  {
    id: 'obg',
    name: 'Obstetrics & Gynaecology Nursing',
    abbr: 'OBG',
    img: '/departments/Obstetrics abd gynecological nsg/obstric.png',
    head: 'Ms. Jessy Rani. P',
    headDesig: 'M.Sc. Nursing (OBG) — Professor & Head of Department',
    overview:
      "This department provides comprehensive training in antenatal, intrapartum, and postnatal nursing care, along with gynaecological nursing and reproductive health. Students gain hands-on experience in Madha Medical College Hospital's maternity wing.",
    facilities: ['Obstetrics simulation suite (delivery room)', 'Antenatal care assessment', 'Newborn resuscitation station', 'Gynaecology examination'],
    research: ['Iron Supplementation for Multipara Mothers', 'Labour Care Guide Initiatives', 'Calcium Supplementation Tool Kit Awareness', 'Skill Training Programme for Primi Gravida'],
    labs: ['OBG Skills Lab', 'Labour Room Simulation Suite'],
  },
  {
    id: 'psy',
    name: 'Psychiatric Nursing',
    abbr: 'PSY',
    img: '/departments/Mental Health Nrsing/psychiatric.png',
    head: 'Dr. Saranya.P',
    headDesig: 'M.Sc. Nursing (Psychiatric), Ph.D. — Associate Professor & Head of Department',
    overview:
      'Mental health is a growing priority in Indian healthcare. This department trains nurses in therapeutic communication, de-escalation, psychopharmacology, and evidence-based mental health interventions.',
    facilities: ['Therapeutic communication', 'Mental status examination room', 'Group therapy simulation space', 'Relaxation & mindfulness studio'],
    research: ['Lifeskill Training', 'Bullying Prevention Awareness Programme', 'Problem-Solving Ability Among Students', 'Positive Self-Talk Programme', 'Dual-Task Training on Quality of Life'],
    labs: ['Psychiatric Skills Lab', 'Behavioural Simulation Suite'],
  },
  {
    id: 'rnd',
    name: 'Nursing Research',
    abbr: 'R&D',
    img: '/departments/Obstetrics abd gynecological nsg/research.png',
    head: 'Ms. Catherine Baby Suhasini.H',
    headDesig: 'M.Sc. Nursing — Associate Professor & Head of Department',
    overview:
      'The Department of Nursing Research drives evidence-based practice, supports faculty research projects, and applies for national and international grants. It serves as the intellectual engine of the institution.',
    facilities: ['Dedicated faculty research room', 'Statistical computing (SPSS, R, STATA)', 'Digital library with e-journals', 'Writing & publication support cell'],
    research: ['Systematic reviews in nursing practice', 'Nursing theory development projects', 'Interdisciplinary health research with MMCH'],
    labs: ['Research Methodology Lab', 'Biostatistics Computing Centre'],
  },
]

type Department = (typeof DEPTS)[number]

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700;800&display=swap');
.departments-page{width:100%;overflow-x:clip;background:#F3F6FC;color:#071A36;font-family:'DM Sans',sans-serif}
.departments-page,.departments-page *{box-sizing:border-box}
.departments-page h1,.departments-page h3,.departments-page h4,.departments-page p,.departments-page .department-research-item,.departments-page .department-facility-item,.departments-page .department-hod div,.departments-page .department-lab{font-family:'Cormorant Garamond',Georgia,serif!important;font-variant-numeric:lining-nums}
.departments-page h1{font-size:clamp(32px,4vw,48px)}
.departments-page h3{font-size:25px}
.departments-page h4{font-size:23px}
.departments-banner{padding:140px 30px 55px}
.departments-page .departments-banner p{color:#fff;font-size:21px;font-weight:600}
.departments-section{padding:42px 40px 90px}
.departments-container{width:100%;max-width:1280px;margin:0 auto}

/* Tab selector: sticks below the contact bar and header */
.departments-tabs{position:sticky;top:104px;z-index:30;background:#fff;border-block:1px solid #E5E9F6}
.departments-tabs-row{display:flex;width:min(1280px,calc(100% - 32px));margin:0 auto;overflow-x:auto;scrollbar-width:none}
.departments-tabs button{flex-shrink:0;padding:17px 18px;border:0;border-bottom:3px solid transparent;background:none;color:#55608C;font:600 15px 'Jost',sans-serif;cursor:pointer;transition:color .3s,border-color .3s}
.departments-tabs button.on,.departments-tabs button:hover{color:#111B54;border-bottom-color:#B8964E}
@media(min-width:640px){.departments-tabs{top:120px}}

.department-detail-card{scroll-margin-top:180px;border:1px solid rgba(6,61,172,.10);box-shadow:0 14px 45px rgba(6,61,172,.07)}
.department-detail-body{padding:48px}
.department-detail-grid{display:grid;grid-template-columns:minmax(0,2fr) minmax(280px,1fr);gap:45px;align-items:start}
.department-main,.department-sidebar{min-width:0;width:100%}
.department-hod{display:flex;align-items:center;gap:18px}
.department-detail-body h3,.department-sidebar h4{color:#063DAC}
.department-overview{margin-bottom:38px;color:#000;font-size:19px;font-weight:600;line-height:1.6;text-align:justify;text-align-last:left}
.department-research-item,.department-facility-item{display:flex;gap:12px;align-items:flex-start;margin-bottom:12px;color:#000;font-size:19px;font-weight:600;line-height:1.6}
.department-lab{margin-bottom:9px;padding:11px 16px;border:1px solid #E3EAF6;border-left:3px solid #D6B568;border-radius:10px;background:#fff;color:#000;font-size:19px;font-weight:600;line-height:1.6}
.department-sidebar button{border:1px solid #D6B568;background:linear-gradient(135deg,#063DAC,#0D4CC0);color:#fff;transition:all .3s ease}
.department-sidebar button:hover{background:#172554;box-shadow:0 10px 25px rgba(6,61,172,.2);transform:translateY(-2px)}

.departments-page [data-anim]{opacity:0}
.departments-page [data-anim][data-in]{opacity:1;animation-duration:1.2s;animation-timing-function:cubic-bezier(.22,1,.36,1);animation-fill-mode:backwards}
.departments-page [data-anim="left"][data-in]{animation-name:dept-left}
.departments-page [data-anim="right"][data-in]{animation-name:dept-right}
.departments-page [data-anim="up"][data-in]{animation-name:dept-up}
@keyframes dept-left{from{opacity:0;translate:-45px 0}}
@keyframes dept-right{from{opacity:0;translate:45px 0}}
@keyframes dept-up{from{opacity:0;translate:0 25px}}

@media(max-width:1024px){
.department-detail-body{padding:38px}
.department-detail-grid{grid-template-columns:1fr;gap:32px}
}
@media(max-width:768px){
.departments-banner{padding:145px 20px 55px}
.departments-section{padding:38px 16px 60px}
.department-detail-body{padding:25px 19px}
.department-detail-grid{gap:28px}
.department-overview{text-align:left}
.department-hod{padding:18px!important}
}
@media(max-width:480px){
.department-detail-body{padding:22px 16px}
.department-hod{flex-direction:column;align-items:flex-start!important;gap:14px}
}
@media(prefers-reduced-motion:reduce){
.departments-page [data-anim]{opacity:1!important;animation:none!important}
}
`

const panelStyle = { background: '#F3F6FC', borderRadius: 20, padding: 28 }
const heading = { fontWeight: 700, marginBottom: 16 }

export default function Departments({ navigate }: Props) {
  const [active, setActive] = useState<Department>(DEPTS[0])
  const pageRef = useRef<HTMLDivElement>(null)
  const detailRef = useRef<HTMLDivElement>(null)

  // Smoothly scroll to selected department content
  const handleDepartmentSelect = (dept: Department) => {
    setActive(dept)
    window.setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
          if (!entry.isIntersecting) return
          element.dataset.in = 'true'
          observer.unobserve(element) // play once
        })
      },
      { threshold: 0.08 }
    )

    const animate = (selector: string, type: (i: number) => string, delay = 0.12) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((element, i) => {
        element.dataset.anim = type(i)
        element.style.animationDelay = `${i * delay}s`
        observer.observe(element)
      })
    }

    animate('.departments-banner .section-tag, .departments-banner h1, .departments-banner p', () => 'up', 0.15)
    animate('.departments-tabs button', () => 'up', 0.08)
    animate('.department-hod', () => 'left', 0)
    animate('.department-main > :not(.department-hod)', () => 'up', 0.08)
    animate('.department-sidebar > *', () => 'right')

    return () => observer.disconnect()
  }, [active])

  return (
    <>
      <style>{styles}</style>

      <div className="departments-page" ref={pageRef}>
        {/* BANNER */}
        <section
          className="departments-banner"
          data-header-theme="dark"
          style={{
            background:
              'radial-gradient(circle at 60% 40%, rgba(214,181,104,.18) 0%, transparent 55%), linear-gradient(135deg, #071A36 0%, #063DAC 55%, #0D4CC0 100%)',
            textAlign: 'center',
          }}
        >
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

          <h1 style={{ fontWeight: 600, color: 'white', lineHeight: 1.15, marginTop: 16 }}>
            Six Specialised
            <br />
            <span style={{ color: '#D6B568' }}>Nursing Departments</span>
          </h1>

          <p style={{ maxWidth: 600, margin: '24px auto 0', lineHeight: 1.9 }}>
            Each department is led by highly qualified faculty with deep clinical
            and research expertise.
          </p>
        </section>

        {/* DEPARTMENT TABS */}
        <div className="departments-tabs">
          <div className="departments-tabs-row">
            {DEPTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                className={active.id === dept.id ? 'on' : ''}
                aria-pressed={active.id === dept.id}
                onClick={() => handleDepartmentSelect(dept)}
              >
                {dept.name}
              </button>
            ))}
          </div>
        </div>

        {/* SELECTED CONTENT */}
        <section className="departments-section" data-header-theme="light">
          <div className="departments-container">
            {/* SELECTED DEPARTMENT */}
            <div
              ref={detailRef}
              className="department-detail-card"
              key={active.id}
              style={{ background: '#FFFFFF', borderRadius: 28, overflow: 'hidden' }}
            >
              <div className="department-detail-body">
                <div className="department-detail-grid">
                  <div className="department-main">
                    {/* HEAD OF DEPARTMENT */}
                    <div
                      className="department-hod"
                      style={{
                        background: 'linear-gradient(135deg, #F3F6FC, #FFFFFF)',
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
                          background: 'linear-gradient(135deg, #063DAC, #172554)',
                          border: '2px solid #D6B568',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </div>

                      <div>
                        <div style={{ color: '#64748B', fontSize: 13, fontWeight: 700, letterSpacing: '.15em', textTransform: 'uppercase', marginBottom: 6 }}>
                          Head of Department
                        </div>
                        <div style={{ color: '#063DAC', fontSize: 22, fontWeight: 700, lineHeight: 1.35 }}>
                          {active.head}
                        </div>
                        <div style={{ color: '#64748B', fontSize: 17, fontWeight: 600, lineHeight: 1.6, marginTop: 6 }}>
                          {active.headDesig}
                        </div>
                      </div>
                    </div>

                    <h3 style={heading}>Department Overview</h3>
                    <p className="department-overview">{active.overview}</p>

                    <h3 style={heading}>Active Research Projects</h3>
                    {active.research.map((item) => (
                      <div key={item} className="department-research-item">
                        <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#D6B568', marginTop: 11, flexShrink: 0 }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* SIDEBAR */}
                  <div className="department-sidebar">
                    <div style={{ ...panelStyle, marginBottom: 20 }}>
                      <h4 style={heading}>Facilities</h4>
                      {active.facilities.map((facility) => (
                        <div key={facility} className="department-facility-item">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D6B568" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 8, flexShrink: 0 }}>
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>{facility}</span>
                        </div>
                      ))}
                    </div>

                    <div style={panelStyle}>
                      <h4 style={heading}>Laboratories</h4>
                      {active.labs.map((lab) => (
                        <div key={lab} className="department-lab">
                          {lab}
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="btn-navy"
                      style={{ marginTop: 20, width: '100%', justifyContent: 'center', borderRadius: 12, padding: '16px 18px', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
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