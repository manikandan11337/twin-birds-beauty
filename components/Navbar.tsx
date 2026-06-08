"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="
        fixed top-0 left-0 w-full z-50
        backdrop-blur-xl
        bg-white/10
        border-b border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-white text-2xl font-bold">
          Twin Birds Beauty Parlour
        </h1>

        <button
          className="
            bg-gradient-to-r
            from-yellow-500
            to-yellow-300
            text-black
            px-5 py-2
            rounded-full
            font-semibold
          "
        >
          Book Now
        </button>
      </div>
    </motion.nav>
  );
}