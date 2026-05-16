"use client";
import Image from "next/image";
import { usePreviewSlider } from "@/app/context/PreviewSliderContext";
import { useAppSelector } from "@/redux/store";

const PreviewSliderModal = () => {
  const { closePreviewModal, isModalPreviewOpen } = usePreviewSlider();
  const product = useAppSelector((state) => state.productDetailsReducer.value);

  if (!isModalPreviewOpen || !product?.img) return null;

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/20 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Product image preview"
    >
      <button
        onClick={closePreviewModal}
        aria-label="Close image preview"
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-dark shadow-md border border-neutral-600 transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
      >
        <svg
          className="fill-current"
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14.3108 13L19.2291 8.08167C19.5866 7.72417 19.5866 7.12833 19.2291 6.77083C19.0543 6.59895 18.8189 6.50262 18.5737 6.50262C18.3285 6.50262 18.0932 6.59895 17.9183 6.77083L13 11.6892L8.08164 6.77083C7.90679 6.59895 7.67142 6.50262 7.42623 6.50262C7.18104 6.50262 6.94566 6.59895 6.77081 6.77083C6.41331 7.12833 6.41331 7.72417 6.77081 8.08167L11.6891 13L6.77081 17.9183C6.41331 18.2758 6.41331 18.8717 6.77081 19.2292C7.12831 19.5867 7.72414 19.5867 8.08164 19.2292L13 14.3108L17.9183 19.2292C18.2758 19.5867 18.8716 19.5867 19.2291 19.2292C19.5866 18.8717 19.5866 18.2758 19.2291 17.9183L14.3108 13Z"
            fill=""
          />
        </svg>
      </button>

      <div className="relative flex max-h-[90vh] max-w-[90vw] flex-col items-center justify-center">
        <Image
          src={product.img}
          alt={product.title || "Product image"}
          width={800}
          height={800}
          unoptimized
          className="max-h-[85vh] w-auto max-w-full object-contain"
          sizes="90vw"
          priority
        />
        {product.title && (
          <p className="mt-4 max-w-lg text-center text-base md:text-lg text-dark font-medium">{product.title}</p>
        )}
      </div>
    </div>
  );
};

export default PreviewSliderModal;
