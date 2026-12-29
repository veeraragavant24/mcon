import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

type Page = 'home' | 'about' | 'courses' | 'departments' | 'gallery' | 'contact' | 'management' | 'principal'
interface Props { navigate: (p: Page) => void }
interface GalleryImage { id: string; cat: string; event: string; alt: string }

const CATEGORIES = ['All', 'Campus', 'Clinical', 'Laboratory', 'Events', 'Students']

/* ---------- Images ---------- */
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)

const set = (cat: string, event: string, alt: string, nums: (number | string)[], path: (n: number | string) => string): GalleryImage[] =>
  nums.map(n => ({ id: path(n), cat, event, alt }))

const clinical = (folder: string, n: number, alt: string): GalleryImage => ({
  id: `/departments/${folder}/clinical${n}.png`, cat: 'Clinical', event: 'Clinical Training', alt: `Nursing students ${alt}`,
})

const CHILD = 'Child Health Nursing'
const COMMUNITY = 'Community Health Nursing'
const MSN = 'Medical-Surgical-Nursing'
const OBG = 'Obstetrics abd gynecological nsg'
const CARE = 'caring for patients'

const IMAGES: GalleryImage[] = [
  ...set('Events', 'Lamplighting Ceremony', 'Lamplighting Ceremony', range(1, 11), n => `/gallery/lamplight2026/lamp-${n}.webp`),
  ...set('Events', 'Pongal Celebration-2025', 'Pongal Celebration', range(1, 10), n => `/gallery/pongal-2025/${n}.webp`),
  ...set('Events', 'Pongal Celebration-2026', 'Pongal Celebration', range(1, 7), n => `/gallery/pongal-2026/pongal${n}.JPG`),
  ...set('Events', 'Christmas Celebration', 'Christmas Celebration', range(1, 23), n => `/gallery/Xmas 25/${n}.webp`),
  ...set('Events', 'Independence Day', 'Independence Day', [1, 3, 4, 5, 6, 7], n => `/gallery/Independence-Day/${n}.webp`),
  ...set('Students', 'Yoga', 'Yoga', ['1.jpeg', '2.jpg', '3.jpg', '4.jpg', '5.jpeg'], n => `/gallery/yogo day/yogo${n}`),
  ...set('Events', 'Onam Celebration-2026', 'Onam Celebration', range(1, 10), n => `/gallery/onam/onam2 (${n}).JPG`),
  ...set('Students', 'Study', 'Students studying', range(1, 5), n => `/gallery/students/student1 (${n}).png`),
  ...set('Events', 'Graduation Day-2026', 'Graduation Day', range(1, 7), n => `/gallery/graduation-2026/${n}.webp`),
  ...set('Events', 'Graduation Day-2026', 'Graduation Day', range(1, 5), n => `/gallery/Graduation/image${n}.JPG`),
  clinical(CHILD, 1, 'during clinical training'),
  clinical(CHILD, 2, 'providing patient care'),
  clinical(CHILD, 3, 'during hospital practice'),
  clinical(CHILD, 4, 'learning clinical procedures'),
  clinical(CHILD, 5, CARE),
  clinical(COMMUNITY, 6, 'during clinical training'),
  clinical(COMMUNITY, 7, 'providing patient care'),
  clinical(MSN, 8, 'during hospital practice'),
  clinical(MSN, 9, 'learning clinical procedures'),
  clinical(MSN, 10, CARE),
  clinical('Mental Health Nrsing', 11, CARE),
  clinical(OBG, 12, CARE),
  clinical(OBG, 13, CARE),
  clinical(OBG, 14, CARE),
  ...set('Campus', 'Campus', 'Madha College of Nursing campus', [1, 3, 2, 4], n => `/campus/campus${n}.png`),
]

/* ---------- Styles ---------- */
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@300;400;500;600;700&display=swap');
.gallery-page,.gallery-viewer{font-family:'Jost',system-ui,sans-serif}
.gallery-page{width:100%;min-height:100vh;background:#fff;overflow-x:hidden;color:#0D2B59;--blue:#0E53D7;--navy:#0D2B59;--gold:#D6B568}
.gallery-page button,.gallery-viewer button{font-family:inherit}
.gallery-page h1,.gallery-page h2,.gallery-page h3{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600}
.gallery-banner{position:relative;overflow:hidden;padding:80px 30px 60px;text-align:center;background:linear-gradient(135deg,#063DAC,#0D4CC0 50%,#172554)}
.gallery-banner::before,.gallery-banner::after{content:'';position:absolute;border-radius:50%}
.gallery-banner::before{width:180px;height:180px;border:1px solid rgba(214,181,104,.4);top:70px;left:-90px}
.gallery-banner::after{width:240px;height:240px;border:1px solid rgba(255,255,255,.16);bottom:-130px;right:-90px}
.gallery-hero-content{position:relative;z-index:2;max-width:900px;margin:0 auto;padding-top:60px}
.gallery-eyebrow{display:inline-flex;align-items:center;gap:10px;color:#F0DDAA;font-size:13px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;margin-bottom:22px}
.gallery-eyebrow::before,.gallery-eyebrow::after{content:'';width:28px;height:1px;background:var(--gold)}
.gallery-banner h1{font-size:clamp(36px,4.5vw,60px);color:#fff;line-height:1.08;margin:0}
.gallery-banner h1 span{color:var(--gold)}
.gallery-banner p{max-width:620px;margin:24px auto 0;color:#E2E8F0;font-size:17px;line-height:1.8}
.gallery-hero-line{width:65px;height:3px;background:var(--gold);border-radius:10px;margin:28px auto 0}
.gallery-category-section{background:#fff;padding:10px 30px 45px}
.gallery-category-inner{max-width:1250px;margin:0 auto;display:flex;justify-content:center;flex-wrap:wrap;gap:11px}
.gallery-filter-btn{padding:11px 23px;border-radius:30px;border:1px solid #E2E8F0;background:#fff;color:#64748B;font-size:14px;font-weight:500;cursor:pointer;transition:all .3s}
.gallery-filter-btn:hover{color:var(--blue);border-color:var(--blue);transform:translateY(-2px)}
.gallery-filter-btn.active{color:#fff;background:var(--blue);border-color:var(--blue);box-shadow:0 7px 18px rgba(14,83,215,.2)}
.album-collection,.album-photo-section{background:#F8FAFE;padding:40px 35px 100px}
.album-photo-section{min-height:500px;padding-top:55px;scroll-margin-top:30px}
.album-collection-inner,.album-photo-inner{max-width:1400px;margin:0 auto}
.album-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:38px}
.album-heading-label,.album-open-heading span{display:block;color:var(--gold);font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;margin-bottom:10px}
.album-heading h2{font-size:clamp(34px,3.6vw,46px);color:var(--navy);margin:0}
.album-heading p,.album-open-heading p{color:#8491A5;font-size:15px;margin:10px 0 0}
.album-total{color:var(--blue);font-size:13px;font-weight:600;white-space:nowrap}
.album-editorial-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;align-items:start}
.album-card{grid-column:span 4;min-width:0;background:#fff;border:1px solid transparent;border-radius:5px;overflow:hidden;cursor:pointer;padding:0;text-align:left;box-shadow:0 8px 30px rgba(13,43,89,.07);transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .4s,border-color .3s}
.album-card:nth-child(5n+1){grid-column:span 5}
.album-card:nth-child(5n+2){grid-column:span 7}
.album-card:hover{transform:translateY(-8px);border-color:var(--gold);box-shadow:0 22px 45px rgba(6,61,172,.18),0 0 24px rgba(13,76,192,.16)}
.album-card-image{position:relative;width:100%;height:310px;overflow:hidden;background:#E8EEF8}
.album-card:nth-child(5n+1) .album-card-image,.album-card:nth-child(5n+2) .album-card-image{height:370px}
.album-card-image img,.album-photo-item img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .5s}
.album-card:hover img,.album-photo-item:hover img{transform:scale(1.06)}
.album-card-image::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(7,26,54,.42),transparent 55%);pointer-events:none}
.album-photo-count{position:absolute;z-index:2;bottom:17px;right:17px;padding:8px 13px;border-radius:30px;background:rgba(255,255,255,.94);color:var(--navy);font-size:11px;font-weight:600}
.album-card-info{display:block;position:relative;padding:20px 21px 22px}
.album-card-info::before{content:'';position:absolute;left:21px;top:0;width:38px;height:3px;background:var(--gold)}
.album-card-category{display:block;color:var(--blue);font-size:11px;font-weight:600;letter-spacing:.17em;text-transform:uppercase;margin-bottom:9px}
.album-card-title{display:flex;justify-content:space-between;align-items:center;gap:12px;color:var(--navy);font-family:'Cormorant Garamond',Georgia,serif;font-size:25px;font-weight:600}
.album-card-arrow{flex-shrink:0;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#F0F5FF;color:var(--blue);font-family:'Jost',system-ui,sans-serif;font-size:18px;transition:all .3s}
.album-card:hover .album-card-arrow{color:#fff;background:var(--blue);transform:translateX(4px)}
.album-back-btn{background:#fff;color:var(--blue);border:1px solid #DCE6F5;border-radius:30px;padding:11px 20px;font-size:14px;font-weight:600;cursor:pointer;transition:all .3s;margin-bottom:35px}
.album-back-btn:hover{background:var(--blue);color:#fff;transform:translateX(-4px)}
.album-open-heading{margin-bottom:35px}
.album-open-heading h2{color:var(--navy);font-size:clamp(38px,4.6vw,56px);margin:12px 0 8px}
.album-photo-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.album-photo-item{position:relative;height:300px;overflow:hidden;border-radius:8px;background:#E5EAF2;cursor:pointer}
.album-photo-item:nth-child(3n+1){height:340px}
.album-photo-item:nth-child(3n+2){height:270px}
.album-photo-item:nth-child(3n+3){height:310px}
.album-photo-item img.image-loading{opacity:0}
.album-photo-item::after{content:'VIEW PHOTO ↗';position:absolute;left:17px;bottom:17px;color:#fff;background:rgba(14,83,215,.9);border-radius:30px;padding:9px 14px;font-size:11px;font-weight:600;opacity:0;transform:translateY(8px);transition:all .3s}
.album-photo-item:hover::after{opacity:1;transform:none}
.album-photo-item:focus-visible,.album-card:focus-visible{outline:3px solid var(--gold);outline-offset:4px}
.gallery-empty{padding:90px 20px;text-align:center;color:#8491A5;background:#fff;border-radius:12px}
.gallery-viewer{position:fixed;inset:0;z-index:99999;background:rgba(7,20,43,.97);display:flex;align-items:center;justify-content:center;animation:viewerFade .35s}
.gallery-viewer-stage{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:0 95px}
.gallery-viewer-img{max-width:100%;max-height:85vh;object-fit:contain;border-radius:8px;user-select:none;animation:viewerOpen .4s}
.gallery-viewer-img-next{animation:viewerNext .35s}
.gallery-viewer-img-prev{animation:viewerPrev .35s}
@keyframes viewerFade{from{opacity:0}}
@keyframes viewerOpen{from{opacity:0;transform:scale(.94)}}
@keyframes viewerNext{from{opacity:0;transform:translateX(35px)}}
@keyframes viewerPrev{from{opacity:0;transform:translateX(-35px)}}
.gallery-viewer-close,.gallery-viewer-nav{position:absolute;z-index:5;display:flex;align-items:center;justify-content:center;border-radius:50%;color:#fff;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);cursor:pointer;transition:all .25s}
.gallery-viewer-close{top:25px;right:25px;width:48px;height:48px;font-size:21px}
.gallery-viewer-nav{top:50%;transform:translateY(-50%);width:52px;height:52px;font-size:30px}
.gallery-viewer-close:hover,.gallery-viewer-nav:hover{background:var(--blue,#0E53D7)}
.gallery-viewer-nav-prev{left:25px}
.gallery-viewer-nav-next{right:25px}
.gallery-viewer-counter,.gallery-viewer-caption{position:absolute;left:50%;transform:translateX(-50%);font-size:13px}
.gallery-viewer-counter{bottom:25px;color:#fff;font-weight:600;letter-spacing:.15em}
.gallery-viewer-caption{bottom:55px;color:#CBD5E1;max-width:70vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* Scroll animations */
.gallery-page [data-anim]{opacity:0}
.gallery-page [data-anim][data-in]{opacity:1;animation-duration:1.8s;animation-timing-function:cubic-bezier(.22,1,.36,1);animation-fill-mode:backwards}
.gallery-page [data-anim="left"][data-in]{animation-name:gal-left}
.gallery-page [data-anim="right"][data-in]{animation-name:gal-right}
.gallery-page [data-anim="up"][data-in]{animation-name:gal-up}
@keyframes gal-left{from{opacity:0;translate:-80px 0}}
@keyframes gal-right{from{opacity:0;translate:80px 0}}
@keyframes gal-up{from{opacity:0;translate:0 36px}}

@media(max-width:900px){
.album-editorial-grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:17px}
.album-card:nth-child(n){grid-column:span 3}
.album-card:nth-child(4n+1){grid-column:span 4}
.album-card:nth-child(4n+2){grid-column:span 2}
.album-card:nth-child(n) .album-card-image{height:280px}
.album-photo-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
.album-photo-item:nth-child(n){height:270px}
}
@media(max-width:600px){
.gallery-banner{padding:145px 20px 65px}
.gallery-hero-content{padding-top:0}
.gallery-banner p{font-size:15px}
.gallery-category-section{padding:5px 15px 30px}
.gallery-filter-btn{padding:9px 15px;font-size:12px}
.album-collection,.album-photo-section{padding:35px 16px 65px}
.album-heading{display:block}
.album-editorial-grid,.album-photo-grid{grid-template-columns:1fr}
.album-card:nth-child(n){grid-column:span 1}
.album-card:nth-child(n) .album-card-image,.album-photo-item:nth-child(n){height:260px}
.gallery-viewer-stage{padding:0 45px}
.gallery-viewer-img{max-height:75vh}
.gallery-viewer-close{top:13px;right:13px;width:42px;height:42px}
.gallery-viewer-nav{width:39px;height:39px;font-size:23px}
.gallery-viewer-nav-prev{left:5px}
.gallery-viewer-nav-next{right:5px}
}
@media(prefers-reduced-motion:reduce){
.gallery-page [data-anim]{opacity:1!important;animation:none!important}
.gallery-viewer,.gallery-viewer-img{animation:none!important}
}
`

/* ---------- Albums ---------- */
const ALBUMS = (() => {
  const groups: Record<string, { id: string; title: string; category: string; images: GalleryImage[] }> = {}
  IMAGES.forEach(img => {
    const title = img.event.trim()
    const key = `${img.cat}-${title.replace(/\s*-\s*/g, '-').toLowerCase()}`
    if (!groups[key]) groups[key] = { id: key, title, category: img.cat, images: [] }
    groups[key].images.push(img)
  })
  return Object.values(groups)
})()

export default function Gallery({ navigate }: Props) {
  const [filter, setFilter] = useState('All')
  const [activeAlbum, setActiveAlbum] = useState<string | null>(null)
  const [viewerIndex, setViewerIndex] = useState(0)
  const [slideDir, setSlideDir] = useState(1)
  const [openingAnim, setOpeningAnim] = useState(true)
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [loaded, setLoaded] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(sessionStorage.getItem('madha-gallery-loaded') || '{}') } catch { return {} }
  })
  const pageRef = useRef<HTMLDivElement>(null)

  const visibleAlbums = ALBUMS.filter(a => filter === 'All' || a.category === filter)
  const currentAlbum = ALBUMS.find(a => a.id === activeAlbum)
  const currentImages = currentAlbum?.images || []

  const openAlbum = (id: string) => {
    setActiveAlbum(id)
    setTimeout(() => document.querySelector('.album-photo-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
  }

  const openViewer = (index: number) => {
    setViewerIndex(index)
    setOpeningAnim(true)
    setSlideDir(1)
    setIsViewerOpen(true)
  }

  const goTo = (dir: 1 | -1) => {
    const total = currentImages.length
    if (!total) return
    setOpeningAnim(false)
    setSlideDir(dir)
    setViewerIndex(prev => (prev + dir + total) % total)
  }

  const markLoaded = (path: string) => {
    setLoaded(prev => {
      if (prev[path]) return prev
      const updated = { ...prev, [path]: true }
      try { sessionStorage.setItem('madha-gallery-loaded', JSON.stringify(updated)) } catch { /* storage unavailable */ }
      return updated
    })
  }

  /* Scroll animations: replay each time an item comes back into view */
  useEffect(() => {
    const root = pageRef.current
    if (!root || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
        const el = target as HTMLElement
        if (intersectionRatio >= 0.12) el.dataset.in = 'true'
        else if (!isIntersecting) delete el.dataset.in
      })
    }, { threshold: [0, 0.12] })

    const animate = (selector: string, type: (i: number) => string, delay: (i: number) => number) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.dataset.anim = type(i)
        el.style.animationDelay = `${delay(i)}s`
        observer.observe(el)
      })
    }
    const up = () => 'up'
    const side = (i: number) => (i % 2 === 0 ? 'left' : 'right')

    animate('.gallery-hero-content > *', up, i => i * 0.2)
    animate('.gallery-filter-btn', up, i => i * 0.1)
    animate('.album-heading > div > *, .album-total', up, i => i * 0.15)
    animate('.album-open-heading > *, .album-back-btn, .gallery-empty', up, i => i * 0.15)
    animate('.album-card, .album-photo-item', side, i => (i % 3) * 0.2)

    return () => observer.disconnect()
  }, [filter, activeAlbum])

  useEffect(() => {
    if (!isViewerOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [isViewerOpen])

  useEffect(() => {
    if (!isViewerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsViewerOpen(false)
      if (e.key === 'ArrowRight') goTo(1)
      if (e.key === 'ArrowLeft') goTo(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isViewerOpen, currentImages.length])

  return (
    <div className="gallery-page" ref={pageRef}>
      <style>{styles}</style>

      <section className="gallery-banner" data-header-theme="dark">
        <div className="gallery-hero-content">
          <span className="gallery-eyebrow">Campus Life</span>
          <h1>Life at<br /><span>Madha College</span></h1>
          <p>Discover the moments, memories and experiences that make our college community special.</p>
          <div className="gallery-hero-line" />
        </div>
      </section>

      <section className="gallery-category-section" data-header-theme="light">
        <div className="gallery-category-inner">
          {CATEGORIES.map(c => (
            <button
              key={c}
              type="button"
              className={`gallery-filter-btn ${filter === c ? 'active' : ''}`}
              onClick={() => { setFilter(c); setActiveAlbum(null) }}
              aria-pressed={filter === c}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {!activeAlbum && (
        <section className="album-collection" data-header-theme="light">
          <div className="album-collection-inner">
            <div className="album-heading">
              <div>
                <span className="album-heading-label">Moments & Memories</span>
                <h2>Explore Our Albums</h2>
                <p>Select an album to discover its photographs.</p>
              </div>
              <span className="album-total">{visibleAlbums.length} ALBUMS</span>
            </div>

            {visibleAlbums.length > 0 ? (
              <div className="album-editorial-grid">
                {visibleAlbums.map(album => (
                  <button
                    type="button"
                    key={album.id}
                    className="album-card"
                    onClick={() => openAlbum(album.id)}
                    aria-label={`Open ${album.title} album with ${album.images.length} photos`}
                  >
                    <div className="album-card-image">
                      <img src={album.images[0].id} alt={album.images[0].alt} loading="lazy" decoding="async" />
                      <span className="album-photo-count">{album.images.length} PHOTOS</span>
                    </div>
                    <div className="album-card-info">
                      <span className="album-card-category">{album.category}</span>
                      <span className="album-card-title">
                        {album.title}
                        <span className="album-card-arrow">→</span>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="gallery-empty">
                <h3>No albums available</h3>
                <p>There are no photographs in this category yet.</p>
              </div>
            )}
          </div>
        </section>
      )}

      {activeAlbum && currentAlbum && (
        <section className="album-photo-section" data-header-theme="light">
          <div className="album-photo-inner">
            <button type="button" className="album-back-btn" onClick={() => { setActiveAlbum(null); setIsViewerOpen(false) }}>
              ← Back to Albums
            </button>
            <div className="album-open-heading">
              <span>{currentAlbum.category} / CAMPUS LIFE</span>
              <h2>{currentAlbum.title}</h2>
              <p>{currentImages.length} photographs from this memorable occasion.</p>
            </div>
            <div className="album-photo-grid">
              {currentImages.map((img, index) => (
                <div
                  key={img.id}
                  className="album-photo-item"
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${img.alt}`}
                  onClick={() => openViewer(index)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      openViewer(index)
                    }
                  }}
                >
                  <img
                    src={img.id}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className={loaded[img.id] ? 'image-loaded' : 'image-loading'}
                    onLoad={() => markLoaded(img.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {isViewerOpen && currentImages[viewerIndex] && createPortal(
        <div className="gallery-viewer" onClick={() => setIsViewerOpen(false)} role="dialog" aria-modal="true" aria-label="Photo viewer">
          <button type="button" className="gallery-viewer-close" aria-label="Close viewer" onClick={e => { e.stopPropagation(); setIsViewerOpen(false) }}>✕</button>
          <button type="button" className="gallery-viewer-nav gallery-viewer-nav-prev" aria-label="Previous image" onClick={e => { e.stopPropagation(); goTo(-1) }}>‹</button>
          <div className="gallery-viewer-stage" onClick={e => e.stopPropagation()}>
            <img
              key={viewerIndex}
              className={`gallery-viewer-img ${openingAnim ? '' : slideDir === 1 ? 'gallery-viewer-img-next' : 'gallery-viewer-img-prev'}`}
              src={currentImages[viewerIndex].id}
              alt={currentImages[viewerIndex].alt}
              draggable={false}
            />
          </div>
          <button type="button" className="gallery-viewer-nav gallery-viewer-nav-next" aria-label="Next image" onClick={e => { e.stopPropagation(); goTo(1) }}>›</button>
          <div className="gallery-viewer-caption">{currentImages[viewerIndex].alt}</div>
          <div className="gallery-viewer-counter">
            {String(viewerIndex + 1).padStart(2, '0')} / {String(currentImages.length).padStart(2, '0')}
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
