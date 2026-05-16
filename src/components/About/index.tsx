import React from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "../Common/Breadcrumb";
import { siteConfig } from "@/config/site";

const WHY_CHOOSE = [
  {
    title: "Quality guaranteed",
    description:
      "Every product is curated for Indian customers—electronics, stationery, books, and garments that meet our quality standards.",
    icon: (
      <path
        d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Easy returns",
    description:
      "Shop with confidence—our 7-day return policy and simple process are designed for Indian shoppers.",
    icon: (
      <path
        d="M3 3H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19M9 21C9.55228 21 10 20.5523 10 20C10 19.4477 9.55228 19 9 19C8.44772 19 8 19.4477 8 20C8 20.5523 8.44772 21 9 21ZM20 21C20.5523 21 21 20.5523 21 20C21 19.4477 20.5523 19 20 19C19.4477 19 19 19.4477 19 20C19 20.5523 19.4477 21 20 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Delivery across India",
    description:
      "We ship nationwide. Free delivery on orders above ₹499 so you get more value on every purchase.",
    icon: (
      <path
        d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Secure payments",
    description:
      "Pay safely with UPI, cards, and more. Your data is protected with secure encryption.",
    icon: (
      <>
        <path
          d="M18 8A6 6 0 0 0 6 8C6 11.3137 12 19.3137 12 19.3137C12 19.3137 18 11.3137 18 8Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 10C13.1046 10 14 9.10457 14 8C14 6.89543 13.1046 6 12 6C10.8954 6 10 6.89543 10 8C10 9.10457 10.8954 10 12 10Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    title: "India-focused support",
    description:
      "Our support team understands Indian shoppers. Reach out anytime for help when you need it.",
    icon: (
      <path
        d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Honest prices",
    description:
      "No inflated prices—fair value on electronics, books, stationery, and garments for every budget.",
    icon: (
      <path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
] as const;

const IconBox = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      {children}
    </svg>
  </div>
);

const About = () => {
  const { brand } = siteConfig;

  return (
    <>
      <Breadcrumb title="About Us" pages={["about"]} />

      <section className="overflow-hidden bg-slate-50 pb-20 pt-8 lg:pt-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section intro */}
          <div className="mb-10">
            <span className="mb-1.5 flex w-fit items-center gap-2.5 rounded-xl border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm font-semibold text-blue-700 shadow-md">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path
                  d="M10 10C11.3807 10 12.5 8.88071 12.5 7.5C12.5 6.11929 11.3807 5 10 5C8.61929 5 7.5 6.11929 7.5 7.5C7.5 8.88071 8.61929 10 10 10Z"
                  stroke="#3C50E0"
                  strokeWidth="1.5"
                />
                <path
                  d="M3.33325 16.6667C3.33325 14.0474 6.17488 11.6667 9.99992 11.6667C13.825 11.6667 16.6666 14.0474 16.6666 16.6667"
                  stroke="#3C50E0"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              | &nbsp; About
            </span>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-dark sm:text-3xl xl:text-4xl">
              Built for Indian shoppers
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {brand.name} is a homegrown brand offering electronics, stationery, books, and garments at honest
              prices—with quality, value, and reliable service across India.
            </p>
          </div>

          {/* Hero */}
          <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_16px_48px_-24px_rgba(15,23,42,0.12)]">
            <div className="flex flex-col lg:flex-row lg:items-stretch">
              <div className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-10 lg:py-12">
                <span className="mb-3 inline-flex w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                  Welcome
                </span>
                <h2 className="mb-4 text-2xl font-semibold tracking-tight text-dark sm:text-3xl">
                  Shop smart with {brand.name}
                </h2>
                <p className="mb-8 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  From mobile accessories and smart gadgets to books, stationery, and fashion—we bring everyday
                  essentials together in one trusted place, designed for how India shops.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center rounded-xl bg-gradient-to-t from-blue-700 to-blue-400 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue-400/40 transition-all hover:opacity-90 active:scale-[0.98] sm:text-base"
                  >
                    Explore products
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:text-base"
                  >
                    Contact us
                  </Link>
                </div>
              </div>

              <div className="relative flex min-h-[240px] items-end justify-center bg-gradient-to-br from-slate-50 to-blue-50/50 lg:min-h-0 lg:w-[42%] lg:shrink-0">
                <Image
                  src="/images/HomePageImages/1.webp"
                  alt={`${brand.name} — electronics, books, and more`}
                  width={360}
                  height={360}
                  className="relative z-1 h-auto w-[min(100%,300px)] object-contain lg:absolute lg:bottom-0 lg:right-8 lg:w-auto xl:right-12"
                />
              </div>
            </div>
          </div>

          {/* Our story */}
          <div className="mb-8 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10">
            <h2 className="mb-6 text-xl font-semibold tracking-tight text-dark sm:text-2xl">Our story</h2>
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                {brand.name} was born in India with one goal: to give customers a trusted place to shop for
                electronics, stationery, books, and fashion at honest prices. We started as a small team focused on
                the Indian market and have grown by putting quality and customer trust first.
              </p>
              <p>
                We work with trusted suppliers and brands to bring you mobile accessories, smart gadgets, computer
                accessories, home electronics, books, stationery, and apparel for men, women, and kids. Every product
                is chosen with Indian homes and budgets in mind.
              </p>
              <p>
                As an Indian brand, we understand what you need: reliable delivery across the country, easy returns,
                secure payments including UPI and cards, and support when you need it. We are here to serve India,
                one order at a time.
              </p>
            </div>
          </div>

          {/* Mission & values */}
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 transition-all duration-300 hover:border-slate-300 hover:shadow-[0_16px_48px_-20px_rgba(15,23,42,0.12)]">
              <div className="mb-4 flex items-center gap-4">
                <IconBox>
                  <path
                    d="M12 2L2 7L12 12L22 7L12 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2 17L12 22L22 17M2 12L12 17L22 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </IconBox>
                <h3 className="text-lg font-semibold text-dark">Our mission</h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                To be India&apos;s trusted everyday store—offering quality electronics, stationery, books, and garments
                at honest prices, with safe payments and service that puts Indian customers first.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 transition-all duration-300 hover:border-slate-300 hover:shadow-[0_16px_48px_-20px_rgba(15,23,42,0.12)]">
              <div className="mb-4 flex items-center gap-4">
                <IconBox>
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </IconBox>
                <h3 className="text-lg font-semibold text-dark">Our values</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 sm:text-base">
                {[
                  "Made for India—products and service built for Indian needs",
                  "Quality and value—curated range at honest prices",
                  "Transparency and trust—clear pricing, no hidden charges",
                  "Reliable delivery and easy returns across India",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why choose us */}
          <div className="mb-8 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10">
            <h2 className="mb-2 text-xl font-semibold tracking-tight text-dark sm:text-2xl">
              Why choose {brand.name}?
            </h2>
            <p className="mb-8 max-w-2xl text-sm text-slate-600 sm:text-base">
              Everything we do is shaped around trust, value, and a shopping experience that feels simple and familiar.
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 transition-colors hover:border-slate-200 hover:bg-white"
                >
                  <IconBox>{item.icon}</IconBox>
                  <h3 className="mb-2 mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10">
            <h2 className="mb-2 text-xl font-semibold tracking-tight text-dark sm:text-2xl">Get in touch</h2>
            <p className="mb-8 max-w-2xl text-sm text-slate-600 sm:text-base">
              We&apos;d love to hear from you. Your feedback and questions matter—our team is here to help.
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50/50 p-5">
                <IconBox>
                  <path
                    d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </IconBox>
                <div>
                  <h3 className="mb-1 text-sm font-semibold text-slate-900">Email</h3>
                  <a
                    href={`mailto:${brand.email.general}`}
                    className="text-sm text-blue-700 transition-colors hover:text-blue-800"
                  >
                    {brand.email.general}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50/50 p-5">
                <IconBox>
                  <path
                    d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </IconBox>
                <div>
                  <h3 className="mb-1 text-sm font-semibold text-slate-900">Phone</h3>
                  <a
                    href={`tel:${brand.phone.replace(/\s/g, "")}`}
                    className="text-sm text-blue-700 transition-colors hover:text-blue-800"
                  >
                    {brand.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50/50 p-5 md:col-span-1">
                <IconBox>
                  <>
                    <path
                      d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                </IconBox>
                <div>
                  <h3 className="mb-1 text-sm font-semibold text-slate-900">Address</h3>
                  <p className="text-sm text-slate-600">{brand.address.full}</p>
                  <p className="mt-1 text-xs text-slate-500">{brand.businessHours}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-t from-blue-700 to-blue-400 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue-400/40 transition-all hover:opacity-90 active:scale-[0.98]"
              >
                Contact us
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300"
              >
                Start shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
