import Reveal from '@/components/Reveal';

const ALUMNI = [
  {
    name: 'Muthamil Selvam M',
    initials: 'PV',
    course: 'B.Sc. Nursing',
    batch: '2017',
    workplace: 'AIIMS, Delhi',
    quote:
      'My college was not just a place where I earned my B.Sc. Nursing degree; it was where I discovered my strength, confidence, and passion for caring. The guidance of my faculty, clinical exposure, and supportive learning environment shaped me both personally and professionally. I will always be proud to be an alumnus of my college.',
  },
  {
    name: 'Hari Gobu H',
    initials: 'AK',
    course: 'M.Sc. Nursing',
    batch: '2010',
    workplace: 'Government Medical College & Hospital, Chandigarh',
    quote:
      'From classrooms to clinical practice, every experience during my M.Sc. Nursing journey contributed to who I am today. The experiences I gained here continue to guide me in my professional journey. Forever grateful for the foundation my institution gave me.',
  },
  {
    name: 'Kanimozhi T',
    initials: 'KR',
    course: 'Post Basic B.Sc.',
    batch: '2022',
    workplace: 'Kanniyappa Community College, Minjur',
    quote:
      'Joining P.B.B.Sc. Nursing was a significant step in my professional journey. My college gave me opportunities to learn, grow, and discover my potential. The knowledge, values, and memories I gained here will always remain a treasured part of my career.',
  },
];

const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&display=swap');

  .alumni-page h1, .alumni-page h2, .alumni-page h3, .alumni-page p {
    font-family: 'Cormorant Garamond', serif;
    font-variant-numeric: lining-nums;
  }

  .alumni-page h1 { font-size: 34px; }
  .alumni-page h2 { font-size: 24px; }
  .alumni-intro { color: #000; font-size: 17px; font-weight: 500; }

  @media (min-width: 640px) {
    .alumni-page h1 { font-size: 42px; }
    .alumni-page h2 { font-size: 28px; }
    .alumni-intro { font-size: 18px; }
  }

  @media (min-width: 1024px) {
    .alumni-page h1 { font-size: 54px; }
    .alumni-page h2 { font-size: 34px; }
  }
`;

export default function Alumni() {
  return (
    <main className="alumni-page min-h-screen overflow-hidden bg-[#F3F6FC]">
      <style>{fontStyles}</style>

      {/* INTRODUCTION */}
      <section
        data-header-theme="light"
        className="relative bg-white px-5 pb-12 pt-20 sm:pt-24 lg:pb-16 lg:pt-28"
      >
        <div className="container-x relative">
          <Reveal variant="up">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 mt-10 inline-flex items-center gap-3 rounded-full border border-[#D6B568]/40 bg-[#FDF9EE] px-5 py-2">
                <span className="h-2 w-2 rounded-full bg-[#D6B568]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9B7831] sm:text-xs">
                  Our Alumni Community
                </span>
              </div>

              <h1 className="font-bold leading-tight text-[#071A36]">
                Our Alumni, <span className="text-[#B58A38]">Our Pride.</span>
              </h1>

              <p className="alumni-intro mx-auto mt-5 max-w-2xl leading-7">
                Our graduates carry forward the values of Madha College of
                Nursing, making a difference in the world of healthcare. Their
                achievements reflect the knowledge, dedication and compassion
                nurtured within our institution.
              </p>

              <div className="mx-auto mt-7 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D6B568]" />
                <span className="h-2.5 w-2.5 rotate-45 bg-[#D6B568]" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D6B568]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        data-header-theme="light"
        className="relative bg-[#F3F6FC] px-5 py-14 sm:py-16 lg:py-20"
      >
        <div className="container-x">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {ALUMNI.map((person, index) => (
              <Reveal
                key={person.name}
                variant="up"
                delay={index * 120}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#D6B568]/45 bg-gradient-to-br from-[#063DAC] to-[#172554] p-6 shadow-[0_8px_30px_rgba(7,26,54,0.12)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D6B568] hover:shadow-[0_20px_45px_rgba(7,26,54,0.25)] sm:p-7">
                  <div className="absolute left-0 top-0 h-[3px] w-0 bg-gradient-to-r from-[#D6B568] to-[#F0DDAA] transition-all duration-700 group-hover:w-full" />

                  <span className="pointer-events-none absolute right-5 top-3 font-serif text-8xl leading-none text-[#F0DDAA]/20">
                    “
                  </span>

                  {/* RATING */}
                  <div className="relative mb-6 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className="text-lg text-[#D6B568]">
                        ★
                      </span>
                    ))}
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F0DDAA]">
                      Alumni Story
                    </span>
                  </div>

                  <blockquote className="flex-1">
                    <p className="text-[19px] font-semibold leading-[1.65] text-white">
                      “{person.quote}”
                    </p>
                  </blockquote>

                  <div className="my-7 h-px w-full bg-gradient-to-r from-[#D6B568] via-[#D6B568]/30 to-transparent" />

                  {/* PROFILE */}
                  <div className="flex items-start gap-4">
                    <div className="relative shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6B568] bg-[#071A36] text-sm font-bold text-[#F0DDAA] shadow-md">
                        {person.initials}
                      </div>
                      <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#172554] bg-[#D6B568]" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-[21px] font-bold text-white transition-colors duration-300 group-hover:text-[#F0DDAA]">
                        {person.name}
                      </h3>
                      <p className="mt-1 text-base font-medium leading-5 text-white">
                        {person.course}, Batch {person.batch}
                      </p>

                      <div className="mt-3 flex items-start gap-2">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F0DDAA]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        <p className="text-base font-bold leading-5 text-[#F0DDAA]">
                          {person.workplace}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D6B568]/30 pt-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#F0DDAA]">
                      Madha College of Nursing
                    </span>
                    <span className="h-1.5 w-8 rounded-full bg-[#D6B568] transition-all duration-500 group-hover:w-12" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section
        data-header-theme="dark"
        className="relative overflow-hidden bg-[#071A36] px-5 py-14 sm:py-16 lg:py-20"
      >
        <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full border border-[#D6B568]/10" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-[#D6B568]/10" />

        <div className="container-x relative">
          <Reveal variant="up">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#D6B568]/60" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D6B568]">
                  Forever Connected
                </span>
                <span className="h-px w-10 bg-[#D6B568]/60" />
              </div>

              <h2 className="font-semibold leading-relaxed text-white">
                “Once a part of <span className="text-[#D6B568]">MCON</span>,
                always a part of our story.”
              </h2>

              <div className="mx-auto mt-7 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#D6B568] to-transparent" />

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-[#D6B568]">
                The MCON Alumni Community
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}