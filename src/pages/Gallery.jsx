import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import SiteNavbar from "../components/SiteNavbar";
import SiteFooter from "../components/SiteFooter";

const images = Array.from({ length: 19 }, (_, i) => ({
  src: `/assets/Gallery/${i + 1}.jpg`,
  title: `Project View ${i + 1}`,
}));

const Gallery = () => {
  return (
    <>
      <SiteNavbar />
      <div className="min-h-screen bg-[linear-gradient(180deg,#fffaf5_0%,#ffffff_32%,#f5f5f4_100%)] text-gray-900">
        <section className="border-b border-stone-200/80 bg-[linear-gradient(180deg,rgba(255,247,237,0.95),rgba(255,255,255,0.98))]">
          <div className="mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-orange-600">
                Gallery
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-gray-900 sm:text-5xl">
                A simple showcase of our industrial projects and manufacturing work.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                Browse installation views, product structures, and site photos
                from Shree Samarth Engineering. The layout is kept clean so the
                visuals stay front and center.
              </p>
            </div>
          </div>
        </section>

        <section id="gallery-grid" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image) => (
              <figure
                key={image.src}
                className="group overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white shadow-[0_24px_60px_-48px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-42px_rgba(249,115,22,0.32)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-80"
                  />
                </div>
                <figcaption className="border-t border-stone-100 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-600">
                    Site Visual
                  </p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">
                    {image.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="px-4 pb-6 sm:px-6 sm:pb-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-stone-200 bg-white px-6 py-8 shadow-[0_28px_80px_-54px_rgba(0,0,0,0.45)] sm:px-8 sm:py-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
                  Need Similar Work?
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-gray-900 sm:text-4xl">
                  Let&apos;s discuss your project requirement.
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600">
                  We support manufacturing, installation planning, and product
                  selection for a wide range of industrial applications.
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

export default Gallery;
