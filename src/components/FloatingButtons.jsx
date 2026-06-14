import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";
import { useState, useEffect } from "react";

function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Desktop */}

      <div className="hidden md:flex fixed right-5 bottom-8 z-[9999] flex-col gap-3">

        <a
          href="https://wa.me/918807757242"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-xl hover:scale-110 transition"
        >
          <FaWhatsapp size={24} />
        </a>

        <a
          href="tel:8807757242"
          className="w-14 h-14 rounded-full bg-[#1092CF] text-white flex items-center justify-center shadow-xl hover:scale-110 transition"
        >
          <FaPhoneAlt />
        </a>

        <a
          href="mailto:imatrixoffice@gmail.com"
          className="w-14 h-14 rounded-full bg-[#045097] text-white flex items-center justify-center shadow-xl hover:scale-110 transition"
        >
          <FaEnvelope />
        </a>

        {showTop && (
          <button
            onClick={scrollTop}
            className="w-14 h-14 rounded-full bg-[#FFE205] text-[#045097] flex items-center justify-center shadow-xl hover:scale-110 transition"
          >
            <FaArrowUp />
          </button>
        )}
      </div>

      {/* Mobile */}

      <div className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-9999">

        <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-2 rounded-full shadow-2xl border border-gray-200">

          <a
            href="https://wa.me/918807757242"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center"
          >
            <FaWhatsapp />
          </a>

          <a
            href="tel:8807757242"
            className="w-10 h-10 rounded-full bg-[#1092CF] text-white flex items-center justify-center"
          >
            <FaPhoneAlt />
          </a>

          <a
            href="mailto:imatrixoffice@gmail.com"
            className="w-10 h-10 rounded-full bg-[#045097] text-white flex items-center justify-center"
          >
            <FaEnvelope />
          </a>

          {showTop && (
            <button
              onClick={scrollTop}
              className="w-10 h-10 rounded-full bg-[#FFE205] text-[#045097] flex items-center justify-center"
            >
              <FaArrowUp />
            </button>
          )}
        </div>

      </div>
    </>
  );
}

export default FloatingButtons;