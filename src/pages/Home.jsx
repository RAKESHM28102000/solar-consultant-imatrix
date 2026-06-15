import { motion } from "framer-motion";
import {
  FaSolarPanel,
  FaLeaf,
  FaBolt,
  FaHome,
  FaIndustry,
  FaAward,
} from "react-icons/fa";
import About from "./About";
import Services from "./Services";
import FAQ from "../components/FAQ";
import Contact from "./Contact";
import { Link } from "react-router-dom";

function Home() {
  const benefits = [
    {
      icon: <FaBolt />,
      title: "Save Electricity Bills",
    },
    {
      icon: <FaAward />,
      title: "Government Subsidy Assistance",
    },
    {
      icon: <FaSolarPanel />,
      title: "Premium Solar Panels",
    },
    {
      icon: <FaHome />,
      title: "Residential Solutions",
    },
    {
      icon: <FaIndustry />,
      title: "Industrial Solutions",
    },
    {
      icon: <FaLeaf />,
      title: "Eco-Friendly Energy",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}

      <section className="max-w-7xl mx-auto px-4 pt-8 overflow-hidden">

        <div className="grid lg:grid-cols-2 gap-6">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-linear-to-br from-[#045097] to-[#1092CF] rounded-3xl p-10 lg:p-14 text-white flex flex-col justify-center min-h-[500px]"
          >
            <p className="uppercase tracking-widest text-[#FFE205] font-semibold">
              Solar Energy Experts
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mt-4 leading-tight">
              Power Your Future
              <span className="block text-[#FFE205]">
                With Solar Energy
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-100">
              Trusted Solar Solutions for Homes,
              Businesses & Industries.
            </p>

            <p className="mt-4 text-gray-200 leading-7">
              We provide high-quality solar power solutions designed
              to reduce electricity costs and promote sustainable energy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

  <a
    href="https://wa.me/919884322000?text=Hello%20iMatrix%20Consultancy,%20I%20am%20interested%20in%20a%20solar%20power%20system.%20Please%20provide%20a%20free%20site%20survey%20and%20quotation."
    target="_blank"
    rel="noopener noreferrer"
    className="
      bg-[#FFE205]
      text-[#045097]
      px-8
      py-4
      rounded-full
      font-bold
      text-center
      hover:scale-105
      hover:shadow-xl
      transition-all
      duration-300
    "
  >
    Get Free Site Survey
  </a>

  <Link
    to="/about"
    className="
      border-2
      border-white
      px-8
      py-4
      rounded-full
      text-center
      hover:bg-white
      hover:text-[#045097]
      hover:shadow-xl
      transition-all
      duration-300
    "
  >
    Learn More
  </Link>

</div>

          </motion.div>

          {/* RIGHT GRID */}

          <div className="grid grid-cols-2 gap-6">

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl overflow-hidden h-60"
            >
              <img
                src="/images/img9.jpg"
                className="w-full h-full object-cover"
                alt=""
              />
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-[#FFE205] rounded-3xl p-8 flex flex-col justify-center"
            >
              <h3 className="text-5xl font-bold text-[#045097]">
                90%
              </h3>

              <p className="mt-3 font-semibold text-[#045097]">
                Electricity Bill Savings
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-[#045097] text-white rounded-3xl p-8 flex flex-col justify-center"
            >
              <h3 className="text-5xl font-bold text-[#FFE205]">
                25+
              </h3>

              <p className="mt-3">
                Years Solar System Life
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl overflow-hidden h-60"
            >
              <img
                src="/images/citysolar.jpeg"
                className="w-full h-full object-cover"
                alt=""
              />
            </motion.div>

          </div>

        </div>
      </section>

      {/* MOVING MARQUEE */}

      <section className="mt-10 overflow-hidden bg-[#FFE205] py-5">

        <motion.div
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: 18,
            ease: "linear",
          }}
          className="flex gap-20 whitespace-nowrap text-[#045097] font-bold text-lg"
        >
          <span>☀️ SOLAR ENERGY</span>
          <span>⚡ SAVE ELECTRICITY BILLS</span>
          <span>🌿 GREEN ENERGY</span>
          <span>🏠 RESIDENTIAL SOLUTIONS</span>
          <span>🏭 INDUSTRIAL SOLUTIONS</span>
          <span>💰 GOVERNMENT SUBSIDY</span>
          <span>☀️ SOLAR ENERGY</span>
          <span>⚡ SAVE ELECTRICITY BILLS</span>
        </motion.div>

      </section>


          {/* <Herocarousel/> */}
      {/* WHY CHOOSE US */}


      <section className="max-w-7xl mx-auto px-4 py-20">

        <h2 className="text-center text-4xl font-bold text-[#045097]">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">

          {[
            "13+ Years Experience",
            "Tier-1 Solar Panels",
            "Certified Team",
            "Warranty Support",
            "Fast Installation",
          ].map((item, index) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg text-center"
            >
              <h3 className="font-semibold text-[#045097]">
                {item}
              </h3>
            </motion.div>
          ))}

        </div>

      </section>

      {/* BENEFITS GRID */}

      <section className="bg-gray-50 py-20">

        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-center text-4xl font-bold text-[#045097]">
            Solar Benefits
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

            {benefits.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <div className="text-4xl text-[#1092CF]">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#045097]">
                  {item.title}
                </h3>
              </motion.div>
            ))}

          </div>

        </div>

      </section>

                          
      {/* CTA SECTION */}


      <section className="py-20 bg-linear-to-r from-[#045097] to-[#1092CF]">

        <div className="max-w-5xl mx-auto text-center px-4">

          <h2 className="text-4xl md:text-5xl font-bold text-[#FFE205]">
            Get Your Free Solar Consultation Today
          </h2>

          <p className="mt-6 text-white text-lg">
            Start saving on electricity bills with
            reliable solar solutions from iMatrix Consultancy.
          </p>
     <a
  href="https://wa.me/919884322000?text=Hello%20iMatrix%20Consultancy,%20I%20would%20like%20a%20free%20solar%20consultation."
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-block
    mt-8
    bg-[#FFE205]
    text-[#045097]
    px-10
    py-4
    rounded-full
    font-bold
    hover:scale-105
    hover:shadow-xl
    transition-all
    duration-300
  "
>
  Request Site Survey
</a>

        </div>

      </section>

      {/* OTHER SECTIONS */}

      <About />
      <Services />
      <FAQ />
      <Contact />
    </>
  );
}

export default Home;