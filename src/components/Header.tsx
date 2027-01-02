
import { useEffect, useState, type MouseEvent } from "react";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { college } from "@/lib/content";
import type { Page } from "../App";

interface HeaderProps {
  currentPage: Page;
  navigate: (page: Page) => void;
  onApplyNow: () => void;
}

interface NavChild {
  label: string;
  href: string;
  page?: Page;
}

interface NavItem extends NavChild {
  children?: NavChild[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "#home", page: "home" },
  {
    label: "About",
    href: "#about",
    children: [
      { label: "About Us", href: "#about", page: "about" },
      { label: "Management", href: "#management", page: "management" },
      { label: "Principal", href: "#principal", page: "principal" },
    ],
  },
  { label: "Academics", href: "#academics", page: "courses" },
  { label: "Departments", href: "#departments", page: "departments" },
  { label: "Campus Life", href: "#gallery", page: "gallery" },
  { label: "Facilities", href: "#facilities", page: "facilities" },
  { label: "Alumni", href: "#alumni", page: "alumni" },
];

export default function Header({
  currentPage,
  navigate,
  onApplyNow,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  const closeDrawer = () => {
    setDrawerOpen(false);
    setOpenSub(null);
  };

  useEffect(() => {
    if (!drawerOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");

    const handleScreenChange = () => {
      if (desktop.matches) closeDrawer();
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    desktop.addEventListener("change", handleScreenChange);
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", handleScreenChange);
      window.removeEventListener("keydown", handleKey);
    };
  }, [drawerOpen]);

  const handleNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    item: NavItem | NavChild
  ) => {
    if (item.page) {
      event.preventDefault();
      navigate(item.page);
    }

    closeDrawer();
  };

  return (
    <>
      <style>{`
        .header-luxury-bg {
          isolation: isolate;
          background:
            radial-gradient(
              ellipse at 48% 0%,
              rgba(13, 76, 192, 0.75),
              transparent 55%
            ),
            linear-gradient(
              115deg,
              #071a36 0%,
              #063dac 42%,
              #0b48ad 65%,
              #071a36 100%
            );
          box-shadow: 0 8px 24px rgba(7, 26, 54, 0.3);
          overflow: visible;
        }

        .header-luxury-bg::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background: repeating-linear-gradient(
            145deg,
            transparent 0%,
            transparent 42%,
            rgba(30, 100, 220, 0.16) 43%,
            rgba(30, 100, 220, 0.08) 51%,
            transparent 52%,
            transparent 65%
          );
        }

        .premium-divider {
          position: relative;
          width: clamp(125px, 14vw, 200px);
          height: 5px;
          margin: 12px auto 0;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            #6b4a00 0%,
            #b8860b 10%,
            #ffd54f 25%,
            #fff3b0 50%,
            #ffd54f 75%,
            #b8860b 90%,
            #6b4a00 100%
          );
          box-shadow:
            0 1px 0 rgba(255,255,255,.7) inset,
            0 -1px 0 rgba(0,0,0,.25) inset,
            0 0 10px rgba(255,215,0,.45),
            0 0 20px rgba(255,215,0,.25);
          overflow: visible;
        }

        .premium-divider::before {
          content: "";
          position: absolute;
          top: 0;
          left: -60%;
          width: 30%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.9),
            transparent
          );
          transform: skewX(-25deg);
          animation: goldShine 3.5s infinite;
        }

        .premium-divider::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 15px;
          height: 15px;
          transform: translate(-50%,-50%) rotate(45deg);
          background: linear-gradient(
            135deg,
            #fff9d6,
            #ffd54f,
            #b8860b
          );
          border: 1px solid rgba(255,255,255,.7);
          box-shadow:
            0 0 8px rgba(255,215,0,.8),
            0 0 16px rgba(255,215,0,.45);
        }

        @keyframes goldShine {
          from { left: -50%; }
          to { left: 113%; }
        }

        .premium-divider::before {
          animation-name: goldShineMobile;
        }

        @keyframes goldShineMobile {
          from { left: -20%; }
          to { left: 90%; }
        }

        @media (min-width: 640px) {
          .premium-divider::before {
            animation-name: goldShineTablet;
          }
        }

        @keyframes goldShineTablet {
          from { left: -30%; }
          to { left: 108%; }
        }

        @media (min-width: 1024px) {
          .premium-divider::before {
            animation-name: goldShineLaptop;
          }
        }

        @keyframes goldShineLaptop {
          from { left: -20%; }
          to { left: 80%; }
        }

        @media (min-width: 1280px) {
          .premium-divider::before {
            animation-name: goldShineDesktop;
          }
        }

        @keyframes goldShineDesktop {
          from { left: -50%; }
          to { left: 100%; }
        }

        @media (min-width: 1536px) {
          .premium-divider::before {
            animation-name: goldShineLarge;
          }
        }

        @keyframes goldShineLarge {
          from { left: -50%; }
          to { left: 113%; }
        }

        .nav-link {
          position: relative;
        }

        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 2px;
          width: 0;
          height: 2px;
          border-radius: 10px;
          background: #d6b568;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after,
        .nav-link:focus-visible::after {
          width: 100%;
        }

        @media (prefers-reduced-motion: reduce) {
          .golden-star {
            animation: none;
          }

          .nav-link::after {
            transition: none;
          }

          .premium-divider::before {
            animation: none;
          }
        }
      `}</style>

      {/* Main Header */}

      <header className="header-luxury-bg fixed inset-x-0 top-10 z-50 w-full transition-all duration-500">
        <div className="container-x mx-auto flex h-16 w-full items-center justify-between gap-2 px-3 sm:h-20 sm:gap-4 sm:px-5 lg:!max-w-[1600px] lg:gap-5 lg:px-8 xl:gap-6 xl:px-10 2xl:px-12">

          {/* College Logo and Title */}

          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              navigate("home");
              closeDrawer();
            }}
            className="flex min-w-0 shrink items-center gap-2 sm:gap-3 lg:gap-3 xl:gap-4"
            aria-label={`${college.name} home`}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-md ring-2 ring-gold/70 min-[360px]:h-12 min-[360px]:w-12 sm:h-16 sm:w-16 lg:h-14 lg:w-14 xl:h-16 xl:w-16">
              <img
                src="/logos/mdch-logo (1).png"
                alt="Madha College of Nursing logo"
                className="h-full w-full scale-110 object-contain"
              />
            </div>

            <span className="min-w-0 leading-tight">
              <span className="block whitespace-nowrap font-display text-[11px] font-semibold uppercase leading-tight text-white min-[360px]:text-[13px] min-[420px]:text-[15px] sm:text-[20px] md:text-[23px] lg:text-[19px] xl:text-[21px] 2xl:text-[25px]">
                Madha College of Nursing
              </span>

              <span
                className="premium-divider block"
                aria-hidden="true"
              />
            </span>
          </a>

          {/* Desktop Navigation */}

          <nav
            className="ml-auto hidden shrink-0 items-center gap-2 lg:ml-auto lg:gap-4 xl:gap-5 2xl:gap-7 lg:flex"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <div key={item.label} className="group relative">
                <a
                  href={item.href}
                  onClick={(event) => handleNavigation(event, item)}
                  className="nav-link flex items-center gap-1 whitespace-nowrap py-2 text-[10px] font-medium text-white transition-colors duration-300 hover:text-gold xl:text-sm"
                  aria-haspopup={item.children ? "true" : undefined}
                >
                  {item.label}

                  {item.children && (
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                  )}
                </a>

                {item.children && (
                  <div className="invisible absolute left-1/2 top-full z-10 w-56 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="overflow-hidden rounded-2xl border border-gold/25 bg-navy py-2 shadow-card">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            onClick={(event) => handleNavigation(event, child)}
                            className="block px-5 py-2.5 text-sm text-lavender transition-colors hover:bg-royal/40 hover:text-gold"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Apply Now and Mobile Menu */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:ml-5 xl:ml-6">
            <button
              type="button"
              onClick={onApplyNow}
              className="btn-gold hidden whitespace-nowrap !px-3 !py-2 text-xs md:inline-flex lg:!px-4 lg:!py-2.5 lg:!text-sm xl:!px-5 2xl:!px-6"
            >
              Apply Now
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="rounded-full p-2.5 text-white transition-all duration-300 hover:bg-white/10 lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile and Tablet Navigation Drawer */}

      <div
        className={`fixed inset-0 z-[60] transition-[visibility] duration-300 lg:hidden ${
          drawerOpen ? "visible" : "invisible"
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          className={`absolute inset-0 bg-navy-deep/70 backdrop-blur-sm transition-opacity duration-300 ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeDrawer}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={`absolute right-0 top-0 flex h-[100dvh] w-[86%] max-w-sm flex-col bg-gradient-to-b from-navy via-royal-deep to-navy-deep shadow-2xl transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 sm:px-6 sm:py-5">
            <span className="font-display text-lg text-lavender">
              Menu
            </span>

            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              className="rounded-full p-2 text-lavender transition-colors hover:bg-white/10"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-6"
            aria-label="Mobile"
          >
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSub(
                            openSub === item.label ? null : item.label
                          )
                        }
                        aria-expanded={openSub === item.label}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-lavender transition-colors hover:bg-white/10 hover:text-gold"
                      >
                        {item.label}

                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            openSub === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-300 ${
                          openSub === item.label
                            ? "visible grid-rows-[1fr] opacity-100"
                            : "invisible grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <ul className="overflow-hidden">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <a
                                href={child.href}
                                onClick={(event) =>
                                  handleNavigation(event, child)
                                }
                                className="block rounded-lg px-8 py-2.5 text-sm text-lavender/80 transition-colors hover:text-gold"
                              >
                                {child.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      onClick={(event) => handleNavigation(event, item)}
                      className="block rounded-xl px-4 py-3 text-base font-medium text-lavender transition-colors hover:bg-white/10 hover:text-gold"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-2 border-t border-white/10 px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:space-y-3 sm:px-6">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onApplyNow();
              }}
              className="btn-gold w-full justify-center"
            >
              Apply Now
            </button>

            <a
              href={college.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-lavender transition-colors hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
              {college.phone}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
