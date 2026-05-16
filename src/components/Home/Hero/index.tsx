import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

// Replace with your own hero image later
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1920&q=80";

const Hero = () => {
  return (
    <section className="relative w-full mx-auto h-screen min-h-screen bg-white flex items-end overflow-hidden">
      {/* Background image — masked so it fades at bottom & left */}
      <div className="absolute inset-0 hero-bg-mask">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-[center_30%] sm:object-center"
          sizes="100vw"
        />
      </div>

      {/* Extra soft fade into white (matches reference vignette) */}
      <div className="absolute inset-0 hero-bg-fade pointer-events-none" aria-hidden />

      {/* Content */}
      <div className="relative z-1 w-full max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0 pb-16 sm:pb-20 lg:pb-28">
        <div className="max-w-5xl capitalize">
          <h1 className="text-[2rem] sm:text-[2.25rem] lg:text-[3.25rem] font-semibold text-dark tracking-tighter leading-tight mb-5">
            Shop smart, live better with Shop Cube <br />
            Discover the unexpected .
          </h1>
     

          <p className="text-base sm:text-lg text-dark mb-9 leading-relaxed max-w-md capitalize font-medium">
            {siteConfig.brand.name} — electronics, books, stationery, and fashion.
            Quality products, honest prices, fast delivery across India.
          </p>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-t from-blue-700 to-blue-400 text-white font-medium text-base sm:text-lg px-6 py-3 hover:opacity-90 transition-opacity shadow-lg shadow-blue-400 shadow-offset-2 shadow-blur-2xl active:scale-95 ease-in-out duration-200"
            >
              Shop Now
            </Link>
            {/* <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-dark font-medium text-sm hover:opacity-60 transition-opacity"
            >
              Browse categories
              <span aria-hidden>→</span>
            </Link> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
