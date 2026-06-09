"use client";

import { Phone, MapPin, Camera } from "lucide-react";
import { useState } from "react";

export default function Contact() {
const [name, setName] = useState("");
const [phone, setPhone] = useState("");
const [service, setService] = useState("");

const sendWhatsApp = () => {
  if (!name.trim()) {
    alert("Please enter your name");
    return;
  }

  if (!phone.trim()) {
    alert("Please enter your phone number");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit phone number");
    return;
  }

  if (!service.trim()) {
    alert("Please enter the service required");
    return;
  }

  const message = `Hello Twin Birds Beauty Parlour,

Name: ${name}
Phone: ${phone}
Service: ${service}

I would like to book an appointment.`;

  const url =
    `https://wa.me/916383228795?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-gradient-to-b from-[#0f0710] to-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-yellow-400 uppercase tracking-[4px]">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            Book Your Appointment
          </h2>

          <p className="text-gray-400 mt-4">
            We are ready to make your special day even more beautiful.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div
            className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-8
            "
          >
            <div className="flex items-center gap-4 mb-8">
              <Phone className="text-yellow-400" />
              <div>
                <h3 className="text-white font-bold">Call Us</h3>

                <p className="text-gray-400">6383228795</p>
                <p className="text-gray-400">7810925152</p>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <MapPin className="text-yellow-400" />
              <div>
                <h3 className="text-white font-bold">Location</h3>

                <p className="text-gray-400">
                  No.10, AJ Complex,
                  <br />
                  Anna Gramam,
                  <br />
                  Gandhinagar,
                  <br />
                  Neyveli - 607308
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Camera className="text-yellow-400" />
              <div>
                <h3 className="text-white font-bold">Instagram</h3>

                <a
                  href="https://www.instagram.com/neyveli_twinbirds_beauty_spot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:text-pink-300"
                >
                  @neyveli_twinbirds_beauty_spot
                </a>
              </div>
            </div>
          </div>

          {/* Appointment Form */}
          <div
            className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-8
            "
          >
            <form className="space-y-5">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-white/10
                  text-white
                  outline-none
                "
              />

              <input
               type="tel"
               maxLength={10}
               value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, ""))
    }
               placeholder="Phone Number"
               className="
                    w-full
                       p-4
                       rounded-xl
                       bg-white/10
                       text-white
                       outline-none
                        "
                       />

              <textarea
              value={service}
              onChange={(e) => setService(e.target.value)}
                rows={5}
                placeholder="Service Required"
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-white/10
                  text-white
                  outline-none
                "
              />

              <button
                type="submit"
                onClick={sendWhatsApp}
                className="
                  w-full
                  py-4
                  rounded-xl
                  bg-gradient-to-r
                  from-yellow-500
                  to-yellow-300
                  text-black
                  font-bold
                "
              >
                Book Appointment
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}