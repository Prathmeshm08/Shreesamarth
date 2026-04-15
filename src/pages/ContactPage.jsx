import React, { useState } from "react";
import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import SiteNavbar from "../components/SiteNavbar";
import SiteFooter from "../components/SiteFooter";

const contactLinks = [
  {
    title: "Email",
    value: "samarth.engineering9@gmail.com",
    note: "Preferred for quotations and detailed requirements",
    href: "mailto:samarth.engineering9@gmail.com",
    icon: FaEnvelope,
    iconClass: "text-red-500",
    cardClass: "from-red-50 to-white",
    wrapperClass: "sm:col-span-2",
    valueClass: "break-words text-[15px] leading-7 sm:text-xl",
    featured: true,
  },
  {
    title: "Call",
    value: "+91 8767007270",
    href: "tel:+918767007270",
    icon: FaPhoneAlt,
    iconClass: "text-green-500",
    cardClass: "from-green-50 to-white",
    valueClass: "text-base",
  },
  {
    title: "WhatsApp",
    value: "Start a direct conversation",
    href: "https://wa.me/918767007270",
    icon: FaWhatsapp,
    iconClass: "text-green-500",
    cardClass: "from-emerald-50 to-white",
    external: true,
    valueClass: "text-base",
  },
  {
    title: "Location",
    value:
      "Sarve No 101/107, Opp. HP Petrol Pump, Loknagari, MIDC Rd, Ambernath East, 421506",
    href: "https://maps.app.goo.gl/tjTJDHbm5htiG7FZ7",
    icon: FaMapMarkerAlt,
    iconClass: "text-orange-500",
    cardClass: "from-orange-50 to-white",
    external: true,
    valueClass: "text-base",
  },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/shreesamartheng/",
    icon: FaInstagram,
    className: "hover:border-pink-400 hover:text-pink-500",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/sanjay.mane.5494",
    icon: FaFacebook,
    className: "hover:border-blue-500 hover:text-blue-600",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/samarth-engineering-816370196",
    icon: FaLinkedin,
    className: "hover:border-sky-500 hover:text-sky-600",
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMsg("Message sent successfully.");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setErrorMsg(result.error || "Something went wrong.");
      }
    } catch (error) {
      setErrorMsg("Could not connect to the server.");
    }
  };

  return (
    <>
      <SiteNavbar />
      <div className="min-h-screen bg-[linear-gradient(180deg,#fff7ed_0%,#ffffff_32%,#f5f5f4_100%)] text-gray-900">
        <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
          <div className="absolute -left-16 top-0 h-48 w-48 rounded-full bg-orange-200/60 blur-3xl" />
          <div className="absolute right-0 top-24 h-56 w-56 rounded-full bg-amber-100 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
              <div className="overflow-hidden rounded-[2.25rem] bg-[#111111] text-white shadow-[0_45px_120px_-48px_rgba(0,0,0,0.92)]">
                <div className="relative h-full px-6 py-8 sm:px-8 sm:py-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.35),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.35em] text-orange-300">
                      Contact Us
                    </p>
                    <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">
                      Let&apos;s talk about your next industrial requirement.
                    </h1>
                    <p className="mt-5 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
                      Reach out for product details, custom requirements,
                      dispatch timelines, or support. We keep communication
                      direct, practical, and fast.
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      {contactLinks.map(
                        ({
                          title,
                          value,
                          note,
                          href,
                          icon: Icon,
                          iconClass,
                          cardClass,
                          external,
                          wrapperClass,
                          valueClass,
                          featured,
                        }) => (
                          <a
                            key={title}
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                            className={`rounded-[1.6rem] border border-white/10 bg-gradient-to-br ${cardClass} p-[1px] transition hover:translate-y-[-2px] ${wrapperClass || ""}`}
                          >
                            <div className={`h-full rounded-[1.55rem] bg-black/70 p-5 backdrop-blur-sm sm:p-6 ${featured ? "overflow-hidden" : ""}`}>
                              <div className={`gap-4 ${featured ? "flex flex-col sm:flex-row sm:items-center sm:justify-between" : "flex items-start"}`}>
                                <div className={`flex ${featured ? "items-center gap-4" : ""}`}>
                                  <div className={`mt-1 flex shrink-0 items-center justify-center rounded-2xl bg-white/10 ${featured ? "h-14 w-14 sm:h-16 sm:w-16" : "h-12 w-12 sm:h-14 sm:w-14"}`}>
                                    <Icon className={`text-lg ${iconClass}`} />
                                  </div>
                                  {featured && (
                                    <div className="min-w-0 sm:hidden">
                                      <p className="text-xs uppercase tracking-[0.3em] text-white/45">
                                        {title}
                                      </p>
                                      {note && (
                                        <p className="mt-1 text-xs leading-5 text-white/55">
                                          {note}
                                        </p>
                                      )}
                                    </div>
                                  )}
                                </div>
                                <div className={`min-w-0 ${featured ? "w-full sm:max-w-[calc(100%-5.5rem)]" : ""}`}>
                                  <p className={`uppercase text-white/50 ${featured ? "hidden text-xs tracking-[0.3em] sm:block" : "text-sm tracking-[0.24em]"}`}>
                                    {title}
                                  </p>
                                  <p
                                    className={`mt-2 max-w-full font-medium text-white/92 ${
                                      valueClass || "text-base"
                                    } ${featured ? "overflow-hidden text-ellipsis whitespace-normal [overflow-wrap:anywhere]" : ""}`}
                                  >
                                    {value}
                                  </p>
                                  {note && !featured && (
                                    <p className="mt-2 text-sm leading-6 text-white/55">
                                      {note}
                                    </p>
                                  )}
                                  {note && featured && (
                                    <p className="mt-2 hidden text-sm leading-6 text-white/55 sm:block">
                                      {note}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </a>
                        )
                      )}
                    </div>

                    <div className="mt-8 rounded-[1.9rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                      <p className="text-sm uppercase tracking-[0.25em] text-white/45">
                        Connect socially
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {socialLinks.map(({ name, href, icon: Icon, className }) => (
                          <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition ${className}`}
                          >
                            <Icon className="text-base" />
                            {name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[2.25rem] border border-black/5 bg-white p-5 shadow-[0_38px_90px_-52px_rgba(0,0,0,0.55)] sm:p-8">
                <div className="border-b border-stone-200 pb-6">
                  <p className="text-xs uppercase tracking-[0.35em] text-orange-500">
                    Send Inquiry
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold text-gray-900 sm:text-4xl">
                    Tell us what you need
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-7 text-gray-600">
                    Share your product interest or project requirement and our
                    team will get back to you as soon as possible.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-gray-700">
                        Full Name
                      </span>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-gray-900 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-gray-700">
                        Phone Number
                      </span>
                      <input
                        type="text"
                        name="phone"
                        placeholder="Enter your phone number"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-gray-900 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-gray-700">
                      Email Address
                    </span>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-gray-900 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-gray-700">
                      Project Requirement
                    </span>
                    <textarea
                      name="message"
                      rows="6"
                      placeholder="Tell us about the product, quantity, or support you need"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-[1.6rem] border border-stone-200 bg-stone-50 px-4 py-3 text-gray-900 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_24px_45px_-26px_rgba(249,115,22,0.95)] transition hover:from-orange-600 hover:to-amber-500"
                  >
                    Submit Inquiry
                  </button>

                  {successMsg && (
                    <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                      {successMsg}
                    </div>
                  )}

                  {errorMsg && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      {errorMsg}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
};

export default ContactPage;
