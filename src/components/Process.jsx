import { motion } from "framer-motion";
import {
  FaComments,
  FaSearchLocation,
  FaSolarPanel,
  FaFileSignature,
  FaTools,
  FaCheckCircle,
  FaHeadset,
} from "react-icons/fa";

function Process() {
  const processSteps = [
    {
      id: "01",
      title: "Free Consultation",
      description: "Understand your energy requirements and discuss solar opportunities.",
      icon: <FaComments />,
    },
    {
      id: "02",
      title: "Site Survey",
      description: "Technical assessment of your property and roof suitability.",
      icon: <FaSearchLocation />,
    },
    {
      id: "03",
      title: "System Design",
      description: "Customized solar solution designed for maximum efficiency.",
      icon: <FaSolarPanel />,
    },
    {
      id: "04",
      title: "Proposal & Approval",
      description: "Transparent quotation, documentation, and approval process.",
      icon: <FaFileSignature />,
    },
    {
      id: "05",
      title: "Installation",
      description: "Professional and safe solar system installation by experts.",
      icon: <FaTools />,
    },
    {
      id: "06",
      title: "Testing & Commissioning",
      description: "System performance verification and successful commissioning.",
      icon: <FaCheckCircle />,
    },
    {
      id: "07",
      title: "Ongoing Support",
      description: "Regular maintenance and dedicated customer assistance.",
      icon: <FaHeadset />,
    },
  ];

  return (
    <section className="py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div
          className="text-center mb-16"
          data-aos="fade-up"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-accent">
            How We Work
          </h2>

          <p className="mt-4 text-white max-w-3xl mx-auto">
            Our streamlined process ensures a smooth and hassle-free
            transition to clean solar energy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              data-aos="zoom-in"
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{
                duration: 0.3,
              }}
              className="relative bg-accent ring-1 ring-cyan-400 shadow-green-400 rounded-2xl shadow-lg p-8 overflow-hidden"
            >
              {/* Step Number */}

              <div className="absolute top-0 right-0 gradient-gold text-dark font-bold px-4 py-2 rounded-bl-xl">
                {step.id}
              </div>

              {/* Icon */}

              <div className="w-16 h-16 rounded-full bg-dark text-accent flex items-center justify-center text-2xl mb-6">
                {step.icon}
              </div>

              {/* Title */}

              <h3 className="text-xl font-bold text-dark mb-4">
                {step.title}
              </h3>

              {/* Description */}

              <p className="text-dark leading-7">
                {step.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Process;