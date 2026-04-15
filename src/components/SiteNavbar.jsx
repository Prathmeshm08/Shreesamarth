import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaPhoneAlt, FaTimes } from "react-icons/fa";
import { navItems } from "../data/navigation";

const SiteNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const primaryPhoneNumber = "+91 8767007270";
  const primaryPhoneHref = "tel:+918767007270";

  const scrollLocally = (target) => {
    if (target === "/#about") {
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigation = (target) => {
    setMenuOpen(false);

    const currentTarget = `${location.pathname}${location.hash}`;
    if (currentTarget === target || (target === "/" && location.pathname === "/" && !location.hash)) {
      scrollLocally(target);
      return;
    }

    navigate(target);
  };

  const isActiveItem = (target) => {
    if (target === "/#about") {
      return location.pathname === "/" && location.hash === "#about";
    }

    return location.pathname === target;
  };

  return (
    <header
      className={`top-0 z-50 ${
        isHomePage
          ? "absolute inset-x-0 bg-transparent"
          : "sticky border-b border-white/35 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,247,237,0.88))] backdrop-blur-xl shadow-[0_24px_60px_-34px_rgba(0,0,0,0.5)]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={() => handleNavigation("/")}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Go to home page"
        >
          <img
            src="/assets/logo.png"
            alt="Shree Samarth Engineering Logo"
            className="h-14 w-auto object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition duration-300 group-hover:scale-[1.02] md:h-16"
          />
        </button>

        <div className="hidden items-center gap-2 lg:flex">
          <nav
            className={`flex items-center rounded-full border px-3 py-2 backdrop-blur-xl ${
              isHomePage
                ? "border-white/15 bg-white/8 text-white shadow-[0_22px_50px_-28px_rgba(0,0,0,0.65)]"
                : "border-black/10 bg-white/80 text-gray-900 shadow-[0_18px_44px_-28px_rgba(0,0,0,0.35)]"
            }`}
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const activeItem = isActiveItem(item.to);

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavigation(item.to)}
                  className={`group relative rounded-full px-4 py-2.5 text-sm font-medium transition ${
                    activeItem
                      ? isHomePage
                        ? "text-white"
                        : "text-orange-600"
                      : isHomePage
                        ? "text-white/88 hover:text-white"
                        : "text-gray-700 hover:text-gray-950"
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    className={`absolute bottom-1.5 left-4 right-4 h-0.5 origin-left rounded-full transition duration-300 ${
                      activeItem
                        ? "scale-x-100 bg-orange-400"
                        : isHomePage
                          ? "scale-x-0 bg-white group-hover:scale-x-100"
                          : "scale-x-0 bg-orange-500 group-hover:scale-x-100"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <a
            href={primaryPhoneHref}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition ${
              isHomePage
                ? "border-white/15 bg-orange-500 text-white shadow-[0_20px_45px_-22px_rgba(249,115,22,0.8)] hover:bg-orange-400"
                : "border-orange-200 bg-orange-500 text-white shadow-[0_16px_36px_-20px_rgba(249,115,22,0.7)] hover:bg-orange-600"
            }`}
            aria-label={`Call ${primaryPhoneNumber}`}
          >
            <FaPhoneAlt className="text-sm" />
            {/* <span>{primaryPhoneNumber}</span> */}
          </a>
        </div>

        <div className="relative flex items-center gap-2 lg:hidden">
          <a
            href={primaryPhoneHref}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border text-base transition ${
              isHomePage
                ? "border-white/15 bg-orange-500 text-white shadow-[0_18px_42px_-24px_rgba(249,115,22,0.85)] hover:bg-orange-400"
                : "border-orange-200 bg-orange-500 text-white shadow-[0_16px_36px_-20px_rgba(249,115,22,0.7)] hover:bg-orange-600"
            }`}
            aria-label={`Call ${primaryPhoneNumber}`}
          >
            <FaPhoneAlt />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
              isHomePage
                ? "border border-white/15 bg-white/10 text-white backdrop-blur-md"
                : "border border-black/10 bg-white/75 text-black"
            }`}
            aria-label="Toggle options menu"
          >
            {menuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-[calc(100%+0.4rem)] z-50 w-52 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.22)]">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavigation(item.to)}
                  className={`block w-full rounded-xl px-3 py-2 text-left text-[13px] leading-5 transition ${
                    isActiveItem(item.to)
                      ? "bg-orange-50 font-medium text-orange-600"
                      : "text-gray-700 hover:bg-stone-100"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default SiteNavbar;
