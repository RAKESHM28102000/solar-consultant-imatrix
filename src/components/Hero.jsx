import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      className="relative bg-fixed bg-cover bg-center h-screen"
      style={{
        backgroundImage:
          "url('/images/img3.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 flex items-center justify-center h-full">

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-[#FFE205]">
            Power Your Future
          </h1>

          <p className="text-white mt-6 text-xl">
            Trusted Solar Solutions for Homes,
            Businesses & Industries
          </p>

          <button className="mt-8 bg-[#FFE205] text-[#045097] px-8 py-4 rounded-full font-bold">
            Free Site Survey
          </button>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;