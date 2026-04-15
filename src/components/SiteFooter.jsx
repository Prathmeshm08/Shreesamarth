import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { navItems } from "../data/navigation";

const SiteFooter = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (target) => {
    const currentTarget = `${location.pathname}${location.hash}`;
    if (currentTarget === target || (target === "/" && location.pathname === "/" && !location.hash)) {
      if (target === "/#about") {
        const aboutSection = document.getElementById("about");
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    navigate(target);
  };

  const handleAddressClick = () => {
    const address =
      "Sarve No 101/107, Opp. HP Petrol Pump, Loknagari, MIDC Rd, Ambernath East, 421506, India";
    const encodedAddress = encodeURIComponent(address);
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    window.open(googleMapsUrl, "_blank");
  };

  return (
    <footer className="mt-8 bg-[#222] px-4 py-6 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <h3 className="mb-1 text-lg font-bold">
            ABOUT <br /> SHREESAMARTH
          </h3>
          <div className="mb-3 h-1 w-10 bg-white" />
          <p className="mb-4 text-sm leading-5 text-gray-300">
            Established in 2002, Shree Samarth Engineering has been engaged in
            manufacturing, trading, and supplying cement storage silos, fly ash
            storage silos, milk storage silos, screw conveyors, conveyor
            systems, bucket elevators, and more.
          </p>
          <div className="mt-2 flex flex-wrap gap-3 text-lg">
            <a href="https://www.facebook.com/sanjay.mane.5494" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-blue-500"><FaFacebookF /></a>
            <a href="https://www.instagram.com/shreesamartheng/" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-pink-500"><FaInstagram /></a>
            <a href="https://www.linkedin.com/in/samarth-engineering-816370196" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-blue-400"><FaLinkedinIn /></a>
            <a href="https://wa.me/918767007270" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-green-400"><FaWhatsapp /></a>
            <a href="tel:+918767007270" className="transition-colors duration-200 hover:text-green-500"><FaPhoneAlt /></a>
          </div>
        </div>

        <div>
          <h3 className="mb-1 text-lg font-bold">QUICK LINKS</h3>
          <div className="mb-3 h-1 w-10 bg-white" />
          <ul className="space-y-2 text-sm text-gray-300">
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => handleNavigation(item.to)}
                  className="transition-colors duration-200 hover:text-orange-500"
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-1 text-lg font-bold">CONTACT INFO</h3>
          <div className="mb-3 h-1 w-10 bg-white" />
          <div className="space-y-2 text-sm text-gray-300">
            <div
              className="group flex cursor-pointer items-start gap-3 transition-all duration-200 hover:text-orange-300"
              onClick={handleAddressClick}
              title="Click to open in Google Maps"
            >
              <FaMapMarkerAlt className="mt-1 text-lg text-orange-400 transition-colors duration-200 group-hover:text-orange-300" />
              <span className="group-hover:underline">
                Sarve No 101/107, Opp. HP Petrol Pump, Loknagari, MIDC Rd,
                Ambernath East, 421506, India
              </span>
            </div>
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-lg text-green-400" />
              <a href="tel:+918767007270" className="transition-colors duration-200 hover:text-green-300">+91 8767007270</a>
              <span>/</span>
              <a href="tel:+919869507719" className="transition-colors duration-200 hover:text-green-300">+91 9869507719</a>
            </div>
            <div className="flex items-center gap-3">
              <FaWhatsapp className="text-lg text-green-500" />
              <a href="https://wa.me/918767007270" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-green-400">WhatsApp Chat</a>
            </div>
            <div className="flex items-center gap-3">
              <FaEnvelope className="text-lg text-red-400" />
              <a href="mailto:samarth.engineering9@gmail.com" className="break-all transition-colors duration-200 hover:text-red-300">samarth.engineering9@gmail.com</a>
            </div>
            <div>
              <span className="font-bold text-white">Website:</span>
              <a href="https://www.shreesamartheng.com" className="ml-2 text-orange-500 transition-all duration-200 hover:underline">
                www.shreesamartheng.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-gray-700 pt-4">
        <div className="text-center text-xs text-gray-400 sm:text-sm">
          <p>Copyright 2025 Shree Samarth Engineering. Designed and developed by Shree Samarth Engineering.</p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
