import { useState, useEffect, useRef, type FormEvent } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Loader2 } from "lucide-react";

type Page =
  | "home"
  | "about"
  | "courses"
  | "departments"
  | "gallery"
  | "contact"
  | "management"
  | "principal";

interface Props {
  navigate: (p: Page) => void;
}

const API_URL = "http://localhost:5266/api/admission-enquiry";

const EMPTY = { name: "", email: "", phone: "", course: "", message: "" };

const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Madha+College+of+Nursing+Kundrathur+Chennai";

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4623.315388179329!2d80.0805181163073!3d12.9891557286007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a528ab1c6803f5b%3A0x2d1ec24ba6bf360e!2sMadha%20Dental%20College%20%26%20Hospital!5e0!3m2!1sen!2sin!4v1788501034038!5m2!1sen!2sin";

const COURSES = ["B.Sc. Nursing", "M.Sc. Nursing", "Post Basic B.Sc. Nursing"];

const DETAILS = [
  {
    Icon: MapPin,
    title: "Our Address",
    body: (
      <>
        Madha College of Nursing,
        <br />
        Madha Nagar, Somangalam Road,
        <br />
        Kundrathur, Chennai – 600 069,
        <br />
        Tamil Nadu, India.
      </>
    ),
  },
  {
    Icon: Phone,
    title: "Phone Numbers",
    body: (
      <>
        <a href="tel:+919157651234">+91 91576 51234</a>
        <br />
        <a href="tel:+917274901234">+91 72749 01234</a>
      </>
    ),
  },
  {
    Icon: Mail,
    title: "Email Us",
    body: <a href="mailto:info@madhanursing.in">info@madhanursing.in</a>,
  },
  {
    Icon: Clock,
    title: "Office Hours",
    body: (
      <>
        Monday – Saturday: 9:00 AM – 5:30 PM
        <br />
        Sunday: Closed
      </>
    ),
  },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&display=swap');
.contact-page{width:100%;overflow-x:hidden;background:#fff;color:#172554;font-weight:500}
.contact-page,.contact-page *{font-family:'Cormorant Garamond',Georgia,serif;font-variant-numeric:lining-nums;box-sizing:border-box}
.contact-page h1,.contact-page h2,.contact-page h3{font-weight:600}
.contact-hero{position:relative;isolation:isolate;min-height:700px;padding:135px 30px 180px;background:radial-gradient(circle at 12% 90%,rgba(214,181,104,.16),transparent 25%),radial-gradient(circle at 90% 15%,rgba(65,125,235,.22),transparent 32%),linear-gradient(125deg,#07389b,#053691 48%,#172554)}
.contact-hero::before,.contact-hero::after{content:'';position:absolute;border-radius:50%;pointer-events:none;animation:ct-float 12s ease-in-out infinite alternate}
.contact-hero::before{width:420px;height:420px;border:1px solid rgba(214,181,104,.35);left:-260px;bottom:-250px}
.contact-hero::after{width:310px;height:310px;border:1px solid rgba(255,255,255,.12);right:-180px;top:90px}
.contact-hero-inner,.contact-main-container{position:relative;z-index:2;max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.12fr .88fr;gap:50px;align-items:start}
.contact-intro{padding-top:12px}
.contact-eyebrow{display:inline-flex;align-items:center;gap:12px;margin-bottom:16px;color:#F0DDAA;font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase}
.contact-eyebrow::before{content:'';width:34px;height:1px;background:#D6B568}
.contact-intro h1{margin:0;color:#fff;font-size:clamp(42px,5vw,62px);line-height:1.1}
.contact-intro h1 span{color:#D6B568}
.contact-intro-description{max-width:440px;margin-top:20px;color:#E2E8F0;font-size:18px;line-height:1.6}
.contact-intro-line{width:75px;height:3px;margin-top:25px;border-radius:5px;background:linear-gradient(90deg,#D6B568,#F0DDAA)}
.contact-details-panel{padding:22px;border:1px solid rgba(255,255,255,.23);border-radius:18px;background:rgba(255,255,255,.105);backdrop-filter:blur(15px);box-shadow:0 18px 45px rgba(4,20,55,.15)}
.contact-detail-item{display:flex;gap:14px;padding:11px 0}
.contact-detail-item+.contact-detail-item{border-top:1px solid rgba(255,255,255,.12)}
.contact-detail-icon,.contact-location-note-icon{width:38px;height:38px;min-width:38px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#D6B568;color:#172554;transition:transform .3s}
.contact-detail-item:hover .contact-detail-icon{transform:rotate(-8deg) scale(1.08)}
.contact-detail-icon svg,.contact-location-note-icon svg{width:17px;height:17px;stroke-width:1.8}
.contact-detail-content h3{margin:0 0 3px;color:#fff;font-size:19px}
.contact-detail-content p{margin:0;color:#E2E8F0;font-size:16px;line-height:1.55}
.contact-detail-content a{color:#F0DDAA;text-decoration:none}
.contact-detail-content a:hover{color:#fff;text-decoration:underline}
.contact-overlap-section{position:relative;z-index:5;margin-top:-225px;padding:0 25px 65px;background:linear-gradient(to bottom,transparent 225px,#fff 225px)}
.contact-form-card{min-width:0;padding:28px 26px 22px;border:1px solid transparent;border-radius:18px;background:#fff;box-shadow:0 18px 55px rgba(15,35,75,.16);transition:transform .3s,box-shadow .3s,border-color .3s}
.contact-form-tag{display:inline-block;margin-bottom:8px;color:#0D4CC0;font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase}
.contact-form-heading{margin-bottom:20px}
.contact-form-heading h2{margin:0;font-size:clamp(26px,2.6vw,32px);line-height:1.15}
.contact-form-heading p{margin:8px 0 0;color:#4F5D85;font-size:17px;line-height:1.5}
.contact-form-heading::after{content:'';display:block;width:58px;height:3px;margin-top:12px;background:linear-gradient(90deg,#D6B568,#F0DDAA)}
.contact-form{display:flex;flex-direction:column;gap:13px}
.contact-form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.contact-field{display:flex;flex-direction:column;gap:5px;min-width:0;color:#26354A;font-size:15px;font-weight:600}
.contact-required{color:#D15A5A}
.contact-field input,.contact-field select,.contact-field textarea{width:100%;padding:10px 12px;border:1px solid #D8DFEA;border-radius:9px;outline:none;background:#fff;color:#26354A;font-size:16px;font-weight:500;transition:border-color .3s,box-shadow .3s}
.contact-field input:focus,.contact-field select:focus,.contact-field textarea:focus{border-color:#0D4CC0;box-shadow:0 0 0 3px rgba(13,76,192,.12)}
.contact-field textarea{min-height:100px;resize:vertical}
.contact-submit-btn{display:flex;align-items:center;justify-content:center;gap:10px;min-height:43px;border:0;border-radius:30px;background:linear-gradient(100deg,#D6B568,#E7C979);color:#172554;font-size:17px;font-weight:700;cursor:pointer;transition:transform .3s,box-shadow .3s}
.contact-submit-btn:hover:not(:disabled){transform:translateY(-3px);box-shadow:0 10px 22px rgba(214,181,104,.35)}
.contact-submit-btn:disabled{opacity:.65;cursor:not-allowed}
.contact-privacy-note{margin:0;color:#6B7487;font-size:14px;text-align:center}
.contact-error{padding:10px 13px;border:1px solid #FECACA;border-radius:9px;background:#FEF2F2;color:#B91C1C;font-size:14px;line-height:1.5}
.contact-success{min-height:400px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.contact-success-icon{width:64px;height:64px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#E9F7EF;color:#219653}
.contact-success h3{margin:18px 0 8px;font-size:28px}
.contact-success p{max-width:320px;margin:0 0 20px;color:#4F5D85;font-size:17px;line-height:1.55}
.contact-success button{padding:10px 22px;border:0;border-radius:30px;background:#0D4CC0;color:#fff;font-size:17px;font-weight:700;cursor:pointer}
.contact-map-column{display:flex;flex-direction:column;gap:20px;padding-top:160px;min-width:0}
.contact-map-heading{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;color:#D6B568}
.contact-map-heading h3{margin:0;font-size:22px}
.contact-map-heading span{font-size:14px;font-weight:600}
.contact-map{position:relative;height:280px;overflow:hidden;border:1px solid #E5EAF2;border-radius:16px;background:#E9EDF2;box-shadow:0 13px 35px rgba(15,35,75,.12);transition:transform .3s,box-shadow .3s,border-color .3s}
.contact-form-card:hover,.contact-map:hover{transform:translateY(-5px);border-color:#D6B568;box-shadow:0 22px 45px rgba(6,61,172,.18),0 0 24px rgba(13,76,192,.16)}
.contact-map iframe{display:block;width:100%;height:100%;border:0}
.contact-map-button{position:absolute;right:14px;bottom:14px;padding:8px 15px;border-radius:30px;background:#172554;color:#fff;font-size:14px;font-weight:600;text-decoration:none}
.contact-location-note{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid #E6EAF1;border-radius:13px;background:#F8FAFD;font-size:16px}
.contact-location-note-icon{background:#EAF0FF;color:#0D4CC0}
.contact-location-note p{margin:3px 0 0;color:#4F5D85;font-size:15px;line-height:1.5}
.contact-page [data-anim]{opacity:0}
.contact-page [data-anim][data-in]{opacity:1;animation-duration:1.8s;animation-timing-function:cubic-bezier(.22,1,.36,1);animation-fill-mode:backwards}
.contact-page [data-anim="left"][data-in]{animation-name:ct-left}
.contact-page [data-anim="right"][data-in]{animation-name:ct-right}
.contact-page [data-anim="up"][data-in]{animation-name:ct-up}
@keyframes ct-left{from{opacity:0;translate:-80px 0}}
@keyframes ct-right{from{opacity:0;translate:80px 0}}
@keyframes ct-up{from{opacity:0;translate:0 36px}}
@keyframes ct-float{to{translate:22px -18px}}
@media(max-width:900px){
.contact-hero{padding:135px 25px 230px}
.contact-hero-inner,.contact-main-container{grid-template-columns:1fr 1fr;gap:25px}
.contact-form-card{padding:25px 20px}
.contact-map-column{padding-top:150px}
}
@media(max-width:680px){
.contact-hero{min-height:auto;padding:130px 18px 250px}
.contact-hero-inner,.contact-main-container{grid-template-columns:1fr;gap:28px}
.contact-intro h1{font-size:42px}
.contact-intro-description{font-size:17px}
.contact-details-panel{padding:16px}
.contact-overlap-section{margin-top:-235px;padding:0 15px 45px;background:linear-gradient(to bottom,transparent 235px,#fff 235px)}
.contact-map-column{padding-top:0;gap:15px}
.contact-map{height:260px}
}
@media(max-width:420px){
.contact-hero{padding:125px 15px 240px}
.contact-intro h1{font-size:38px}
.contact-overlap-section{padding-left:12px;padding-right:12px}
.contact-form-card{padding:20px 15px}
.contact-form-row{grid-template-columns:1fr}
.contact-map{height:230px}
}
@media(prefers-reduced-motion:reduce){
.contact-page [data-anim]{opacity:1!important}
.contact-page *,.contact-page *::before,.contact-page *::after{animation:none!important;transition:none!important}
}
`;

export default function Contact(_props: Props) {
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const pageRef = useRef<HTMLDivElement>(null);

  // Scroll animations
  useEffect(() => {
    const root = pageRef.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
          const el = target as HTMLElement;
          if (intersectionRatio >= 0.12) el.dataset.in = "true";
          else if (!isIntersecting) delete el.dataset.in;
        });
      },
      { threshold: [0, 0.12] }
    );

    const animate = (selector: string, type: string, step = 0.2) => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.dataset.anim = type;
        el.style.animationDelay = `${i * step}s`;
        observer.observe(el);
      });
    };

    animate(".contact-intro > *", "up");
    animate(".contact-details-panel, .contact-detail-item", "right");
    animate(".contact-form-card", "left");
    animate(
      ".contact-form-heading > *, .contact-form > *, .contact-success > *",
      "up",
      0.12
    );
    animate(".contact-map-column > *", "right");

    return () => observer.disconnect();
  }, [submitted]);

  const update =
    (key: keyof typeof EMPTY) => (e: { target: { value: string } }) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      setErrorMessage("");
    };

  // Admission enquiry API submission
  const handle = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      setErrorMessage("Please enter your name and email address.");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          course: form.course,
          message: form.message.trim(),
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success === false) {
        throw new Error(
          result?.message ||
            `Unable to submit enquiry. Server status: ${response.status}`
        );
      }

      setSubmitted(true);
      setForm(EMPTY);
    } catch (error) {
      console.error("Contact enquiry error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const sendAnother = () => {
    setSubmitted(false);
    setForm(EMPTY);
    setErrorMessage("");
  };

  return (
    <div className="contact-page" ref={pageRef}>
      <style>{styles}</style>

      {/* HERO */}
      <section className="contact-hero" data-header-theme="dark">
        <div className="contact-hero-inner">
          <div className="contact-intro">
            <span className="contact-eyebrow">Get in Touch</span>
            <h1>
              Contact <span>Us</span>
            </h1>
            <p className="contact-intro-description">
              We're always here to help. Reach out to us for admissions, course
              information, campus visits, or any other enquiries. We'd love to
              hear from you.
            </p>
            <div className="contact-intro-line" />
          </div>

          <div className="contact-details-panel">
            {DETAILS.map(({ Icon, title, body }) => (
              <div className="contact-detail-item" key={title}>
                <div className="contact-detail-icon">
                  <Icon />
                </div>
                <div className="contact-detail-content">
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-overlap-section" data-header-theme="light">
        <div className="contact-main-container">
          <div className="contact-form-card">
            {!submitted ? (
              <>
                <div className="contact-form-heading">
                  <span className="contact-form-tag">Send a Message</span>
                  <h2>We'd Love to Hear From You</h2>
                  <p>
                    Have a question about our nursing programmes? Send us your
                    enquiry and our team will get in touch.
                  </p>
                </div>

                <form className="contact-form" onSubmit={handle}>
                  <label className="contact-field">
                    <span>
                      Full Name <span className="contact-required">*</span>
                    </span>
                    <input
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                    />
                  </label>

                  <div className="contact-form-row">
                    <label className="contact-field">
                      <span>
                        Email Address{" "}
                        <span className="contact-required">*</span>
                      </span>
                      <input
                        type="email"
                        value={form.email}
                        onChange={update("email")}
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                      />
                    </label>

                    <label className="contact-field">
                      <span>Phone Number</span>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        placeholder="Enter your phone number"
                        autoComplete="tel"
                      />
                    </label>
                  </div>

                  <label className="contact-field">
                    <span>Programme of Interest</span>
                    <select value={form.course} onChange={update("course")}>
                      <option value="">Select a programme</option>
                      {COURSES.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="contact-field">
                    <span>Your Message</span>
                    <textarea
                      value={form.message}
                      onChange={update("message")}
                      placeholder="Write your message here..."
                      rows={4}
                    />
                  </label>

                  {errorMessage && (
                    <div className="contact-error" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="contact-submit-btn"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending Enquiry...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="contact-privacy-note">
                    Your details are used only to respond to your enquiry.
                  </p>
                </form>
              </>
            ) : (
              <div className="contact-success">
                <div className="contact-success-icon">
                  <CheckCircle2 size={34} />
                </div>
                <h3>Thank You!</h3>
                <p>
                  Your enquiry has been submitted successfully. Our team will
                  get in touch with you soon.
                </p>
                <button type="button" onClick={sendAnother}>
                  Send Another Enquiry
                </button>
              </div>
            )}
          </div>

          {/* CAMPUS MAP */}
          <div className="contact-map-column">
            <div>
              <div className="contact-map-heading">
                <h3>Find Our Campus</h3>
                <span>Visit MCON →</span>
              </div>

              <div className="contact-map">
                <iframe
                  src={MAP_EMBED}
                  allowFullScreen
                  loading="lazy"
                  title="Madha College of Nursing Location"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-map-button"
                >
                  ↗ View on Map
                </a>
              </div>
            </div>

            <div className="contact-location-note">
              <div className="contact-location-note-icon">
                <MapPin />
              </div>
              <div>
                <strong>Madha College of Nursing</strong>
                <p>
                  Madha Nagar, Somangalam Road, Kundrathur, Chennai – 600 069,
                  Tamil Nadu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}