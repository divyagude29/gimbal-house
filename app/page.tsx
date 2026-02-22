"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Home() {
  const images = [
    "/slide1.jpg",
    "/slide2.jpg",
    "/slide3.jpg",
    "/slide4.jpg",
    "/slide5.jpg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-black text-white pt-24 md:pt-32">

      {/* HERO SECTION */}
      <section className="px-6 md:px-10 flex flex-col md:flex-row items-center gap-12 min-h-[80vh]">

        {/* Slideshow */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative w-full max-w-[500px] h-[250px] sm:h-[350px] md:h-[400px] overflow-hidden rounded-xl shadow-2xl">

            {images.map((src, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === current ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={src}
                  alt={`Slide ${index}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}

          </div>
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-left">

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-widest">
            GIMBAL
          </h1>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-widest text-orange-500">
            HOUSE
          </h1>

          <p className="mt-6 text-sm md:text-base text-gray-300 leading-relaxed max-w-lg mx-auto md:mx-0">
            Gimbal House is a rental company with in-house operators,
            collaborating with feature films, ad-films & media firms
            to create stabilized camera movements.
          </p>

        </div>

      </section>

      {/* BROCHURE SECTION */}
      <section className="bg-zinc-900 py-20 px-6 md:px-16 text-center">

        <h2 className="text-2xl md:text-4xl font-semibold text-orange-400 tracking-widest">
          COMPANY BROCHURE
        </h2>

        <p className="mt-6 text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
          Download our official Gimbal House brochure to explore our complete
          equipment lineup, motion systems, and production capabilities.
        </p>

        <a
          href="/gimbal-house-brochure.pdf"
          download
          className="inline-block mt-10 bg-orange-500 hover:bg-orange-600 transition px-8 py-4 rounded-xl font-semibold tracking-widest"
        >
          DOWNLOAD BROCHURE
        </a>

      </section>

    </main>
  );
}