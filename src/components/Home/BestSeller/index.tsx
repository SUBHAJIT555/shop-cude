import React from "react";
import Link from "next/link";
import ProductItem from "@/components/Common/ProductItem";
import { Product } from "@/types/product";

interface BestSellerProps {
  products: Product[];
}

const BestSeller = ({ products }: BestSellerProps) => {
  return (
    <section className="overflow-hidden pt-15 pb-5">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        <div className="mb-7 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-1.5 flex w-fit items-center gap-2.5 rounded-xl border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm font-semibold text-blue-700 shadow-md">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M10 2.5L12.1 7.4L17.5 8.1L13.75 11.9L14.6 17.3L10 14.8L5.4 17.3L6.25 11.9L2.5 8.1L7.9 7.4L10 2.5Z"
                  stroke="#3C50E0"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              | &nbsp; Best Sellers 
            </span>
            <h2 className="text-xl font-semibold text-dark xl:text-heading-5">
            Customer Favourites
            </h2>
           
          </div>

          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-t from-blue-700 to-blue-400 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue-400/40 transition-all duration-200 hover:opacity-90 active:scale-[0.98] sm:text-base"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-7.5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <ProductItem item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
