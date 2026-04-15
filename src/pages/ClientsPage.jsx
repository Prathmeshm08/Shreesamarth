import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaUserTie } from "react-icons/fa";
import SiteNavbar from "../components/SiteNavbar";
import SiteFooter from "../components/SiteFooter";

const clientNames = [
  "A M Guddodagi",
  "Alliance Machine Pvt Ltd",
  "Aquarius Engineering Pvt Ltd",
  "Avanish Enterprises",
  "Build Solution",
  "Concretech Equipments",
  "Eco Aqua Project",
  "Godrej & Boyce Mfg Co Ltd",
  "Graystone Engineer",
  "Group Weld Industries",
  "Hupare Infrastructure",
  "J Kumar Infraproject Ltd",
  "J Kumar Infraproject Ltd (G)",
  "Makubahi Infrastructure Pvt Ltd",
  "Navkar Corporation",
  "Phoenix Engineering Works",
  "Prajwal Engineers",
  "Radiant Infra Projects",
  "Ram Engineering & Infrastructure",
  "S S Infra World",
  "Spink Control",
  "SS Infra World LLP",
  "Syncon Equipments",
  "TNA Ready Mix India Pvt Ltd",
  "V S Industries",
  "VST Industries",
];

const trustMetrics = [
  { label: "Client Relationships", value: `${clientNames.length}+` },
  { label: "Sectors Served", value: "Infrastructure, concrete, industrial" },
  { label: "Approach", value: "Long-term and service-led" },
];

// const partnershipCards = [
//   {
//     title: "Trusted By Reputed Firms",
//     description:
//       "Our client list reflects repeat confidence from contractors, manufacturers, infrastructure companies, and plant operators.",
//     icon: FaHandshake,
//   },
//   {
//     title: "Industry-Aligned Delivery",
//     description:
//       "We support customers with systems and spares that fit real operating conditions and plant timelines.",
//     icon: FaIndustry,
//   },
// ];

const ClientsPage = () => {
  return (
    <>
      <SiteNavbar />
      <div className="min-h-screen bg-[linear-gradient(180deg,#fff7ed_0%,#ffffff_28%,#f5f5f4_100%)] text-gray-900">
        <section className="relative overflow-hidden px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
          <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-orange-200/60 blur-3xl" />
          <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-amber-100/90 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-stretch">
              <div className="overflow-hidden rounded-[2.25rem] bg-[#111111] text-white shadow-[0_45px_120px_-48px_rgba(0,0,0,0.92)]">
                <div className="relative h-full px-6 py-8 sm:px-8 sm:py-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.35),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.35em] text-orange-300">
                      Client Network
                    </p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
                      Built on repeat trust, practical support, and long-term industrial relationships.
                    </h1>
                    <p className="mt-5 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
                      The clients page now presents your network with more
                      credibility and polish, matching the premium tone already
                      established by the home and contact pages.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href="#client-list"
                        className="inline-flex items-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                      >
                        View Clients
                      </a>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
                      >
                        Start a Conversation
                        <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {trustMetrics.map(({ label, value }) => (
                  <div
                    key={label}
                    className="rounded-[1.9rem] border border-black/5 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(0,0,0,0.5)]"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-orange-500">
                      {label}
                    </p>
                    <p className="mt-4 text-3xl font-semibold leading-tight text-gray-900">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {partnershipCards.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-[1.8rem] border border-black/5 bg-white p-6 shadow-[0_26px_55px_-44px_rgba(0,0,0,0.55)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-xl text-orange-600">
                  <Icon />
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-gray-900">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section> */}

        <section id="client-list" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
                Our Clients
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-gray-900 sm:text-4xl">
                Organizations we are proud to support.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-gray-600">
              Instead of generic blocks, the client list now reads more like a
              polished trust section with stronger spacing, better emphasis, and
              improved readability.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {clientNames.map((client) => (
              <div
                key={client}
                className="group flex min-h-[132px] items-center gap-4 rounded-[1.7rem] border border-black/5 bg-white p-6 shadow-[0_24px_55px_-44px_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_32px_70px_-42px_rgba(249,115,22,0.28)]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-xl text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                  <FaUserTie />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">
                    Valued Client
                  </p>
                  <p className="mt-2 text-lg font-semibold leading-7 text-gray-900">
                    {client}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 pb-4 sm:px-6">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] bg-[#111111] px-6 py-8 text-white shadow-[0_40px_100px_-52px_rgba(0,0,0,0.9)] sm:px-8 sm:py-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">
                  Partnership first
                </p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  Looking for a dependable engineering and supply partner?
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
                  We work with project teams, plant operators, and industrial
                  buyers who need dependable products backed by practical support.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Contact Shree Samarth
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
};

export default ClientsPage;
