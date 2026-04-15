import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
} from "react-icons/fa";
import SiteNavbar from "../components/SiteNavbar";
import SiteFooter from "../components/SiteFooter";

const productData = [
  {
    title: "Silo Accessories",
    description:
      "Critical accessories for pressure control, level sensing, discharge support, and safe silo operation.",
    variants: [
      {
        name: "Aeration Pad",
        image: "/products/SILO ACCESSORIES/AREATION PAD.png",
        info: "Ensures uniform air flow and smooth material discharge in silos.",
        features: "Durable, clog-resistant, easy to install.",
      },
      {
        name: "Butterfly Valve for Cement",
        image: "/products/SILO ACCESSORIES/BUTTER FLY VALVE FOR CEMENT.png",
        info: "Controls cement flow in silo pipelines.",
        features: "Precision sealing, heavy-duty construction.",
      },
      {
        name: "Butterfly Valve for Water",
        image: "/products/SILO ACCESSORIES/BUTTER FLY VALVE FOR WATER.png",
        info: "Used to control water supply flow in pipelines.",
        features: "Corrosion resistant, long lifespan.",
      },
      {
        name: "Butterfly Valve",
        image: "/products/SILO ACCESSORIES/BUTTERFLY VALVE.png",
        info: "General-purpose valve for silo discharge.",
        features: "Quick operation, compact design.",
      },
      {
        name: "Level Indicator",
        image: "/products/SILO ACCESSORIES/LEVEL INDICATOR.png",
        info: "Detects material level inside the silo.",
        features: "Accurate, weather-resistant, low maintenance.",
      },
      {
        name: "Manual Lever",
        image: "/products/SILO ACCESSORIES/MANUVAL LEVER.png",
        info: "Provides manual control of silo operations.",
        features: "Simple mechanism, heavy-duty metal body.",
      },
      {
        name: "Pneumatic Actuator",
        image: "/products/SILO ACCESSORIES/PENUMATIC ACTUATOR.png",
        info: "Automates valve operation using compressed air.",
        features: "Energy efficient, fast response.",
      },
      {
        name: "Pressure Relief Valve",
        image: "/products/SILO ACCESSORIES/PRESSURE RELIEF VALVE.png",
        info: "Protects silos from overpressure conditions.",
        features: "Spring-loaded, reliable venting.",
      },
    ],
  },
  {
    title: "Conveyor Spares",
    description:
      "Reliable replacement components engineered to reduce downtime and keep conveying systems efficient.",
    variants: [
      {
        name: "Chevron Belt",
        image: "/products/Conveyor Spares/CHEVRON BELT.png",
        info: "Used for inclined conveying of bulk materials.",
        features: "High grip, wear-resistant surface.",
      },
      {
        name: "Drum",
        image: "/products/Conveyor Spares/DRUM.png",
        info: "Drives or redirects conveyor belts.",
        features: "Heavy-duty construction, anti-corrosive.",
      },
      {
        name: "Gear Box for Conveyor",
        image: "/products/Conveyor Spares/GEAR BOX FOR CONVEYOR.png",
        info: "Transmits torque to conveyor drive systems.",
        features: "High efficiency, robust gear train.",
      },
      {
        name: "Impact Roller",
        image: "/products/Conveyor Spares/IMPACT ROLLERS.png",
        info: "Placed at loading points to absorb shock.",
        features: "Rubber-coated, long-lasting.",
      },
      {
        name: "Return Roller",
        image: "/products/Conveyor Spares/RETURN ROLLER.png",
        info: "Supports the belt return path.",
        features: "Smooth rotation, rustproof body.",
      },
      {
        name: "Guide Roller",
        image: "/products/Conveyor Spares/GUIDE ROLLERS.png",
        info: "Keeps conveyor belt aligned during movement.",
        features: "Self-centering, low friction.",
      },
      {
        name: "Plain Belt",
        image: "/products/Conveyor Spares/PLAIN BELT.png",
        info: "Standard flat belt for horizontal transport.",
        features: "Flexible, strong tensile fabric.",
      },
      {
        name: "Tail Pulley",
        image: "/products/Conveyor Spares/TAIL PULLEY.png",
        info: "Mounted at tail end for belt movement.",
        features: "Balanced and precision engineered.",
      },
    ],
  },
  {
    title: "RMC Spare Parts",
    description:
      "Essential batching plant spares that support smoother mixing, wear resistance, and dependable plant output.",
    variants: [
      {
        name: "Central Mixing Arm",
        image: "/products/RMC Spare Parts/Central Mixing Arm.png",
        info: "Crucial for homogenous mixing in RMC systems.",
        features: "Wear resistant, accurate design.",
      },
      {
        name: "Mixing Paddle",
        image: "/products/RMC Spare Parts/Mixing Paddle.png",
        info: "Mixes raw material in RMC drums.",
        features: "Tough and resistant to concrete abrasion.",
      },
      {
        name: "Right Mixing Arm",
        image: "/products/RMC Spare Parts/Right Mixing Arm.png",
        info: "Right-hand mixing support in central mixer.",
        features: "Hardened edges, high accuracy.",
      },
      {
        name: "Central Shovel",
        image: "/products/RMC Spare Parts/Central Shovel.png",
        info: "Feeds material centrally into the mixer.",
        features: "Heavy-duty construction, wide scoop.",
      },
    ],
  },
  {
    title: "Screw Conveyor and Spares",
    description:
      "Material movement systems and spare parts designed for powder and granular handling applications.",
    variants: [
      {
        name: "End Bearing",
        image: "/products/screwconveyor and spares/END BEARING.png",
        info: "Supports and stabilizes screw shaft ends.",
        features: "Greased, dust-sealed.",
      },
      {
        name: "Gear Box",
        image: "/products/screwconveyor and spares/GEAR BOX.png",
        info: "Controls conveyor torque and speed.",
        features: "Compact, sealed design.",
      },
      {
        name: "Hanger Bearing",
        image: "/products/screwconveyor and spares/HANGER BEARING.png",
        info: "Supports long screw shaft lengths.",
        features: "Self-aligning, easy to replace.",
      },
      {
        name: "Internal Screw",
        image: "/products/screwconveyor and spares/INTERNAL SCREW.png",
        info: "Primary moving component of the conveyor.",
        features: "Continuous welded blades.",
      },
      {
        name: "Motor",
        image: "/products/screwconveyor and spares/MOTOR.png",
        info: "Drives the screw conveyor system.",
        features: "Energy efficient, reliable startup.",
      },
      {
        name: "Screw Conveyor",
        image: "/products/screwconveyor and spares/SCREW CONVEYOR.png",
        info: "Used for horizontal or inclined material flow.",
        features: "Dustproof and maintenance friendly.",
      },
      {
        name: "Vertical Screw Conveyor",
        image: "/products/screwconveyor and spares/VERTICAL SCREW CONVEYOR.png",
        info: "Elevates powdery materials vertically.",
        features: "Compact layout, high throughput.",
      },
    ],
  },
  {
    title: "Dust Collector",
    description:
      "Compact dust control systems and filter elements that support cleaner, safer industrial environments.",
    variants: [
      {
        name: "Dust Collector Airjet Type",
        image: "/products/DUST COLLECTORS/1234AIRJET.png",
        info: "Captures and filters airborne dust particles.",
        features: "Powerful suction, low noise.",
      },
      {
        name: "Filter Element",
        image: "/products/DUST COLLECTORS/FILTER ELEMENTS.png",
        info: "Removes impurities from air flow.",
        features: "Fine mesh, replaceable cartridges.",
      },
      {
        name: "Vibrating Dust Collector",
        image: "/products/DUST COLLECTORS/VIBRATING DUST COLLECTOR.png",
        info: "Shakes off dust to maintain efficiency.",
        features: "Automatic cleaning, robust casing.",
      },
    ],
  },
  {
    title: "Bucket Elevator",
    description:
      "Vertical material handling solutions built for reliable transfer of bulk materials across plant levels.",
    variants: [
      {
        name: "Bucket Elevator",
        image: "/products/Bucket Elevator/BucketElevator.webp",
        info: "Lifts bulk material in vertical direction.",
        features: "Leak proof design, rugged frame.",
      },
      {
        name: "Vertical Bucket Elevator",
        image: "/products/Bucket Elevator/Vertical Bucket Elevator.png",
        info: "Designed for vertical elevation of fine materials.",
        features: "Compact and efficient for tall lifts.",
      },
    ],
  },
];

const Products = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleIndex = (index) => {
    const nextIndex = index === activeIndex ? null : index;
    setActiveIndex(nextIndex);

    if (nextIndex !== null) {
      setTimeout(() => {
        const productElement = document.getElementById(`product-${index}`);
        if (productElement) {
          productElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
    }
  };

  return (
    <>
      <SiteNavbar />
      <div className="min-h-screen bg-[linear-gradient(180deg,#fff7ed_0%,#ffffff_28%,#f5f5f4_100%)] text-gray-900">
        {/* <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            <div className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-[0_26px_55px_-44px_rgba(0,0,0,0.55)]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-xl text-orange-600">
                <FaBoxes />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-gray-900">
                Structured Categories
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                Categories are grouped to help customers quickly move from system
                type to exact component.
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-[0_26px_55px_-44px_rgba(0,0,0,0.55)]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-xl text-orange-600">
                <FaLayerGroup />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-gray-900">
                Practical Details
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                Every item includes a short application note and key feature
                summary for faster technical screening.
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-[0_26px_55px_-44px_rgba(0,0,0,0.55)]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-xl text-orange-600">
                <FaIndustry />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-gray-900">
                Built for Industry
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
                The range supports batching plants, silo systems, and material
                handling operations with dependable industrial components.
              </p>
            </div>
          </div>
        </section> */}

        <section
          id="product-categories"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-gray-900 sm:text-4xl">
                Products
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-7 text-gray-600">
              Open any category to review the available products and variants.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {productData.map((product, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  key={product.title}
                  id={`product-${index}`}
                  className="overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-[0_32px_80px_-56px_rgba(0,0,0,0.7)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleIndex(index)}
                    className="flex w-full flex-col gap-6 bg-[linear-gradient(135deg,#fff7ed_0%,#ffffff_72%)] px-6 py-6 text-left transition hover:bg-[linear-gradient(135deg,#ffedd5_0%,#ffffff_72%)] sm:px-8 sm:py-7 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-orange-600">
                          {product.variants.length} products
                        </span>
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-500">
                          <FaCheckCircle className="text-orange-500" />
                          Application-ready components
                        </span>
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
                        {product.title}
                      </h3>
                      <p className="mt-3 text-base leading-7 text-gray-600">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-start rounded-full border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-gray-800 shadow-sm lg:self-auto">
                      {isOpen ? "Hide Items" : "View Items"}
                      <FaChevronDown
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-stone-200 bg-stone-50 px-6 py-6 sm:px-8 sm:py-8">
                      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {product.variants.map((variant) => (
                          <div
                            key={variant.name}
                            className="group rounded-[1.6rem] border border-black/5 bg-white p-5 shadow-[0_24px_50px_-42px_rgba(0,0,0,0.65)] transition hover:-translate-y-1 hover:shadow-[0_32px_70px_-42px_rgba(249,115,22,0.35)]"
                          >
                            <div className="rounded-[1.35rem] bg-[linear-gradient(180deg,#fff7ed_0%,#ffffff_100%)] p-4">
                              <img
                                src={variant.image}
                                alt={variant.name}
                                className="h-56 w-full object-contain"
                              />
                            </div>
                            <h4 className="mt-5 text-xl font-semibold text-gray-900">
                              {variant.name}
                            </h4>
                            <p className="mt-3 text-sm leading-6 text-gray-600">
                              {variant.info}
                            </p>
                            <p className="mt-4 rounded-2xl bg-orange-50 px-4 py-3 text-sm font-medium leading-6 text-orange-700">
                              {variant.features}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="px-4 pb-4 sm:px-6">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] bg-[#111111] px-6 py-8 text-white shadow-[0_40px_100px_-52px_rgba(0,0,0,0.9)] sm:px-8 sm:py-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-300">
                  Need assistance
                </p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  Looking for a specific part or system configuration?
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
                  Share your application, quantity, or replacement requirement
                  and we will help you identify the right product fit.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Contact Our Team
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

export default Products;
