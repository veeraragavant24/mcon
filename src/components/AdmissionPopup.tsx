
import { useEffect, useState, type FormEvent } from "react";
import {
  X,
  UserRound,
  Phone,
  Mail,
  GraduationCap,
  MessageSquare,
  Send,
  ShieldCheck,
  CheckCircle2,
  Loader2,
} from "lucide-react";

interface AdmissionPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
}

const initialForm: EnquiryForm = {
  name: "",
  email: "",
  phone: "",
  course: "",
  message: "",
};

const courses = [
  "B.Sc Nursing",
  "P.B.B.Sc Nursing",
  "M.Sc Nursing",
];

export default function AdmissionPopup({
  isOpen,
  onClose,
}: AdmissionPopupProps) {
  const [form, setForm] = useState<EnquiryForm>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = (
    field: keyof EnquiryForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim()) {
      setError("Please enter your name and email address.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(
        "http://localhost:5266/api/admission-enquiry",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to submit your enquiry.");
      }

      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      console.error("Admission enquiry error:", err);
      setError(
        "Something went wrong. Please try again later."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const closePopup = () => {
    onClose();

    setTimeout(() => {
      setSubmitted(false);
      setError("");
    }, 300);
  };

const inputClass =
  "w-full rounded-lg border border-blue-100 bg-blue-50/50 py-2.5 pl-10 pr-3 text-sm text-[#071A36] outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-[#0D4CC0] focus:bg-white focus:ring-2 focus:ring-blue-100";

const labelClass =
  "mb-1.5 block text-xs font-semibold text-[#071A36]";
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#071A36]/75 px-4 py-6 backdrop-blur-md animate-in fade-in duration-300"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admission-title"
className="relative my-auto w-full max-w-[470px] overflow-hidden rounded-2xl bg-white shadow-[0_20px_60px_rgba(7,26,54,0.25)] animate-in zoom-in-95 slide-in-from-bottom-3 duration-300"      >
        {/* Header */}
<div className="relative bg-gradient-to-br from-[#071A36] via-[#063DAC] to-[#0D4CC0] px-5 py-3 sm:px-6">
              <button
            type="button"
            onClick={closePopup}
            aria-label="Close admission enquiry"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all hover:border-[#0D4CC0] hover:bg-blue-50 hover:text-[#0D4CC0]"
          >
            <X size={19} />
          </button>

          <div className="flex items-center gap-3 pr-10">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm">
              <img
                src="/logos/mdch-logo (1).png"
                alt="Madha College of Nursing"
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <p className="text-[16px] font-bold tracking-[0.13em] text-gold">
  MADHA COLLEGE OF NURSING
</p>
              <p className="mt-0.5 text-xs text-blue-100">
  Kundrathur, Chennai
</p>
            </div>
          </div>

          <div className="mt-5">
           <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
  <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
  Admissions Open · 2026–27
</div>
            <h2
              id="admission-title"
              className="font-serif text-2xl font-bold text-gold sm:text-[22px]"
            >
              Admission Enquiry
            </h2>

            <p className="mt-1 text-sm text-blue-100">
  Fill in your details and we'll get back to you.
</p>
          </div>
        </div>

        {/* Form */}
<div className="px-5 py-3 sm:px-6">
                  {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                <CheckCircle2 size={36} />
              </div>

              <h3 className="text-xl font-bold text-[#071A36]">
                Enquiry Submitted!
              </h3>

              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                Thank you for your interest in Madha College of
                Nursing. Our admissions team will contact you.
              </p>

              <button
                type="button"
                onClick={closePopup}
                className="mt-7 rounded-xl bg-[#0D4CC0] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#071A36]"
              >
                Done
              </button>
            </div>
          ) : (
<form onSubmit={handleSubmit} className="space-y-2.5">
                  {/* Full Name */}
              <div>
                <label className={labelClass}>
                  Full Name <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Mobile Number */}
              <div>
                <label className={labelClass}>
                  Phone Number <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className={labelClass}>
                  Email Address <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Course */}
              <div>
                <label className={labelClass}>
                  Select Course <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <GraduationCap
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    required
                    value={form.course}
                    onChange={(e) => updateField("course", e.target.value)}
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="" disabled>
                      Choose your course
                    </option>

                    {courses.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>

                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#071A36]">
                    ▼
                  </span>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className={labelClass}>
                  Your Message <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-slate-400"
                  />

                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your interest in the programme..."
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    className={`${inputClass} resize-none py-3`}
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600"
                >
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold  to-gold px-5 py-3.5 text-sm font-bold text-[#071A36] shadow-md shadow-amber-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending Enquiry...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <Send
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

              {/* Privacy note */}
              <div className="flex items-center justify-center gap-2 pt-1 text-xs text-slate-500">
                <ShieldCheck size={16} className="text-[#0D4CC0]" />
                Your information is safe with us.
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
