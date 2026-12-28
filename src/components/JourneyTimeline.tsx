import { useEffect, useRef } from "react";
import type { ElementType } from "react";

interface Item {
  year: string;
  title: string;
  description: string;
  icon: ElementType;
}

const styles = `
.jt{position:relative;max-width:860px;margin:55px auto 0;overflow-x:clip}
.jt::before{content:'';position:absolute;top:0;bottom:0;left:50%;width:2px;margin-left:-1px;background:rgba(214,181,104,.4)}
.jt-row{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 40px minmax(0,1fr);column-gap:36px;align-items:center;margin-bottom:32px}

/* the slot stays still, the card inside it moves */
.jt-slot{grid-row:1;display:flex}
.jt-slot.left{grid-column:1;justify-content:flex-end}
.jt-slot.right{grid-column:3;justify-content:flex-start}

.jt-card{position:relative;width:100%;max-width:310px;padding:15px 18px;border:1px solid rgba(214,181,104,.5);border-radius:12px;background:#fff;opacity:0;transition:transform 1.4s cubic-bezier(.22,1,.36,1) var(--d,0s),opacity 1s ease var(--d,0s)}
.left .jt-card{transform:translateX(-120px)}
.right .jt-card{transform:translateX(120px)}
.jt-slot.jt-in .jt-card{opacity:1;transform:translateX(0)}

/* line from card to dot */
.jt-card::after{content:'';position:absolute;top:50%;width:36px;height:2px;margin-top:-1px;background:#D6B568;transform:scaleX(0);transition:transform .4s ease}
.left .jt-card::after{left:100%;transform-origin:left}
.right .jt-card::after{right:100%;transform-origin:right}
.jt-slot.jt-in .jt-card::after{transform:scaleX(1);transition-delay:calc(var(--d,0s) + .9s)}

.jt-dot{grid-column:2;grid-row:1;z-index:2;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;background:#D6B568;color:#071A36;transition:box-shadow .6s ease,transform .6s ease}
.jt-row:has(.jt-in) .jt-dot{transform:scale(1.08);box-shadow:0 0 0 5px rgba(214,181,104,.35),0 0 26px rgba(214,181,104,.7)}
.jt-year{color:#98702c;font-size:12px;font-weight:800}
.jt-card h3{margin:4px 0;color:#172554;font-size:19px;line-height:1.25}
.about-page .jt-card p{margin:0;color:#526078;font-size:13px;line-height:1.6}

@media(max-width:768px){
.jt-row{grid-template-columns:minmax(0,1fr);row-gap:22px;justify-items:center}
.jt-slot.left,.jt-dot,.jt-slot.right{grid-column:1}
.jt-slot.left{grid-row:1;width:100%;justify-content:center}
.jt-dot{grid-row:2}
.jt-slot.right{grid-row:3;width:100%;justify-content:center}
.left .jt-card{transform:translateX(-60px)}
.right .jt-card{transform:translateX(60px)}
.jt-card::after{top:auto;width:2px;height:22px;margin:0 0 0 -1px}
.left .jt-card::after{left:50%;top:100%;transform-origin:top;transform:scaleY(0)}
.right .jt-card::after{right:auto;left:50%;bottom:100%;transform-origin:bottom;transform:scaleY(0)}
.jt-slot.jt-in .jt-card::after{transform:scale(1)}
}
`;

export default function JourneyTimeline({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slots = Array.from(ref.current?.querySelectorAll<HTMLElement>(".jt-slot") ?? []);

    const observer = new IntersectionObserver(
      (entries) => {
        // cards that appear together play one after another, top to bottom
        entries
          .filter((e) => e.intersectionRatio >= 0.3 && !e.target.classList.contains("jt-in"))
          .sort((a, b) => slots.indexOf(a.target as HTMLElement) - slots.indexOf(b.target as HTMLElement))
          .forEach((e, order) => {
            const slot = e.target as HTMLElement;
            slot.style.setProperty("--d", `${order * 1.2}s`);
            slot.classList.add("jt-in");
          });

        // reset once fully off screen, so it replays
        entries
          .filter((e) => !e.isIntersecting)
          .forEach((e) => e.target.classList.remove("jt-in"));
      },
      { threshold: [0, 0.3] }
    );

    slots.forEach((slot) => observer.observe(slot));
    return () => observer.disconnect();
  }, [items]);

  const slot = (item: Item, side: "left" | "right") => (
    <div className={`jt-slot ${side}`}>
      <article className="jt-card">
        <span className="jt-year">{item.year}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </article>
    </div>
  );

  return (
    <div className="jt" ref={ref}>
      <style>{styles}</style>
      {items.map((first, i) => {
        if (i % 2 !== 0) return null;
        const Icon = first.icon;
        const second = items[i + 1];
        return (
          <div className="jt-row" key={first.title}>
            {slot(first, "left")}
            <div className="jt-dot"><Icon size={16} /></div>
            {second && slot(second, "right")}
          </div>
        );
      })}
    </div>
  );
}