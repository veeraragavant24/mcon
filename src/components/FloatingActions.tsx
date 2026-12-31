
import type { ReactNode } from 'react';

interface Action {
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
}

export default function FloatingActions({
  actions,
}: {
  actions: Action[];
}) {
  const contactActions = actions.filter(
    (action) => action.label.toLowerCase() !== 'apply now'
  );

  return (
    <div
      className="
        fixed top-0 left-0 right-0 z-[110]
        w-full min-h-10
        bg-gradient-to-r from-[#071A36] via-[#0B2F69] to-[#071A36]
        border-b border-[#D6B568]/40
        shadow-md
      "
    >
      <div className="mx-auto flex min-h-10 w-full max-w-[1600px] items-center justify-center px-2 sm:justify-end sm:px-5 md:px-8 lg:px-12 xl:px-16">
        <div className="flex w-full items-center justify-center gap-7 sm:w-auto sm:justify-end sm:gap-4 md:gap-6 lg:gap-8 xl:gap-10">

          {contactActions.map((a) => (
            <a
              key={a.label}
              href={a.href}
              aria-label={a.label}
              title={a.label}
              {...(a.external
                ? {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  }
                : {})}
              className="
                flex min-w-0 shrink-0 items-center justify-center
                gap-1 whitespace-nowrap
                text-[10px] font-semibold text-[#F0DDAA]
                transition-colors duration-300
                hover:text-white
                sm:gap-1.5 sm:text-xs
                md:gap-2
              "
            >
              <span className="flex shrink-0 items-center justify-center text-[#D6B568] [&>svg]:h-4 [&>svg]:w-4 sm:[&>svg]:h-[18px] sm:[&>svg]:w-[18px]">
                {a.icon}
              </span>

              <span className="max-[380px]:hidden">
                {a.label}
              </span>
            </a>
          ))}

        </div>
      </div>
    </div>
  );
}
