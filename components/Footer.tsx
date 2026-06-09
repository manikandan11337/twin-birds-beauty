"use client";

import { Phone, MapPin, Camera, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#080408] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}

          <div>
            <h2 className="text-3xl font-bold text-white">
              Twin Birds
            </h2>

            <p className="text-yellow-400 mt-2">
              Beauty Parlour
            </p>

            <p className="text-gray-400 mt-4">
              Premium bridal makeup, mehendi,
              hair styling and beauty services
              in Neyveli.
            </p>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-white text-xl font-bold mb-5">
              Contact
            </h3>

            <div className="space-y-4 text-gray-400">

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>6383228795</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>7810925152</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} />
                <span>
                  No.10 AJ Complex,
                  Anna Gramam,
                  Gandhinagar,
                  Neyveli - 607308
                </span>
              </div>

            </div>
          </div>

          {/* Social */}

          <div>
            <h3 className="text-white text-xl font-bold mb-5">
              Follow Us
            </h3>

            <a
              href="https://www.instagram.com/neyveli_twinbirds_beauty_spot"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-3
                px-5
                py-3
                rounded-full
                bg-gradient-to-r
                from-pink-500
                via-purple-500
                to-yellow-500
                text-white
                font-semibold
              "
            >
              <Camera size={18} />
              Instagram
            </a>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <p className="text-center text-gray-500 flex justify-center items-center gap-2">
            Made with <Heart size={16} />
            © 2026 Twin Birds Beauty Parlour
          </p>
        </div>

      </div>
    </footer>
  );
}