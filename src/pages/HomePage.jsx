import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaCogs,
  FaIndustry,
  FaTruck,
} from "react-icons/fa";
import SiteNavbar from "../components/SiteNavbar";
import SiteFooter from "../components/SiteFooter";

const featureCards = [
  {
    title: "Precision Manufacturing",
    description:
      "Industrial components built for dependable performance in heavy-duty environments.",
    icon: FaIndustry,
  },
  {
    title: "Reliable Delivery",
    description:
      "Structured production and dispatch support your timelines without compromise.",
    icon: FaTruck,
  },
  {
    title: "Application Support",
    description:
      "We help customers choose the right systems, spares, and accessories for the job.",
    icon: FaCogs,
  },
];

const productHighlights = [
  "Cement Storage Silos",
  "Fly Ash Silos",
  "Milk Silos",
  "Screw Conveyors",
  "Conveyor Systems",
  "Bucket Elevators",
];

const advantages = [
  "High manufacturing standards",
  "Consistent delivery planning",
  "Practical technical support",
  "Long-term customer focus",
];

// const spotlightPills = [
//   "Since 2002",
//   "Pan-India Support",
//   "Industrial Systems and Spares",
// ];

const HomePage = () => {
  const [counts, setCounts] = useState({
    projects: 0,
    contractors: 0,
    industries: 0,
    customers: 0,
  });
  const [countingComplete, setCountingComplete] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const targetCounts = {
            projects: 120,
            contractors: 30,
            industries: 28,
            customers: 300,
          };

          const duration = 2000;
          const steps = 60;
          const stepDuration = duration / steps;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep += 1;
            const progress = currentStep / steps;

            setCounts({
              projects: Math.floor(targetCounts.projects * progress),
              contractors: Math.floor(targetCounts.contractors * progress),
              industries: Math.floor(targetCounts.industries * progress),
              customers: Math.floor(targetCounts.customers * progress),
            });

            if (currentStep >= steps) {
              clearInterval(timer);
              setCounts(targetCounts);
              setCountingComplete(true);
            }
          }, stepDuration);

          observer.disconnect();
        });
      },
      { threshold: 0.45 }
    );

    const numbersSection = document.getElementById("numbers-speak");
    if (numbersSection) {
      observer.observe(numbersSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SiteNavbar />
      <div className="min-h-screen bg-stone-50 text-gray-900">
        <section className="relative overflow-hidden">
          <img
            src="/sse1.jpeg"
            alt="Shree Samarth Engineering industrial systems"
            className="absolute inset-0 h-full w-full object-cover object-[25%_25%] sm:object-center lg:object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.08)),linear-gradient(120deg,rgba(16,16,16,0.56)_16%,rgba(16,16,16,0.3)_42%,rgba(16,16,16,0.12)_65%,rgba(16,16,16,0.08)_100%)] sm:bg-[linear-gradient(120deg,rgba(15,15,15,0.68)_18%,rgba(15,15,15,0.36)_46%,rgba(15,15,15,0.12)_72%,rgba(15,15,15,0.08)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,153,0,0.18),transparent_32%)] sm:bg-[radial-gradient(circle_at_top_left,rgba(255,153,0,0.2),transparent_30%)]" />

          <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-24 pt-28 sm:px-6 sm:pb-28 sm:pt-32 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 xl:px-10">
              <div className="max-w-3xl text-white">
                <span className="inline-flex rounded-full border border-white/20 bg-white/12 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.28em] backdrop-blur-sm sm:text-sm">
                  Shree Samarth Engineering
                </span>
                <h1 className="mt-5 max-w-[18rem] text-[2.35rem] font-semibold leading-[1.02] sm:max-w-none sm:text-5xl lg:text-6xl">
                  Engineered Solutions for Silos, Conveyors And Material Handling Systems.
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/90 sm:text-lg sm:leading-8">
                  <b>Shree Samarth Engineering</b> delivers dependable manufacturing,
                  supply, and support for industrial components used across
                  construction and process industries.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 sm:px-7"
                  >
                    Explore Products
                    <FaArrowRight />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-black sm:px-7"
                  >
                    Request a Call
                  </Link>
                </div>
              </div>

              <div className="hidden lg:block" aria-hidden="true" />
          </div>
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {featureCards.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[1.75rem] border border-white/70 bg-white/96 p-5 shadow-[0_32px_80px_-46px_rgba(0,0,0,0.58)] backdrop-blur-sm sm:p-7"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-xl text-orange-600">
                  <Icon />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-gray-900 sm:text-2xl">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="about"
          className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 sm:py-24"
        >
          <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative">
              <div className="absolute -left-6 -top-6 h-24 w-24 rounded-3xl bg-orange-200/60 blur-2xl" />
              <img
                src="/about-image.jpg"
                alt="Shree Samarth Engineering facility"
                className="relative h-[320px] w-full rounded-[2rem] object-cover shadow-[0_40px_80px_-55px_rgba(0,0,0,0.65)] sm:h-[420px] md:h-[520px]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
                About Shree Samarth
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
                Built on practical engineering and long-term customer trust.
              </h2>
              <p className="mt-5 text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-8">
                Founded in 2002 under the leadership of <b>Mr. Sanjay Ashok Mane</b>,
                Shree Samarth Engineering manufactures and supplies industrial
                systems that help customers run safer and more efficient
                operations.
              </p>
              <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                Our work spans silo systems, conveyors, elevators, and critical
                plant spares, with an emphasis on dependable build quality and
                responsive service.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {productHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white px-4 py-4 shadow-sm"
                  >
                    <FaCheckCircle className="text-orange-500" />
                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#111111] px-6 py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
                Why Choose Us
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                A manufacturing partner focused on consistency, clarity, and support.
              </h2>
              <p className="mt-5 text-base leading-7 text-gray-300 sm:mt-6 sm:text-lg sm:leading-8">
                We align production, material selection, and dispatch planning
                around what customers actually need on site. That helps us keep
                quality steady while staying responsive during delivery.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {advantages.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                    <FaCheckCircle />
                  </div>
                  <p className="mt-5 text-xl font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="numbers-speak" className="px-6 py-24">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
              Numbers Speak
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
              We support industries with reliable systems and ongoing service.
            </h2>

            <div className="mt-14 grid gap-5 rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_-55px_rgba(0,0,0,0.7)] sm:grid-cols-2 md:grid-cols-4 md:p-8">
              <div className="rounded-[1.5rem] bg-orange-50 p-6">
                <div className={`text-4xl font-semibold text-orange-600 ${countingComplete ? "count-complete" : ""}`}>
                  {counts.projects}
                </div>
                <p className="mt-2 text-sm font-medium text-gray-600">
                  Projects Completed
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-stone-100 p-6">
                <div className={`text-4xl font-semibold text-gray-900 ${countingComplete ? "count-complete" : ""}`}>
                  {counts.contractors}
                </div>
                <p className="mt-2 text-sm font-medium text-gray-600">
                  Professional Contractors
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-orange-50 p-6">
                <div className={`text-4xl font-semibold text-orange-600 ${countingComplete ? "count-complete" : ""}`}>
                  {counts.industries}
                </div>
                <p className="mt-2 text-sm font-medium text-gray-600">
                  Industries Served
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-stone-100 p-6">
                <div className={`text-4xl font-semibold text-gray-900 ${countingComplete ? "count-complete" : ""}`}>
                  {counts.customers}+
                </div>
                <p className="mt-2 text-sm font-medium text-gray-600">
                  Happy Customers
                </p>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
};

export default HomePage;
