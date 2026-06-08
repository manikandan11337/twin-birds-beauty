"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      <Image
        src="/images/hero.jpg"
        alt="Twin Birds Bridal Makeup"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="
          relative z-10
          h-full
          flex
          items-center
          max-w-7xl
          mx-auto
          px-6
        "
      >
        <div className="max-w-3xl">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="
              text-yellow-400
              uppercase
              tracking-[6px]
              mb-4
            "
          >
            Luxury Bridal Beauty Studio
          </motion.p>

          <h1
            className="
              text-white
              text-5xl
              md:text-7xl
              font-bold
              leading-tight
            "
          >
            Twin Birds
            <br />
            Beauty Parlour
          </h1>

          <p
            className="
              text-gray-200
              text-lg
              mt-6
              max-w-xl
            "
          >
            Bridal Makeup • Mehendi • Hair Styling • Beauty Care

            Premium beauty services in Neyveli designed to
            make every bride look unforgettable.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="https://wa.me/916383228795"
              target="_blank"
              rel="noopener noreferrer"
              className="
                px-8 py-4
                rounded-full
                bg-yellow-500
                text-black
                font-semibold
                hover:scale-105
                transition
              "
            >
              Book Appointment
            </a>

            <a
              href="#services"
              className="
                px-8 py-4
                rounded-full
                border
                border-white/20
                backdrop-blur-xl
                bg-white/10
                text-white
              "
            >
              Explore Services
            </a>

          </div>

        </div>
      </motion.div>

    </section>
  );
}