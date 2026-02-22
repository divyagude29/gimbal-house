"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="bg-black text-white pt-24 md:pt-32 min-h-screen">

      {/* HERO SECTION */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-orange-500 tracking-widest">
            CONTACT US
          </h1>

          <p className="mt-4 md:mt-6 text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mx-auto">
            Let’s create dynamic cinematic motion together.
          </p>
        </motion.div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-6 md:px-16 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">

        {/* LEFT SIDE INFO */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-2xl md:text-3xl text-orange-400 font-semibold">
            Get In Touch
          </h2>

          <div className="space-y-6 text-gray-300 text-sm md:text-base">

            <div>
              <h3 className="text-white font-medium">Founder</h3>
              <p>Nageshwar Rao Gude</p>
            </div>

            <div>
              <h3 className="text-white font-medium">Email</h3>
              <a
                href="mailto:gnrao1972@gmail.com"
                className="hover:text-orange-500 transition"
              >
                gnrao1972@gmail.com
              </a>
            </div>

            <div>
              <h3 className="text-white font-medium">Phone</h3>
              <p>
                <a
                  href="tel:+919848027434"
                  className="hover:text-orange-500 transition block"
                >
                  +91 9848027434
                </a>
                <a
                  href="tel:+919121017434"
                  className="hover:text-orange-500 transition block mt-1"
                >
                  +91 9121017434
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-white font-medium">Instagram</h3>
              <a
                href="https://www.instagram.com/gimbal.house/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-500 transition"
              >
                @gimbalhouse
              </a>
            </div>

            <div>
              <h3 className="text-white font-medium">Facebook</h3>
              <a
                href="https://www.facebook.com/gimbalhouse/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-500 transition"
              >
                Gimbal House
              </a>
            </div>

          </div>
        </motion.div>

        {/* RIGHT SIDE WHATSAPP SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-zinc-900 p-6 md:p-10 rounded-2xl shadow-2xl text-center flex flex-col justify-center"
        >
          <h2 className="text-xl md:text-2xl text-orange-400 font-semibold mb-4 md:mb-6">
            Instant Inquiry
          </h2>

          <p className="text-gray-300 text-sm md:text-base mb-6 md:mb-8">
            Tap below to instantly connect with Gimbal House on WhatsApp.
          </p>

          <a
            href="https://wa.me/919848027434?text=Hello%20Gimbal%20House,%20I%20would%20like%20to%20inquire%20about%20your%20equipment."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-500 hover:bg-green-600 transition px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold tracking-widest text-black text-sm md:text-base"
          >
            CHAT ON WHATSAPP
          </a>
        </motion.div>

      </section>

    </main>
  );
}