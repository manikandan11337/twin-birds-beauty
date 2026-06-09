"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const galleryImages = [
  { src: "/images/bridal1.jpg", title: "Bridal Makeup" },
  { src: "/images/bridal2.jpg", title: "Wedding Look" },
  { src: "/images/bridal4.jpg", title: "Premium Bridal Look" },
  { src: "/images/mehendi.jpg", title: "Mehendi Art" },
  { src: "/images/hair.jpg", title: "Hair Styling" },
  { src: "/images/aariwork.jpg", title: "Aari Work Collection" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  return (
    <section
      id="gallery"
      className="py-24 px-6 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-yellow-400 uppercase tracking-[4px]">
            Follow Our Journey
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            Instagram Gallery
          </h2>

          <p className="text-gray-400 mt-4">
            Twin Birds Beauty Parlour Portfolio
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              onClick={() => setSelectedImage(image.src)}
              whileHover={{ scale: 1.03 }}
              className="
                relative
                aspect-square
                overflow-hidden
                rounded-2xl
                group
                cursor-pointer
              "
            >
              <Image
                src={image.src}
                alt={image.title}
                fill
                className="
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-110
                "
              />

              <div
                className="
                  absolute inset-0
                  bg-black/0
                  group-hover:bg-black/50
                  transition-all
                  duration-500
                "
              />

              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  right-0
                  p-4
                  translate-y-full
                  group-hover:translate-y-0
                  transition-transform
                  duration-500
                "
              >
                <p className="text-white font-semibold">
                  {image.title}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
      <AnimatePresence>
  {selectedImage && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedImage(null)}
      className="
        fixed
        inset-0
        bg-black/95
        z-[999]
        flex
        items-center
        justify-center
        p-6
      "
    >
      <button
        className="
          absolute
          top-6
          right-6
          text-white
        "
      >
        <X size={36} />
      </button>

      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        className="
          relative
          w-full
          max-w-5xl
          h-[80vh]
        "
      >
        <Image
          src={selectedImage}
          alt="Gallery Image"
          fill
          className="object-contain"
        />
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </section>
  );
}