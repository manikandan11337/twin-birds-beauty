"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggle);

    return () => {
      window.removeEventListener("scroll", toggle);
    };
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollTop}
      className="
        fixed
        bottom-24
        right-6
        z-50
        w-14
        h-14
        rounded-full
        bg-gradient-to-r
        from-yellow-500
        to-yellow-300
        text-black
        shadow-xl
        hover:scale-110
        transition
      "
    >
      <ChevronUp className="mx-auto" />
    </button>
  );
}