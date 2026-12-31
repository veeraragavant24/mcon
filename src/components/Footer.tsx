
import { GraduationCap, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Reveal from '@/components/Reveal';

type Page =
  | 'home'
  | 'about'
  | 'courses'
  | 'departments'
  | 'gallery'
  | 'contact'
  | 'management'
  | 'principal';

interface FooterProps {
  navigate: (page: Page) => void;
}

export default function Footer({ navigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const quickLinks: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'about', label: 'About Us' },
    { page: 'courses', label: 'Courses' },
    { page: 'departments', label: 'Departments' },
    { page: 'gallery', label: 'Gallery' },
    { page: 'contact', label: 'Contact' },
  ];

  const programmes = [
    'B.Sc. Nursing',
    'M.Sc. Nursing',
    'Post Basic B.Sc.',
  ];

  const socialLinks = [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/madhacollegeofnursing',
      icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919C8.416.012 8.796 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
    },
    {
      label: 'Facebook',
      url: 'https://www.facebook.com/madhacollegeofnursing',
      icon: 'M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z',
    },
  ];

  const accreditationTags = ['INC Approved', 'TNMGRMU', 'NAAC'];

  return (
    <footer
  data-header-theme="dark"
  className="site-footer relative overflow-hidden bg-navy-deep text-lavender"
>
      {/* Decorative top gradient */}
      <div
        className="absolute left-0 right-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, #D6B568, transparent)',
        }}
      />

      {/* Background glow */}
      <div
        className="pointer-events-none absolute -right-48 -top-48 h-[600px] w-[600px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(214,181,104,.08) 0%, transparent 70%)',
        }}
      />

      <div className="container-x relative">
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 sm:py-16 lg:grid-cols-4 lg:gap-8">

          {/* BRAND */}
          <Reveal variant="up" className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left"
            >
             <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gold/50 bg-white p-1 shadow-sm">
  <img
    src="/logos/mdch-logo (1).png"
    alt="Madha College of Nursing Logo"
className="h-full w-full scale-125 object-contain"  />
</span>

              <span>
                <span className="block font-display text-xl font-semibold text-white">
                  Madha College
                </span>
                <span className="block text-sm font-medium tracking-wider text-gold">
                  of Nursing, Chennai
                </span>
              </span>
            </button>

            <p className="max-w-sm text-sm leading-relaxed text-lavender/70">
              Shaping compassionate healthcare leaders since 1998.
              Affiliated to The Tamil Nadu Dr. M.G.R. Medical University,
              Chennai.
            </p>

            {/* Accreditations */}
            <div className="flex flex-wrap gap-2">
              {accreditationTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold tracking-wide text-gold"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Social media */}
            <div className="flex gap-3 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lavender/80 transition-all duration-300 hover:border-gold/50 hover:bg-gold/10 hover:text-gold hover:-translate-y-1"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </Reveal>

          {/* NAVIGATE */}
          <Reveal
  variant="up"
  delay={100}
  className="flex flex-col gap-4 lg:ml-16"
>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Navigate
            </h3>

            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    onClick={() => navigate(link.page)}
                    className="group inline-flex items-center gap-2 text-left text-sm text-lavender/75 transition-colors duration-300 hover:text-gold"
                  >
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* PROGRAMMES */}
          <Reveal
            variant="up"
            delay={200}
            className="flex flex-col gap-4"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Programmes
            </h3>

            <ul className="space-y-2.5">
              {programmes.map((programme) => (
                <li key={programme}>
                  <button
                    type="button"
                    onClick={() => navigate('courses')}
                    className="group inline-flex items-center gap-2 text-left text-sm text-lavender/75 transition-colors duration-300 hover:text-gold"
                  >
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" />
                    {programme}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* CONNECT */}
          <Reveal
            variant="up"
            delay={300}
            className="flex flex-col gap-4"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Connect
            </h3>

            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gold/80">
                  Address
                </p>
                <p className="text-sm leading-relaxed text-lavender/75">
                  Madha Nagar, Somangalam Road, Kundrathur,
                  Chennai – 600 069,
                  Tamil Nadu, India
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" />

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gold/80">
                  Phone
                </p>

                <a
                  href="tel:+919157651234"
                  className="block text-sm text-lavender/75 transition-colors hover:text-gold"
                >
                  +91 91576 51234
                </a>

                <a
                  href="tel:+917274901234"
                  className="block text-sm text-lavender/75 transition-colors hover:text-gold"
                >
                  +91 72749 01234
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-gold" />

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gold/80">
                  Email
                </p>

                <a
                  href="mailto:info@madhanursing.in"
                  className="break-all text-sm text-lavender/75 transition-colors hover:text-gold"
                >
                  info@madhanursing.in
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="mb-3 text-sm text-lavender/75">
                Stay updated with news & admissions.
              </p>

              {subscribed ? (
                <p className="text-sm font-semibold text-gold">
                  ✓ Subscribed successfully!
                </p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex overflow-hidden rounded-full border border-white/15 bg-white/5 focus-within:border-gold/60"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    aria-label="Your email address"
                    required
                    className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-lavender/40"
                  />

                  <button
                    type="submit"
                    className="shrink-0 bg-gold px-4 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-[#F0DDAA]"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10">
          <div className="flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-lavender/55">
              © {new Date().getFullYear()} Madha College of Nursing.
              All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {['Privacy Policy', 'Terms of Use', 'Grievance'].map(
                (label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (label === 'Grievance') navigate('contact');
                    }}
                    className="text-xs text-lavender/55 transition-colors hover:text-gold"
                  >
                    {label}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
<style>{`
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&display=swap');

  .site-footer,
  .site-footer h3, .site-footer p, .site-footer a,
  .site-footer button, .site-footer input,
  .site-footer span, .site-footer .font-display {
    font-family: 'Cormorant Garamond', serif;
    font-variant-numeric: lining-nums;
  }

  /* Larger sizes, because this font looks small */
  .site-footer .text-sm { font-size: 18px; font-weight: 600; }
  .site-footer .text-xs { font-size: 15px; font-weight: 700; }
  .site-footer .text-xl { font-size: 25px; }
`}</style>