"use client";

import { MapPin } from "lucide-react";

export default function Location() {
  return (
    <section
      id="location"
      className="py-24 px-6 bg-black"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-yellow-400 uppercase tracking-[4px]">
            Visit Us
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            Find Our Beauty Studio
          </h2>

          <p className="text-gray-400 mt-4">
            Twin Birds Beauty Parlour, Neyveli
          </p>
        </div>

        <div
          className="
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            rounded-3xl
            overflow-hidden
          "
        >
          <iframe
            src="https://maps.google.com/maps?q=11.619624,79.549998&z=15&output=embed"
            width="100%"
            height="500"
            loading="lazy"
          />

        </div>

        <div className="text-center mt-8">
          <a
            href="https://maps.app.goo.gl/JPsMUxQVmN8PaeqL7"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-3
              px-8
              py-4
              rounded-full
              bg-gradient-to-r
              from-yellow-500
              to-yellow-300
              text-black
              font-bold
            "
          >
            <MapPin size={20} />
            Open In Google Maps
          </a>
        </div>

      </div>
    </section>
  );
}