import { motion } from "framer-motion";
import StatsSection from "../components/StatsSection";
import {
  FaHome,
  FaBuilding,
  FaIndustry,
  FaTools,
  FaBolt,
  FaFileSignature,
  FaDraftingCompass,
  FaUserTie,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative py-24 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('images/img11.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-[#FFE205]"
          >
            About iMatrix Consultancy
          </motion.h1>

          <p className="mt-6 text-lg md:text-xl text-white max-w-3xl mx-auto">
            Empowering homes, businesses, and industries with reliable,
            affordable, and sustainable solar energy solutions.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div data-aos="fade-right">
              <img
                src="/images/img2.jpg"
                alt="Solar Installation"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>

            <div data-aos="fade-left">
              <h2 className="text-4xl font-bold text-[#045097] mb-6">
                Your Trusted Solar Energy Partner
              </h2>

              <p className="text-gray-700 leading-8 mb-5">
                iMatrix Consultancy is a leading solar energy solutions provider
                committed to helping customers achieve energy independence
                through reliable and cost-effective solar power systems.
              </p>

              <p className="text-gray-700 leading-8">
                With extensive experience in the renewable energy sector,
                we provide complete solar solutions from consultation and
                system design to installation, maintenance, net metering,
                and subsidy assistance.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10">

            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-[#FFE205]"
            >
              <h3 className="text-3xl font-bold text-[#045097] mb-4">
                Our Mission
              </h3>

              <p className="text-gray-700 leading-8">
                To make clean, renewable energy affordable and accessible
                for every home, business, and industry while reducing
                dependence on conventional power sources.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-[#1092CF]"
            >
              <h3 className="text-3xl font-bold text-[#045097] mb-4">
                Our Vision
              </h3>

              <p className="text-gray-700 leading-8">
                To become one of India's most trusted solar energy companies
                by delivering innovative, sustainable, and customer-focused
                renewable energy solutions.
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* Services Expertise */}
      <section className="py-24 bg-linear-to-b from-white via-[#f8fbff] to-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-4 sm:px-6">

    {/* Heading */}

    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-[#045097] via-[#1092CF] to-[#FFE205] bg-clip-text text-transparent">
        Our Expertise
      </h2>

      <p className="text-gray-600 mt-5 text-lg max-w-3xl mx-auto">
        Complete Solar Energy Solutions Under One Roof with
        advanced technology, expert consultation and reliable support.
      </p>
    </motion.div>

    {/* Cards */}

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {[
        {
          icon: <FaHome />,
          title: "Residential Solar Systems",
        },
        {
          icon: <FaBuilding />,
          title: "Commercial Solar Projects",
        },
        {
          icon: <FaIndustry />,
          title: "Industrial Solar Installations",
        },
        {
          icon: <FaTools />,
          title: "Solar Maintenance Services",
        },
        {
          icon: <FaBolt />,
          title: "Net Metering Assistance",
        },
        {
          icon: <FaFileSignature />,
          title: "Government Subsidy Support",
        },
        {
          icon: <FaDraftingCompass />,
          title: "Solar System Design",
        },
        {
          icon: <FaUserTie />,
          title: "Solar Consultation Services",
        },
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: index * 0.08,
          }}
          viewport={{ once: true }}
          whileHover={{
            y: -10,
            scale: 1.03,
          }}
          className="
            group
            relative
            overflow-hidden
            rounded-3xl
            bg-white
            p-8
            shadow-lg
            border
            border-gray-100
            hover:border-[#1092CF]
            transition-all
            duration-500
          "
        >
          {/* Glow Effect */}

          <div className="
            absolute
            inset-0
            bg-linear-to-br
            from-[#FFE205]/10
            via-[#1092CF]/5
            to-[#045097]/10
            opacity-0
            group-hover:opacity-100
            transition-all
            duration-500
          " />

          {/* Icon */}

          <div
            className="
              relative
              w-16 h-16
              flex items-center justify-center
              rounded-2xl
              bg-linear-to-r
              from-[#FFE205]
              to-[#FFFE33]
              text-[#045097]
              text-3xl
              shadow-lg
              group-hover:rotate-12
              transition-all
              duration-500
            "
          >
            {item.icon}
          </div>

          {/* Title */}

          <h3
            className="
              relative
              mt-6
              text-xl
              font-bold
              bg-linear-to-r
              from-[#045097]
              to-[#1092CF]
              bg-clip-text
              text-transparent
            "
          >
            {item.title}
          </h3>

          {/* Description */}

          <p className="relative mt-4 text-gray-600 leading-7">
            Professional solar solutions designed to maximize
            energy efficiency, savings and long-term performance.
          </p>

          {/* Bottom Line */}

          <div
            className="
              relative
              mt-6
              h-1
              w-0
              bg-linear-to-r
              from-[#FFE205]
              to-[#1092CF]
              group-hover:w-full
              transition-all
              duration-500
            "
          />
        </motion.div>
      ))}

    </div>

  </div>
</section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#045097]">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-[#FFE205]">
              Why Choose iMatrix Consultancy?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">

            {[
              "13+ Years Experience",
              "Certified Installation Team",
              "Premium Tier-1 Solar Panels",
              "Competitive Pricing",
              "Excellent After-Sales Support",
              "Customized Solar Designs",
              "Warranty Support",
              "Fast Installation",
              "End-to-End Project Management",
              "Transparent Process",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl text-center shadow-lg"
              >
                <span className="text-[#045097] font-semibold">
                  {item}
                </span>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Statistics Section */}

      <StatsSection />


      {/* Call To Action */}
      <section className="py-20 bg-linear-to-r from-[#045097] to-[#1092CF]">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-4xl md:text-5xl font-bold text-[#FFE205]">
            Ready to Switch to Solar?
          </h2>

          <p className="text-white mt-6 text-lg">
            Start saving on electricity bills and embrace sustainable energy
            with a customized solar solution from iMatrix Consultancy.
          </p>

         <Link
            to="/contact"
            className="inline-block mt-8 bg-[#FFE205] text-[#045097] font-bold px-8 py-4 rounded-full hover:scale-105           transition duration-300"
          >
            Get Free Consultation
          </Link>
         
          
         
         
         

        </div>

      </section>
    </>
  );
}

export default About;