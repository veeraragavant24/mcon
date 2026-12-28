import { ReactNode } from 'react';
import Reveal from '@/components/Reveal';

export function SectionHeading({
  label,
  title,
  description,
  dark = false,
  align = 'center',
}: {
  label: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  align?: 'center' | 'left';
}) {
  const alignCls = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  return (
    <Reveal variant="up" className={`flex max-w-2xl flex-col gap-4 ${alignCls}`}>
      <p className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep ${dark ? '!text-gold' : ''}`}>
        <span className="h-px w-8 bg-gold" aria-hidden />
        {label}
        {align === 'center' && <span className="h-px w-8 bg-gold" aria-hidden />}
      </p>
      <h2 className={`font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.6rem] ${dark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-base leading-relaxed ${dark ? 'text-lavender/75' : 'text-navy/70'}`}>{description}</p>
      )}
    </Reveal>
  );
}
