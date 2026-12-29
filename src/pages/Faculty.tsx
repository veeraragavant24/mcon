
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const facultyMembers = [
  {
    name: "Dr. B. Tamilarasi",
    designation: "Principal",
    department: "Administration",
    qualification: "M.Sc Nursing, M.Phil, Ph.D",
    experience: "28+ Years",
    initials: "BT",
    image: "/faculty/tamilarasi.jpg",
  },
  {
    name: "Dr. Kanimozhi",
    designation: "Vice Principal & HOD",
    department: "Medical Surgical Nursing",
    qualification: "Faculty Qualification",
    experience: "Faculty Member",
    initials: "DK",
    image: "/faculty/kanimozhi.jpg",
  },
  {
    name: "Ms. Reheetha Jeslin A",
    designation: "Head of the Department",
    department: "Pediatric Nursing",
    qualification: "Faculty Qualification",
    experience: "Faculty Member",
    initials: "RJ",
    image: "/faculty/reheetha-jeslin.jpg",
  },
  {
    name: "Ms. Kanchana S",
    designation: "Head of the Department",
    department: "Community Health Nursing",
    qualification: "Faculty Qualification",
    experience: "Faculty Member",
    initials: "KS",
    image: "/faculty/kanchana.jpg",
  },
  {
    name: "Ms. Jessy Rani P",
    designation: "Head of the Department",
    department: "Obstetrics & Gynecological Nursing",
    qualification: "Faculty Qualification",
    experience: "Faculty Member",
    initials: "JR",
    image: "/faculty/jessy-rani.jpg",
  },
  {
    name: "Dr. Saranya P",
    designation: "Head of the Department",
    department: "Psychiatric Nursing",
    qualification: "Faculty Qualification",
    experience: "Faculty Member",
    initials: "DS",
    image: "/faculty/saranya.jpg",
  },
  {
    name: "Ms. Catherine Baby Suhasini H",
    designation: "Head of the Department",
    department: "Research & Development",
    qualification: "Faculty Qualification",
    experience: "Faculty Member",
    initials: "CB",
    image: "/faculty/catherine.jpg",
  },
];

export default function Faculty() {
  const [selectedFaculty, setSelectedFaculty] =
    useState<(typeof facultyMembers)[number] | null>(null);

  // SCROLL REVEAL ANIMATION
  useEffect(() => {
    const cards = document.querySelectorAll(".faculty-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  // CLOSE POPUP USING ESCAPE KEY
  useEffect(() => {
    if (!selectedFaculty) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedFaculty(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedFaculty]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F7FC] text-[#071A36]">

      <style>{`
        /* =====================================
           FACULTY CARD REVEAL
        ===================================== */

        .faculty-reveal {
          opacity: 0;
          transition:
            opacity 0.9s ease,
            transform 1s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform, opacity;
        }

        /* LEFT TO RIGHT */

        .faculty-from-left {
          transform: translateX(-85px);
        }

        /* RIGHT TO LEFT */

        .faculty-from-right {
          transform: translateX(85px);
        }

        /* SETTLE INTO POSITION */

        .faculty-reveal.is-visible {
          opacity: 1;
          transform: translateX(0);
        }

        /* STAGGERED REVEAL */

        .faculty-reveal:nth-child(1) {
          transition-delay: 0.05s;
        }

        .faculty-reveal:nth-child(2) {
          transition-delay: 0.15s;
        }

        .faculty-reveal:nth-child(3) {
          transition-delay: 0.25s;
        }

        .faculty-reveal:nth-child(4) {
          transition-delay: 0.35s;
        }

        .faculty-reveal:nth-child(5) {
          transition-delay: 0.10s;
        }

        .faculty-reveal:nth-child(6) {
          transition-delay: 0.20s;
        }

        .faculty-reveal:nth-child(7) {
          transition-delay: 0.30s;
        }

        /* =====================================
           IMAGE ANIMATION
        ===================================== */

        .faculty-image {
          transform: scale(1.12);
          transition: transform 1.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .faculty-reveal.is-visible .faculty-image {
          transform: scale(1);
        }

        .faculty-card:hover .faculty-image {
          transform: scale(1.07);
        }

        /* =====================================
           CONTENT FADE UP
        ===================================== */

        .faculty-content {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.8s ease,
            transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
          transition-delay: 0.25s;
        }

        .faculty-reveal.is-visible .faculty-content {
          opacity: 1;
          transform: translateY(0);
        }

        /* =====================================
           REDUCED MOTION
        ===================================== */

        @media (prefers-reduced-motion: reduce) {
          .faculty-reveal,
          .faculty-content,
          .faculty-image {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="bg-[#063DAC] pt-20">
        <div className="container-x mx-auto px-5 py-14 sm:py-16 lg:px-10">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D6B568]">
              Madha College of Nursing
            </p>

            <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">
              Meet Our Faculty
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100/75 sm:text-base">
              Experienced educators and dedicated professionals inspiring
              excellence in nursing education and compassionate patient care.
            </p>

            <div className="mt-6 h-1 w-16 rounded-full bg-[#D6B568]" />
          </div>
        </div>
      </section>

      {/* =====================================
          FACULTY DIRECTORY
      ===================================== */}

      <section
        id="faculty-directory"
        className="bg-[#F5F7FC] py-12 sm:py-16"
      >
        <div className="container-x mx-auto px-5 lg:px-10">

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {facultyMembers.map((faculty, index) => (
              <article
                key={faculty.name}
                className={`faculty-reveal ${
                  index % 2 === 0
                    ? "faculty-from-left"
                    : "faculty-from-right"
                }`}
              >
                <div className="faculty-card h-full overflow-hidden rounded-xl border border-[#E5DFC9] bg-white shadow-[0_5px_20px_rgba(7,26,54,0.04)] transition-shadow duration-500 hover:shadow-[0_15px_35px_rgba(7,26,54,0.12)]">

                  {/* CARD IMAGE */}

                  <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF1FF] to-[#DCE8FF]">

                    {/* INITIALS FALLBACK */}

                    <span className="text-5xl font-bold text-[#0D4CC0]">
                      {faculty.initials}
                    </span>

                    {/* FACULTY PHOTO */}

                    <img
                      src={faculty.image}
                      alt={faculty.name}
                      className="faculty-image absolute inset-0 h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    {/* CATEGORY LABEL */}

                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0D4CC0] shadow-sm">
                      {faculty.department === "Administration"
                        ? "Leadership"
                        : "Faculty"}
                    </span>
                  </div>

                  {/* CARD CONTENT */}

                  <div className="faculty-content flex min-h-[180px] flex-col items-center p-5 text-center">

                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0D4CC0]">
                      {faculty.department}
                    </p>

                    <h3 className="mt-2 min-h-[42px] text-lg font-bold leading-snug text-[#071A36]">
                      {faculty.name}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-[#9A7937]">
                      {faculty.designation}
                    </p>

                    <div className="mt-2 min-h-[38px] text-xs leading-5 text-slate-500">
                      {faculty.qualification}
                    </div>

                    {/* VIEW PROFILE */}

                    <button
                      type="button"
                      onClick={() => setSelectedFaculty(faculty)}
                      className="mt-auto flex w-full items-center justify-center gap-2 rounded-md bg-[#0D4CC0] px-4 py-3 text-xs font-bold text-white transition-all duration-300 hover:bg-[#071A36] hover:shadow-lg"
                    >
                      View Profile
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          FACULTY PROFILE POPUP
      ===================================== */}

      {selectedFaculty && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071A36]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedFaculty(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedFaculty.name} profile`}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:flex-row"
          >

            {/* LEFT SIDE - IMAGE */}

            <div className="relative min-h-[250px] shrink-0 bg-[#EAF1FF] sm:min-h-[430px] sm:w-[38%]">

              <div className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-[#0D4CC0]">
                {selectedFaculty.initials}
              </div>

              <img
                src={selectedFaculty.image}
                alt={selectedFaculty.name}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            {/* RIGHT SIDE - DETAILS */}

            <div className="relative flex flex-1 flex-col justify-center p-6 sm:p-8">

              <button
                type="button"
                aria-label="Close profile"
                onClick={() => setSelectedFaculty(null)}
                className="absolute right-4 top-4 rounded-full bg-[#F0F5FF] p-2 text-[#071A36] transition-colors hover:bg-[#0D4CC0] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D4CC0]">
                Faculty Profile
              </p>

              <h2 className="mt-3 pr-7 text-2xl font-bold leading-snug text-[#071A36]">
                {selectedFaculty.name}
              </h2>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {selectedFaculty.designation}
              </p>

              <div className="my-6 h-1 w-12 rounded-full bg-[#D6B568]" />

              <div className="space-y-5">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#0D4CC0]">
                    Department
                  </p>

                  <p className="mt-1 text-sm font-semibold leading-6 text-[#071A36]">
                    {selectedFaculty.department}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#0D4CC0]">
                    Educational Qualification
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {selectedFaculty.qualification}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#0D4CC0]">
                    Professional Experience
                  </p>

                  <p className="mt-1 text-sm text-slate-600">
                    {selectedFaculty.experience}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
                className="mt-7 rounded-lg bg-[#0D4CC0] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#071A36]"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
