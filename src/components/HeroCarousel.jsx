import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const slides = [
  "/image/img1.jpg",
 "/image/img1.jpg",
 "/image/img1.jpg",
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">

      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
            current === index
              ? "opacity-100 scale-105"
              : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide})`,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-[#FFE205]">
            Power Your Future
          </h1>

          <p className="text-white mt-5 text-xl">
            Trusted Solar Solutions for Homes,
            Businesses & Industries
          </p>

          <button className="mt-8 px-8 py-4 bg-[#FFE205] text-[#045097] rounded-full font-bold">
            Get Free Site Survey
          </button>
        </motion.div>

      </div>

    </section>
  );
}

export default HeroCarousel;