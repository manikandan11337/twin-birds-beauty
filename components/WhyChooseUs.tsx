"use client";

import { motion } from "framer-motion";
import { Award, Heart, Sparkles, Users } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Professional Expertise",
    desc: "Experienced beauty professionals delivering premium results.",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    desc: "Hundreds of happy clients trust Twin Birds Beauty Parlour.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    desc: "We use quality beauty products for long-lasting results.",
  },
  {
    icon: Users,
    title: "Personalized Care",
    desc: "Every client receives customized beauty solutions.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-[#0f0710]">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-yellow-400 uppercase tracking-[4px]">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            Beauty Beyond Expectations
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="
                  bg-white/5
                  backdrop-blur-xl
                  border border-white/10
                  rounded-3xl
                  p-8
                  text-center
                "
              >
                <Icon
                  size={50}
                  className="mx-auto text-yellow-400 mb-4"
                />

                <h3 className="text-white text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}