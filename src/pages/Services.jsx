import { motion } from "framer-motion";
import Process from "../components/Process";
import { Link } from "react-router-dom";
import Gallery from "../components/Gallery";
function Services() {
  const services = [
    {
      title: "Residential Solar Solutions",
      image: "/images/residential-solar1.jpg",
      description:
        "Reduce your monthly electricity bills and increase property value with customized rooftop solar systems designed specifically for homes.",
      features: [
        "Rooftop Solar Installation",
        "Electricity Bill Reduction",
        "Government Subsidy Support",
        "25+ Years Lifespan",
      ],
    },
    {
      title: "Commercial Solar Solutions",
      image: "/images/commercialsolar.jpeg",
      description:
        "Lower operational costs and improve sustainability with high-performance solar power systems for commercial establishments.",
      features: [
        "Cost Reduction",
        "Energy Efficiency",
        "Business Sustainability",
        "High ROI",
      ],
    },
    {
      title: "Industrial Solar Projects",
      image: "/images/industrialsolar.jpg",
      description:
        "Large-scale solar energy systems designed to maximize energy production and long-term savings for industries.",
      features: [
        "Large Scale Projects",
        "Customized Design",
        "Maximum Efficiency",
        "Long-Term Savings",
      ],
    },
    {
      title: "Solar Maintenance Services",
      image: "/images/maintainencesolar.jpg",
      description:
        "Regular inspections, cleaning, monitoring, and preventive maintenance to ensure peak solar system performance.",
      features: [
        "System Inspection",
        "Panel Cleaning",
        "Performance Monitoring",
        "Preventive Maintenance",
      ],
    },
    {
      title: "Net Metering Support",
      image: "/images/netmetering.jpeg",
      description:
        "Complete assistance with approvals, documentation, and grid connectivity for net metering.",
      features: [
        "Application Assistance",
        "Documentation Support",
        "Grid Connectivity",
        "Approval Processing",
      ],
    },
    {
  title: "Solar Rental Services & AMC",
  image: "/images/solaramc.jpeg",
  description:
    "Flexible solar rental services and professional AMC support designed to provide uninterrupted solar power generation, regular maintenance, and optimal system efficiency.",
  features: [
    "Customized Rental Solutions",
    "Routine System Inspections",
    "Cleaning & Maintenance",
    "Technical Support & Repairs",
  ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative py-28 bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/img10.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-[#FFE205]"
          >
            Our Solar Services
          </motion.h1>

          <p className="text-white text-lg mt-6 max-w-3xl mx-auto">
            Comprehensive solar energy solutions for homes, businesses,
            and industries with professional installation, maintenance,
            and support.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-accent">
              What We Offer
            </h2>

            <p className="mt-4 text-white">
              End-to-End Solar Energy Solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service, index) => (
              <motion.div
                key={index}
                data-aos="zoom-in"
                whileHover={{ y: -10 }}
                className="ring-1 ring-cyan-400 shadow-green-400 rounded-2xl overflow-hidden shadow-lg"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">

                  <h3 className="text-2xl font-bold text-accent mb-4">
                    {service.title}
                  </h3>

                  <p className="text-white mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2">

                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-accent"
                      >
                        <span className="text-accent text-xl">
                          ⚡
                        </span>
                        {feature}
                      </li>
                    ))}

                  </ul>

                </div>
              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* Why Choose Our Services */}
      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold text-accent">
              Why Choose Our Services?
            </h2>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              {
                title: "Expert Team",
                desc: "Certified professionals with extensive solar experience.",
              },
              {
                title: "Premium Products",
                desc: "High-quality Tier-1 solar panels and equipment.",
              },
              {
                title: "Affordable Pricing",
                desc: "Competitive pricing with maximum value.",
              },
              {
                title: "After-Sales Support",
                desc: "Dedicated maintenance and support services.",
              },
            ].map((item, index) => (
              <div
                key={index}
                data-aos="fade-up"
                className="p-8 ring-1 ring-cyan-400 shadow-green-400 rounded-xl shadow-lg hover:shadow-xl transition"
              >
                <h3 className="text-xl font-bold text-accent mb-3">
                  {item.title}
                </h3>

                <p className="text-white">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Process Section */}
      <Process />
       
 {/* Gallery Section */}
 <Gallery />
      {/* CTA Section */}
      <section className="py-20 ">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-4xl md:text-5xl font-bold text-accent">
            Ready to Go Solar?
          </h2>

          <p className="text-white text-lg mt-6">
            Let our experts help you find the perfect solar solution
            for your home, business, or industry.
          </p>
                  <Link
            to="/contact"
            className="inline-block mt-8 bg-accent text-dark font-bold px-8 py-4 rounded-full 
            hover:scale-105 transition duration-300"
             >
            Get Free Consultation
          </Link>

        </div>

      </section>
    </>
  );
}

export default Services;