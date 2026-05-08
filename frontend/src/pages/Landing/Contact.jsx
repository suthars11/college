import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaEnvelope,
  FaHeadset,
  FaMapPin,
  FaPaperPlane,
  FaPhone,
  FaPlay,
  FaShieldAlt,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";

const initialFormData = {
  fullName: "",
  schoolName: "",
  workEmail: "",
  phoneNumber: "",
  enquiryType: "Product Demo",
  requirements: "",
};

const infoHighlights = [
  {
    icon: FaPlay,
    title: "Product Demo",
    subtitle: "See workflows for admissions, fees, and attendance",
    accent: "from-sky-500 to-cyan-500",
    soft: "from-sky-50 to-white border-sky-100",
  },
  {
    icon: FaShieldAlt,
    title: "Implementation Guidance",
    subtitle: "Migration planning and onboarding support",
    accent: "from-emerald-500 to-teal-500",
    soft: "from-emerald-50 to-white border-emerald-100",
  },
  {
    icon: FaHeadset,
    title: "Continuous Support",
    subtitle: "Fast response from our school ERP specialists",
    accent: "from-orange-500 to-amber-500",
    soft: "from-orange-50 to-white border-orange-100",
  },
];

const contactDetails = [
  {
    icon: FaPhone,
    label: "Phone",
    value: "+91 7378 021327",
    href: "tel:+917378021327",
  },
  {
    icon: FaEnvelope,
    label: "Email",
    value: "official@graphura.in",
    href: "mailto:official@graphura.in",
  },
  {
    icon: FaMapPin,
    label: "Office",
    value: "Pataudi, Gurgaon, Haryana 122503",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState(initialFormData);
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!consent) return;

    setSubmitted(true);
    setFormData(initialFormData);
    setConsent(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-100 via-white to-sky-50">
      <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-orange-200/45 blur-3xl" />
      <div className="absolute -right-16 top-24 h-80 w-80 rounded-full bg-sky-200/55 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-emerald-100/45 blur-3xl" />

      <div className="mx-auto flex min-h-screen w-full max-w-[1200px] items-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="relative grid w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 shadow-[0_20px_50px_rgba(15,23,42,0.10)] backdrop-blur-sm lg:grid-cols-[0.9fr_1.1fr]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-400 via-sky-400 to-emerald-400" />
          <div className="pointer-events-none absolute bottom-0 left-[45%] top-0 hidden w-px bg-gradient-to-b from-sky-200 via-slate-300 to-orange-200 lg:block" />

          <aside className="hidden border-r border-slate-200 bg-gradient-to-br from-slate-50 via-white to-sky-50 p-8 lg:flex lg:flex-col">
            <Link to="/" className="inline-flex items-center gap-2">
              <MdDashboard className="text-3xl text-slate-700" />
              <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-sky-700 bg-clip-text text-transparent">
                EduAI
              </span>
            </Link>

            <div className="mt-10 space-y-3">
              <p className="inline-flex rounded-full border border-sky-200 bg-gradient-to-r from-sky-50 to-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700">
                Contact Desk
              </p>
              <h2 className="text-[30px] font-semibold leading-tight text-slate-900">
                Connect with our
                <br />
                School ERP experts.
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-slate-600">
                Tell us your goals and we will help you choose the right setup,
                migration path, and support model.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {infoHighlights.map((item) => {
                const InfoIcon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`rounded-xl border bg-gradient-to-r p-3 ${item.soft}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br ${item.accent} text-xs text-white shadow-sm`}
                      >
                        <InfoIcon />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 space-y-2.5 rounded-xl border border-slate-200 bg-white/90 p-3 shadow-sm">
              {contactDetails.map((item) => {
                const ContactIcon = item.icon;
                const Wrapper = item.href ? "a" : "div";

                return (
                  <Wrapper
                    key={item.label}
                    {...(item.href ? { href: item.href } : {})}
                    className="flex items-center gap-2 text-xs text-slate-600"
                  >
                    <ContactIcon className="text-slate-500" />
                    <span className="font-medium">{item.label}:</span>
                    <span className="truncate">{item.value}</span>
                  </Wrapper>
                );
              })}
            </div>

            <div className="mt-auto rounded-xl border border-slate-200 bg-white/90 p-3 text-xs text-slate-600 shadow-sm">
              Average response time is under one business day.
            </div>
          </aside>

          <section className="bg-white/85 p-6 sm:p-8 lg:p-10">
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 lg:hidden"
            >
              <MdDashboard className="text-3xl text-slate-700" />
              <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-sky-700 bg-clip-text text-transparent">
                EduAI
              </span>
            </Link>

            <p className="inline-flex rounded-full border border-sky-200 bg-gradient-to-r from-sky-50 to-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-700">
              Contact Form
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-[34px]">
              Tell us your requirements
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Fill out the form and our team will get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-semibold text-slate-800"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="schoolName"
                    className="mb-2 block text-sm font-semibold text-slate-800"
                  >
                    School Name
                  </label>
                  <input
                    id="schoolName"
                    name="schoolName"
                    type="text"
                    value={formData.schoolName}
                    onChange={handleChange}
                    placeholder="Enter school name"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="workEmail"
                    className="mb-2 block text-sm font-semibold text-slate-800"
                  >
                    Work Email
                  </label>
                  <input
                    id="workEmail"
                    name="workEmail"
                    type="email"
                    value={formData.workEmail}
                    onChange={handleChange}
                    placeholder="you@school.edu"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="mb-2 block text-sm font-semibold text-slate-800"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiryType"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Enquiry Type
                </label>
                <select
                  id="enquiryType"
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                >
                  <option>Product Demo</option>
                  <option>Implementation Guidance</option>
                  <option>Support</option>
                  <option>Pricing</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="requirements"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Requirements
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  rows={4}
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="Tell us your requirement"
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-sky-600"
                />
                <span className="text-xs leading-relaxed text-slate-600">
                  I agree to be contacted regarding my enquiry.
                </span>
              </label>

              <button
                type="submit"
                disabled={!consent}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-slate-900 via-sky-700 to-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:from-slate-900 hover:via-sky-800 hover:to-cyan-700 disabled:cursor-not-allowed disabled:opacity-55"
              >
                Send Message
                <FaPaperPlane className="text-xs transition group-hover:-translate-y-0.5" />
              </button>
            </form>

            {submitted && (
              <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 flex items-center gap-2">
                <FaCheckCircle className="flex-shrink-0" />
                Thanks. Your message has been captured and our team will reach
                out shortly.
              </p>
            )}

            <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
              <Link
                to="/"
                className="font-semibold text-slate-900 transition hover:text-sky-700"
              >
                Back to Home
              </Link>
              <Link
                to="/privacy-policy"
                className="inline-flex items-center gap-1 font-medium text-slate-500 transition hover:text-sky-700"
              >
                Privacy Policy
                <FaArrowRight className="text-[10px]" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
