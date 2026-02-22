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
    <main className="bg-black text-white min-h-screen pt-24 md:pt-32">

      <div className="px-6 md:px-10 flex flex-col md:flex-row items-center gap-12">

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

          <div className="mt-6 md:mt-10">
            <h2 className="text-lg md:text-xl text-orange-500 tracking-widest">
              ABOUT
            </h2>

            <p className="mt-4 text-sm md:text-base text-gray-300 leading-relaxed max-w-lg mx-auto md:mx-0">
              Gimbal House is a rental company, with inhouse operators,
              who collaborate with feature films, ad-films & media firms
              to create stabilised camera movements.
            </p>

            <p className="mt-4 italic text-gray-500 text-sm md:text-base">
              Founded by Nageshwar Rao Gude
            </p>
          </div>

        </div>

      </div>

    </main>
  );
}