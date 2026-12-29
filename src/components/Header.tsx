
import { useEffect, useState, type MouseEvent } from "react";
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
      { label: "Faculty", href: "#faculty", page: "faculty" },
    ],
  },
  { label: "Academics", href: "#academics", page: "courses" },
  { label: "Departments", href: "#departments", page: "departments" },
  { label: "Campus Life", href: "#gallery", page: "gallery" },
  { label: "Facilities", href: "#facilities", page: "facilities" },
  
  { label: "Contact", href: "#contact", page: "contact" },
];

export default function Header({ navigate, onApplyNow }: HeaderProps) {
  const [isDark, setIsDark] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [closedMenu, setClosedMenu] = useState<string | null>(null);

  // Automatically detect background sections
  useEffect(() => {
    const updateHeaderTheme = () => {
      const header = document.querySelector("header");
      const headerHeight = header?.getBoundingClientRect().height ?? 90;
      let currentTheme = "dark";

      document
        .querySelectorAll<HTMLElement>("[data-header-theme]")
        .forEach((section) => {
          const rect = section.getBoundingClientRect();

          if (
            rect.top <= headerHeight + 5 &&
            rect.bottom > headerHeight + 5
          ) {
            currentTheme = section.dataset.headerTheme || "dark";
          }
        });

      setIsDark(currentTheme === "dark");
    };

    updateHeaderTheme();

    window.addEventListener("scroll", updateHeaderTheme, {
      passive: true,
    });

    window.addEventListener("resize", updateHeaderTheme);

    const observer = new MutationObserver(updateHeaderTheme);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.removeEventListener("scroll", updateHeaderTheme);
      window.removeEventListener("resize", updateHeaderTheme);
      observer.disconnect();
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    setOpenSub(null);
  };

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
      {/* =========================================
          GOLDEN RIBBON ANIMATION CSS
      ========================================= */}
      <style>{`
        .golden-ribbon {
  position: relative;
  width: 220px;
  height: 4px;
  margin-top: 9px;
  transform: translateX(20px);
  border-radius: 20px;
  background: linear-gradient(
    90deg,
    transparent,
    #a77b32,
    #ffe7a3,
    #d6b568,
    transparent
  );
  box-shadow: none;
}



        .golden-star {
          position: absolute;
          left: 50%;
          top: 50%;
          z-index: 2;
          color: #f1ca5c;
          font-size: 28px;
          line-height: 1;
          text-shadow:
            0 0 5px #fff,
            0 0 10px #eeb329,
            0 0 20px #ac8b3e;
          transform: translate(-50%, -50%);
          animation: starRotate 3s linear infinite;
        }

        @keyframes ribbonShine {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(235%);
          }
        }

        @keyframes starRotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ribbon-shine,
          .golden-star {
            animation: none;
          }
        }
      `}</style>

      {/* HEADER */}
      <header
        className="fixed inset-x-0 top-0 z-50 bg-transparent transition-colors duration-500 md:top-10"
        data-theme={isDark ? "dark" : "light"}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">

          {/* College Logo and Name */}
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              navigate("home");
              closeDrawer();
            }}
            className="flex min-w-0 items-center gap-3"
            aria-label={`${college.name} home`}
          >
            {/* College Logo */}
<div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-md ring-2 ring-gold/70">
  <img
    src="/logos/mdch-logo (1).png"
    alt="Madha College of Nursing Logo"
    className="h-full w-full scale-110 object-contain"
  />
</div>

            {/* College Name + Animated Ribbon */}
            <span className="min-w-0 leading-tight">
              <span
                className={`block truncate font-display text-lg font-semibold tracking-wide transition-colors duration-500 sm:text-xl lg:text-2xl ${textColour}`}
              >
                Madha College of Nursing
              </span>

              <div className="golden-ribbon">
                <span className="ribbon-shine" />
                <span className="golden-star">✦</span>
              </div>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-7 lg:flex xl:gap-9"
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
                  className={`flex items-center gap-1 py-2 text-sm font-medium tracking-wide transition-colors duration-500 group-hover:text-gold ${textColour}`}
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
                      closedMenu === item.label
                        ? "!invisible !opacity-0"
                        : ""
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

          {/* Apply Now and Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onApplyNow}
              className="btn-gold hidden !px-6 !py-2.5 lg:inline-flex"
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

      {/* MOBILE / TABLET DRAWER */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          drawerOpen ? "" : "pointer-events-none"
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
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-gradient-to-b from-navy via-royal-deep to-navy-deep shadow-2xl transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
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
            className="flex-1 overflow-y-auto px-6 py-6"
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
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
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

          <div className="space-y-3 border-t border-white/10 px-6 py-6">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onApplyNow();
              }}
              className="btn-gold w-full"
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
