import React from "react";
import Image from "next/image";
import Link from "next/link";

const PromoBanner = () => {
  return (
    <section className="overflow-hidden pt-15 pb-5">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        {/* Section title — matches New Arrivals / Categories */}
        <div className="mb-8 sm:mb-10">
          <span className="flex items-center gap-2.5 text-blue-700 font-semibold mb-1.5 border border-neutral-300 w-fit px-4 py-2 rounded-xl bg-neutral-100 shadow-md">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M10 2.5L12.5 7.5H17.5L13.75 11.25L15 16.25L10 13.75L5 16.25L6.25 11.25L2.5 7.5H7.5L10 2.5Z"
                stroke="#3C50E0"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            | &nbsp; Deals
          </span>
          <h2 className="font-semibold text-xl xl:text-heading-5 text-dark">
            Special Offers &amp; Collections
          </h2>
        </div>

        {/* Featured promo */}
        <div className="relative mb-6 sm:mb-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_16px_48px_-24px_rgba(15,23,42,0.12)]">
          <div className="flex flex-col lg:flex-row lg:items-stretch">
            <div className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:py-14 lg:pr-6">
              <span className="mb-3 inline-flex w-fit items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                Limited time
              </span>
              <p className="mb-2 text-sm font-medium text-slate-500">
                Electronics, books, stationery &amp; garments
              </p>
              <h3 className="mb-4 font-semibold text-2xl sm:text-3xl text-dark tracking-tight leading-tight">
                Up to 30% off — electronics, books &amp; more
              </h3>
              <p className="mb-8 max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
                Shop mobile accessories, smart gadgets, computer accessories, home
                electronics, books, stationery, and fashion. Quality products at great
                prices, delivered across India.
              </p>
              <Link
                href="/shop"
                className="inline-flex w-fit items-center justify-center rounded-xl bg-gradient-to-t from-blue-700 to-blue-400 px-7 py-3 text-sm sm:text-base font-medium text-white shadow-lg shadow-blue-400/40 transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              >
                Shop Now
              </Link>
            </div>

            <div className="relative flex min-h-[220px] items-end justify-center border m-5 border-dashed rounded-xl lg:min-h-0 lg:w-[42%] lg:shrink-0">
              <Image
                src="/images/HomePageImages/6.webp"
                alt="Electronics and accessories promotion"
                width={340}
                height={380}
                className="relative z-1 h-auto w-[min(100%,280px)] object-contain sm:w-[min(100%,320px)] lg:absolute lg:bottom-0 lg:right-6 lg:w-auto lg:max-w-none xl:right-10"
              />
            </div>
          </div>
        </div>

        {/* Secondary promos */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Books & stationery */}
          <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-slate-300 hover:shadow-[0_16px_48px_-20px_rgba(15,23,42,0.15)] sm:flex-row sm:items-center">
            <div className="relative flex h-44 shrink-0 items-center justify-center sm:h-auto sm:w-[42%]">
              <Image
                src="/images/HomePageImages/7.webp"
                alt="Books and stationery"
                width={200}
                height={200}
                className="h-36 w-36 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-40 sm:w-40"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center px-6 py-8 sm:py-10 sm:pl-4 sm:pr-8">
              <span className="mb-1.5 text-sm font-medium text-slate-500">
                Books &amp; stationery
              </span>
              <h3 className="mb-2 font-semibold text-xl text-dark tracking-tight">
                Office essentials
              </h3>
              <p className="mb-6 text-sm font-semibold text-blue-700">
                Flat 20% off — great value
              </p>
              <Link
                href="/shop"
                className="inline-flex w-fit items-center justify-center rounded-xl bg-gradient-to-t from-blue-700 to-blue-400 px-6 py-2.5 text-sm font-medium text-white shadow-md shadow-blue-400/30 transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              >
                Shop Now
              </Link>
            </div>
          </div>

          {/* Fashion */}
          <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-slate-300 hover:shadow-[0_16px_48px_-20px_rgba(15,23,42,0.15)] sm:flex-row sm:items-center">
            <div className="flex flex-1 flex-col justify-center px-6 py-8 sm:py-10 sm:pl-8 sm:pr-4 order-2 sm:order-1">
              <span className="mb-1.5 text-sm font-medium text-slate-500">
                Men&apos;s, women&apos;s &amp; kids&apos; wear
              </span>
              <h3 className="mb-2 font-semibold text-xl text-dark tracking-tight">
                Up to{" "}
                <span className="text-blue-700">40%</span> off
              </h3>
              <p className="mb-6 max-w-xs text-sm text-slate-600 leading-relaxed">
                Fresh styles in garments for the whole family. Quality fabric, great
                fits at honest prices.
              </p>
              <Link
                href="/shop"
                className="inline-flex w-fit items-center justify-center rounded-xl bg-gradient-to-t from-blue-700 to-blue-400 px-6 py-2.5 text-sm font-medium text-white shadow-md shadow-blue-400/30 transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              >
                Shop Now
              </Link>
            </div>
            <div className="relative flex h-44 shrink-0 items-center justify-center order-1 sm:order-2 sm:h-auto sm:w-[42%]">
              <Image
                src="/images/HomePageImages/5.webp"
                alt="Fashion and garments"
                width={200}
                height={200}
                className="h-36 w-36 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-40 sm:w-40"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
