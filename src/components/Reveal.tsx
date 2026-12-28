import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { RevealVariant } from '@/hooks/useReveal';

const motionCss = `
:root { --mv-ease: cubic-bezier(.22, 1, .36, 1); --mv-time: 1.4s; }
main { overflow-x: clip; }
span.mv { display: inline-block; }

/* Scroll reveals */
.mv { opacity: 0; transition: opacity var(--mv-time) var(--mv-ease), transform var(--mv-time) var(--mv-ease), filter var(--mv-time) var(--mv-ease); }
.mv.mv-in { opacity: 1; transform: none; filter: none; transition-delay: var(--mv-delay); }
.mv-up { transform: translateY(40px); }
.mv-down { transform: translateY(-40px); }
.mv-zoom-in { transform: scale(.94); }
.mv-zoom-out { transform: scale(1.06); }
.mv-rotate { transform: translateY(32px) rotate(-2deg); }
.mv-flip { transform: perspective(900px) rotateX(18deg) translateY(28px); }
.mv-blur { filter: blur(10px); }

/* Slow glide from the left and right */
.mv-left, .mv-right { --mv-time: 1.8s; }
.mv-left { transform: translateX(-80px); }
.mv-right { transform: translateX(80px); }

/* Images: left-to-right wipe with a slight zoom */
.mv-in:is(.mv-left, .mv-right, .mv-clip, .mv-clip-side, .mv-zoom-in) img {
  animation: mv-wipe 1.5s var(--mv-ease) var(--mv-delay) backwards;
}
@keyframes mv-wipe { from { clip-path: inset(0 100% 0 0); scale: 1.08; } to { clip-path: inset(0); scale: 1; } }

/* Text blocks appear one item at a time */
.mv-in.flex-col > *, .mv-in .flex-col.gap-5 > * {
  animation: mv-rise 1.3s var(--mv-ease) backwards;
}

/* Feature boxes slide in from alternating sides */
.mv-in li { animation: mv-from-left 1.8s var(--mv-ease) backwards; }
.mv-in li:nth-child(even) { animation-name: mv-from-right; }

.mv-in .flex-col > :nth-child(2), .mv-in.flex-col > :nth-child(2), .mv-in li:nth-child(1) { animation-delay: .15s; }
.mv-in .flex-col > :nth-child(3), .mv-in.flex-col > :nth-child(3), .mv-in li:nth-child(2) { animation-delay: .3s; }
.mv-in .flex-col > :nth-child(4), .mv-in.flex-col > :nth-child(4), .mv-in li:nth-child(3) { animation-delay: .45s; }
.mv-in .flex-col > :nth-child(5), .mv-in.flex-col > :nth-child(5) { animation-delay: .6s; }

@keyframes mv-rise { from { opacity: 0; translate: 0 22px; } to { opacity: 1; translate: 0 0; } }
@keyframes mv-from-left { from { opacity: 0; translate: -60px 0; } }
@keyframes mv-from-right { from { opacity: 0; translate: 60px 0; } }

/* Cards: 5px lift, gold border, blue depth and glow */
.mv > :is(article, a, figure, .group):not(.relative.group) { transition: all .3s var(--mv-ease); }
.mv > :is(article, a, figure):hover, .mv > .group.rounded-3xl:hover {
  transform: translateY(-5px); translate: none;
  border-color: #D6B568;
  box-shadow: 0 22px 45px rgba(6, 61, 172, .18), 0 0 24px rgba(13, 76, 192, .16);
}
.group svg { transition: transform .3s var(--mv-ease); }
.group:hover > span > svg { transform: rotate(6deg) scale(1.08); }

/* Image hover zoom */
.mv img { transition: transform .6s var(--mv-ease); }
.mv:hover img { transform: scale(1.04); }
.mv:has(> img) { overflow: hidden; border-radius: 1.5rem; }

/* Buttons */
:is(.btn-navy, .btn-gold, .btn-outline-light) { transition: all .3s var(--mv-ease); }
:is(.btn-navy, .btn-gold, .btn-outline-light):hover { transform: translateY(-3px); border-color: #D6B568; box-shadow: 0 12px 28px rgba(214, 181, 104, .35); }
:is(.btn-navy, .btn-gold, .btn-outline-light):active { transform: translateY(1px) scale(.98); }
:is(a, button) svg:last-child { transition: transform .3s var(--mv-ease); }
:is(a, button):hover > svg.lucide-arrow-right { transform: translateX(4px); }

/* Slow blue and gold background glows */
section [class*="blur-3xl"] { animation: mv-float 12s ease-in-out infinite alternate; }
@keyframes mv-float { to { translate: 24px -20px; scale: 1.08; } }

/* Shorter side movement on phones */
@media (max-width: 640px) {
  .mv-left { transform: translateX(-40px); }
  .mv-right { transform: translateX(40px); }
}

@media (prefers-reduced-motion: reduce) {
  .mv { opacity: 1; transform: none; filter: none; transition: none; }
  .mv *, section [class*="blur-3xl"] { animation: none !important; transition: none !important; }
}
`;

// add the styles to the page once
if (typeof document !== 'undefined') {
  let tag = document.getElementById('mv-motion');
  if (!tag) {
    tag = document.createElement('style');
    tag.id = 'mv-motion';
    document.head.appendChild(tag);
  }
  tag.textContent = motionCss;
}

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  threshold?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li' | 'span' | 'h2' | 'p' | 'figure';
}

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  threshold = 0.15,
  className = '',
  as = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const Tag = as as 'div';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= threshold) setShown(true);
        // reset only once fully off screen, so it can replay without flicker
        else if (!entry.isIntersecting) setShown(false);
      },
      { threshold: [0, threshold] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      className={`mv mv-${variant} ${shown ? 'mv-in' : ''} ${className}`}
      style={{ '--mv-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}