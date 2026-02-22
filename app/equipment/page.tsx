"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Equipment() {
  const equipmentSections = [
    {
      title: "Tracking Car – ISUZU V-Cross with Process Trailer",
      image: "/equipment1.jpg",
      description: `ISUZU V-Cross Tracking car with Automatic 4-wheel drive and process trailer equipped with individual wheel braking & suspension system gives precise control while filming heavier loads.

Jib mounted on the cabin offers:
• 360-degree coverage
• Front follow to back shots
• Height and angle flexibility
• Versatile action shots`,
    },
    {
      title: "Polaris ATV",
      image: "/equipment2.jpg",
      description: `POLARIS ATV equipped with a powerful engine, designed to carry heavier loads into tighter and hard-to-reach spaces while accommodating the crew needed for a shot.`,
    },
    {
      title: "Flowcine – The Black",
      image: "/equipment3.jpg",
      description: `A 3-axis dampening system with additional vibration mount for stabilizing roll and tilt errors as well as vertical motion and vibrations.

Hardmount system for vehicles such as cars, ATVs, boats and snowmobiles.`,
    },
    {
      title: "MoVI Pro",
      image: "/equipment4.jpg",
      description: `Powerful, versatile & reliable camera movement system with integrated FIZ control.`,
    },
    {
      title: "MoVI XL",
      image: "/equipment5.jpg",
      description: `Heavy payload stabilizer built for demanding cinematic productions.`,
    },
    {
      title: "MoVI Controller",
      image: "/equipment6.jpg",
      description: `Professional remote control system for precise gimbal operation.`,
    },
    {
      title: "MoVI Controller with MoVI Wheels",
      image: "/equipment7.jpg",
      description: `Paired with MoVI Wheels for smooth & fluid gimbal operation.`,
    },
    {
      title: "FRX Pro",
      image: "/equipment8.jpg",
      description: `Extends communication range between remote devices and gimbal systems.`,
    },
    {
      title: "Speed Line Cable Cam",
      image: "/equipment9.jpg",
      description: `Filmmaker’s first choice for accurate, smooth and repeatable movement in tight or no-fly areas.

• Payload: 77 lbs  
• Speed: 30 mph`,
    },
    {
      title: "Cinetica NU.TRON",
      image: "/equipment10.jpg",
      description: `Provides intuitive, weightless camera movement.

• Max payload: 20kg  
• Horizontal range: 5m  
• Vertical range: 3.6m`,
    },
    {
      title: "Flexbot 2.0 by D2 Motion",
      image: "/equipment11.jpg",
      description: `Flexible robotic motion control system.

• 1.9m Reach  
• 3.8m Travel  
• 20kg Payload  
• 6-axis control`,
    },
  ];

  return (
    <main className="bg-black text-white pt-24 md:pt-32">

      {/* HERO */}
      <section className="relative h-[50vh] md:h-[80vh] flex items-center justify-center text-center px-6">
        <div
          className="absolute inset-0 bg-center bg-cover scale-105"
          style={{ backgroundImage: `url(/equipment1.jpg)` }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-orange-500 tracking-widest">
            OUR EQUIPMENT
          </h1>
          <p className="mt-4 md:mt-6 text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mx-auto">
            Precision engineered camera motion systems trusted by filmmakers.
          </p>
        </motion.div>
      </section>

      {/* EQUIPMENT SECTIONS */}
      {equipmentSections.map((item, index) => (
        <section
          key={index}
          className="flex flex-col md:flex-row items-center gap-10 md:gap-16 px-6 md:px-16 py-16 md:py-28 border-b border-zinc-800"
        >
          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`w-full md:w-1/2 relative h-[250px] sm:h-[350px] md:h-[450px] rounded-xl overflow-hidden shadow-2xl ${
              index % 2 !== 0 ? "md:order-2" : ""
            }`}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
            />
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? 80 : -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 space-y-4 md:space-y-6"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-orange-400">
              {item.title}
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </motion.div>
        </section>
      ))}

    </main>
  );
}