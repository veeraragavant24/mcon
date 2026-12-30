import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { college } from "@/lib/content";
import type { Page } from "../App";

interface HeaderProps {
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
  { label: "Contact", href: "#contact", page: "contact" },
];

export default function Header({ navigate, onApplyNow }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [isDark, setIsDark] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [closedMenu, setClosedMenu] = useState<string | null>(null);

  const closeDrawer = () => {
    setDrawerOpen(false);
    setOpenSub(null);
  };

  // Match the header text colour to the section behind it
  useEffect(() => {
    const updateHeaderTheme = () => {
      const headerBottom =
        headerRef.current?.getBoundingClientRect().bottom ?? 104;
      let currentTheme = "dark";

      document
        .querySelectorAll<HTMLElement>("[data-header-theme]")
        .forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (
            rect.top <= headerBottom + 5 &&
            rect.bottom > headerBottom + 5
          ) {
            currentTheme = section.dataset.headerTheme || "dark";
          }
        });

      setIsDark(currentTheme === "dark");
    };

    updateHeaderTheme();
    window.addEventListener("scroll", updateHeaderTheme, { passive: true });
    window.addEventListener("resize", updateHeaderTheme);

    const observer = new MutationObserver(updateHeaderTheme);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", updateHeaderTheme);
      window.removeEventListener("resize", updateHeaderTheme);
      observer.disconnect();
    };
  }, []);

  // Lock page scroll while the drawer is open, and close it on Escape
  // or when the screen grows to the desktop layout
  useEffect(() => {
    if (!drawerOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleScreenChange = () => {
      if (desktop.matches) closeDrawer();
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };

    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", handleScreenChange);
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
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

  const textColour = isDark ? "text-white" : "text-navy";
  const mobileHover = isDark ? "hover:bg-white/10" : "hover:bg-navy/10";

  return (
    <>
      <style>{`
        .golden-ribbon {
          position: relative;
          width: 100%;
          max-width: 220px;
          height: 3px;
          margin: 8px auto 0;
          border-radius: 20px;
          background: linear-gradient(90deg, transparent, #a77b32, #ffe7a3, #d6b568, transparent);
        }

        .golden-star {
          position: absolute;
          left: 50%;
          top: 50%;
          color: #f1ca5c;
          font-size: clamp(18px, 4vw, 28px);
          line-height: 1;
          text-shadow: 0 0 5px #fff, 0 0 10px #eeb329, 0 0 20px #ac8b3e;
          transform: translate(-50%, -50%);
          animation: starRotate 3s linear infinite;
        }

        @keyframes starRotate {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .golden-star { animation: none; }
        }
      `}</style>

      <header
        ref={headerRef}
        className="fixed inset-x-0 top-10 z-50 bg-transparent transition-colors duration-500"
        data-theme={isDark ? "dark" : "light"}
      >
        <div className="container-x flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-4 lg:gap-3 xl:gap-4">
          {/* Logo and college name */}
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              navigate("home");
              closeDrawer();
            }}
            className="flex min-w-0 items-center gap-2 sm:gap-3"
            aria-label={`${college.name} home`}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-md ring-2 ring-gold/70 min-[360px]:h-12 min-[360px]:w-12 sm:h-16 sm:w-16 lg:h-12 lg:w-12 xl:h-14 xl:w-14 2xl:h-16 2xl:w-16">
              <img
                src="/logos/mdch-logo (1).png"
                alt=""
                className="h-full w-full scale-110 object-contain"
              />
            </div>

            <span className="min-w-0 leading-tight">
              <span
                className={`block font-display text-[17px] font-semibold leading-tight transition-colors duration-500 min-[360px]:text-lg min-[420px]:text-xl sm:whitespace-nowrap sm:text-[22px] md:text-[26px] lg:text-lg xl:text-[23px] 2xl:text-[28px] ${textColour}`}
              >
                Madha College of Nursing
              </span>
              <span className="golden-ribbon block" aria-hidden="true">
                <span className="golden-star">✦</span>
              </span>
            </span>
          </a>

          {/* Desktop navigation (1024px and up) */}
          <nav
            className="hidden shrink-0 items-center gap-3 lg:flex xl:gap-5 2xl:gap-7"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <div
                key={item.label}
                className="group relative"
                onMouseEnter={() => setClosedMenu(null)}
                onMouseLeave={() => setClosedMenu(null)}
              >
                <a
                  href={item.href}
                  onClick={(event) => {
                    setClosedMenu(null);
                    handleNavigation(event, item);
                  }}
                  className={`flex items-center gap-1 whitespace-nowrap py-2 text-[13px] font-medium transition-colors xl:text-sm duration-500 group-hover:text-gold ${textColour}`}
                  aria-haspopup={item.children ? "true" : undefined}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                  )}
                </a>

                {item.children && (
                  <div
                    className={`invisible absolute left-1/2 top-full z-10 w-56 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
                      closedMenu === item.label ? "!invisible !opacity-0" : ""
                    }`}
                  >
                    <ul className="overflow-hidden rounded-2xl border border-gold/25 bg-navy py-2 shadow-card">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            onClick={(event) => {
                              handleNavigation(event, child);
                              setClosedMenu(item.label);
                              event.currentTarget.blur();
                            }}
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

          {/* Apply Now and menu button */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onApplyNow}
              className="btn-gold hidden whitespace-nowrap !px-5 !py-2.5 md:inline-flex lg:!px-3.5 lg:!py-2 lg:!text-xs xl:!px-5 xl:!py-2.5 xl:!text-sm 2xl:!px-6"
            >
              Apply Now
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className={`rounded-full p-2.5 transition-all duration-500 lg:hidden ${textColour} ${mobileHover}`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile and tablet drawer */}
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
            <span className="font-display text-lg text-lavender">Menu</span>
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
                          setOpenSub(openSub === item.label ? null : item.label)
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