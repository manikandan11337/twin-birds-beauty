"use client";

import { motion } from "framer-motion";
import {
  Crown,
  Sparkles,
  Scissors,
  Flower2,
  Gem,
  Heart,
} from "lucide-react";

const services = [
  {
    title: "Bridal Makeup",
    icon: Crown,
    desc: "Luxury bridal makeup packages for weddings, receptions and special occasions.",
  },
  {
    title: "Mehendi Design",
    icon: Flower2,
    desc: "Elegant traditional and modern mehendi designs crafted beautifully.",
  },
  {
    title: "Hair Styling",
    icon: Scissors,
    desc: "Hair styling, haircut, smoothening, straightening and keratin treatments.",
  },
  {
    title: "Facial & Beauty Care",
    icon: Sparkles,
    desc: "Premium facials, cleanups, waxing and complete skin care services.",
  },
  {
    title: "Aari Work",
    icon: Gem,
    desc: "Beautiful custom embroidery and designer Aari work creations.",
  },
  {
    title: "Bangles Making",
    icon: Heart,
    desc: "Customized bridal bangles and matching accessories.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 px-6 bg-gradient-to-b from-[#0f0710] to-black"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-yellow-400 uppercase tracking-[4px] mb-3">
            Twin Birds Beauty Parlour
          </p>

          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Premium Beauty Services
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Experience luxury beauty treatments designed to make you look and feel extraordinary.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="
                  relative
                  overflow-hidden
                  rounded-3xl
                  border border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  p-8
                  group
                "
              >
                <div
                  className="
                    absolute
                    inset-0
                    opacity-0
                    group-hover:opacity-100
                    transition
                    bg-gradient-to-br
                    from-yellow-500/10
                    to-purple-500/10
                  "
                />

                <Icon
                  size={55}
                  className="
                    text-yellow-400
                    mb-6
                    relative z-10
                  "
                />

                <h3
                  className="
                    text-white
                    text-2xl
                    font-bold
                    mb-3
                    relative z-10
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    text-gray-300
                    relative z-10
                  "
                >
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}