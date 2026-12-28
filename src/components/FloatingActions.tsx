
import { ReactNode } from 'react';

interface Action {
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
}

export default function FloatingActions({ actions }: { actions: Action[] }) {
  const contactActions = actions.filter(
    (action) => action.label.toLowerCase() !== 'apply now'
  );

  return (
    <div className="fixed left-0 right-0 top-0 z-[60] h-10 w-full bg-[#063DAC] shadow-md">
      <div className="flex h-full w-full items-center justify-end px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex items-center gap-16">
          {contactActions.map((a) => (
            <a
              key={a.label}
              href={a.href}
              aria-label={a.label}
              {...(a.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-semibold text-white transition-colors hover:text-[#F0DDAA]"
            >
              <span className="text-[#F0DDAA]">{a.icon}</span>
              {a.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
