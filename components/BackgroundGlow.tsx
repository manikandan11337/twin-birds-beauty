"use client";

import { motion } from "framer-motion";

export default function BackgroundGlow() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
        className="
          absolute
          top-20
          left-20
          w-96
          h-96
          bg-yellow-500/20
          blur-[120px]
          rounded-full
        "
      />

      <motion.div
        animate={{
          x: [0, -150, 0],
          y: [0, 120, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-20
          right-20
          w-[500px]
          h-[500px]
          bg-pink-500/10
          blur-[150px]
          rounded-full
        "
      />

      <motion.div
        animate={{
          y: [0, -80, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[400px]
          h-[400px]
          bg-yellow-300/10
          blur-[120px]
          rounded-full
        "
      />
    </div>
  );
}