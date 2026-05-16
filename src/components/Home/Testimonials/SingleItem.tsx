import React from "react";
import { Testimonial } from "@/types/testimonial";
import Image from "next/image";

const StarRating = () => (
  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        width="14"
        height="14"
        viewBox="0 0 16 16"
        className="text-amber-400"
        fill="currentColor"
        aria-hidden
      >
        <path d="M8 1.5l1.76 3.57 3.94.57-2.85 2.78.67 3.92L8 10.13l-3.52 1.85.67-3.92-2.85-2.78 3.94-.57L8 1.5z" />
      </svg>
    ))}
  </div>
);

const SingleItem = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 transition-all duration-300 hover:border-slate-300 hover:shadow-[0_16px_48px_-20px_rgba(15,23,42,0.12)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <StarRating />
        <span className="text-3xl font-serif leading-none text-blue-200" aria-hidden>
          &ldquo;
        </span>
      </div>

      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">
        &ldquo;{testimonial.review}&rdquo;
      </p>

      <div className="flex items-center gap-3 border-t border-slate-100 pt-5">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-slate-100">
          <Image
            src={testimonial.authorImg}
            alt={testimonial.authorName}
            fill
            className="object-cover"
            sizes="48px"
          />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
            {testimonial.authorName}
          </h3>
          <p className="text-xs text-slate-500 sm:text-sm">{testimonial.authorRole}</p>
        </div>
      </div>
    </article>
  );
};

export default SingleItem;
