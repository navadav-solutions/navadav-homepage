"use client";

import { useState } from "react";
import { getAssetPath } from "@/app/utils/assets";
import Image from "next/image";
import { customersData } from "@/app/data/customersData";

const CustomerHero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? customersData.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === customersData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentCustomer = customersData[currentIndex];

  return (
    <section className="w-[90%] mx-auto py-8">
      <div className="relative">
        <div className="flex flex-col lg:flex-row gap-10 w-full bg-[#F1F2F9] mx-auto rounded-[24px] lg:py-[64px] lg:px-[72px] p-[24px] relative overflow-hidden">
          <div
            key={currentCustomer.id}
            className="flex flex-col lg:flex-row items-center gap-10 w-full animate-fade-in"
          >
            <div className="w-full lg:w-[465px] max-w-[465px] h-[240px] sm:h-[320px] lg:h-[392px] shrink-0 bg-white rounded-[53px] p-6 flex items-center justify-center overflow-hidden">
              <Image
                src={currentCustomer.backgroundImage}
                alt={`${currentCustomer.company} logo`}
                width={465}
                height={392}
                className="object-contain w-full h-full"
              />
            </div>

            <div className="flex-1 flex flex-col items-start justify-start">
              <div>
                <Image
                  src={getAssetPath("/icons/ui/quote.svg")}
                  alt="Quote Icon"
                  width={115}
                  height={115}
                  className="lg:w-[96px] w-[64px] h-auto"
                />
              </div>
              <p className="lg:text-[26px] xl:text-[28px] text-[20px] leading-snug font-[500] lg:w-[92%] w-full text-[#53535B] mt-2 mb-6">
                {currentCustomer.quote}
              </p>
              <div className="flex flex-wrap items-center justify-start gap-3 mt-auto">
                <p className="lg:text-[16px] text-[14px] font-[400] text-gray-600">
                  <b>{currentCustomer.author}</b> {currentCustomer.role}
                </p>
                <Image
                  src={currentCustomer.companyLogo}
                  alt={`${currentCustomer.company} Badge`}
                  width={160}
                  height={40}
                  className="h-7 lg:h-8 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          {customersData.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-3 top-1/2 cursor-pointer lg:-translate-y-1/2 -translate-y-1/1  bg-white/80 hover:bg-white hover:scale-105 rounded-full p-3 shadow-lg transition-all z-10"
                aria-label="Testimonio anterior"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15 18L9 12L15 6"
                    stroke="#1f2937"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 cursor-pointer lg:-translate-y-1/2 -translate-y-1/1 bg-white/80 hover:bg-white hover:scale-105 rounded-full p-3 shadow-lg transition-all z-10"
                aria-label="Siguiente testimonio"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 18L15 12L9 6"
                    stroke="#1f2937"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          )}
        </div>

        {customersData.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {customersData.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-8 bg-blue-500"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Ir al testimonio ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CustomerHero;