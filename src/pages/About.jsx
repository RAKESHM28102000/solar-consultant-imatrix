import { motion } from "framer-motion";
import StatsSection from "../components/StatsSection";
function About() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative py-24 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('images/img1.jpg')",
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
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-[#045097]">
              Our Expertise
            </h2>

            <p className="text-gray-600 mt-4">
              Complete Solar Energy Solutions Under One Roof
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              "Residential Solar Systems",
              "Commercial Solar Projects",
              "Industrial Solar Installations",
              "Solar Water Pumping Solutions",
              "Solar Maintenance Services",
              "Net Metering Assistance",
              "Government Subsidy Support",
              "Solar System Design",
              "Solar Consultation Services",
            ].map((service, index) => (
              <div
                key={index}
                data-aos="zoom-in"
                className="bg-white rounded-xl p-6 shadow-lg hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-3xl mb-4 text-[#1092CF]">☀️</div>

                <h3 className="text-xl font-semibold text-[#045097]">
                  {service}
                </h3>
              </div>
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

          <a
            href="/contact"
            className="inline-block mt-8 bg-[#FFE205] text-[#045097] font-bold px-8 py-4 rounded-full hover:scale-105 transition"
          >
            Get Free Consultation
          </a>

        </div>

      </section>
    </>
  );
}

export default About;