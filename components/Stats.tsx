"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "500+",
    label: "Happy Clients",
  },
  {
    number: "200+",
    label: "Bridal Makeovers",
  },
  {
    number: "5+",
    label: "Years Experience",
  },
  {
    number: "100%",
    label: "Customer Satisfaction",
  },
];

export default function Stats() {
  return (
    <section className="py-24 px-6 bg-[#120812]">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="
                text-center
                bg-white/5
                backdrop-blur-xl
                border border-white/10
                rounded-3xl
                p-8
              "
            >
              <h3 className="text-5xl font-bold text-yellow-400">
                {item.number}
              </h3>

              <p className="text-gray-400 mt-3">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}