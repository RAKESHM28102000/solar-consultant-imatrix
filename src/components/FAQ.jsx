import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "How much can I save with solar?",
      answer:
        "Most customers save between 70% and 90% on electricity bills depending on system size, energy consumption, and sunlight availability.",
    },
    {
      question: "Is government subsidy available?",
      answer:
        "Yes. Eligible residential customers can avail government solar subsidies under approved schemes. We provide complete subsidy assistance and documentation support.",
    },
    {
      question: "How long do solar panels last?",
      answer:
        "Most solar panels have a lifespan of 25 years or more and continue generating electricity efficiently throughout their operational life.",
    },
    {
      question: "Does solar work during cloudy weather?",
      answer:
        "Yes. Solar panels generate electricity even during cloudy conditions, although energy production may be lower compared to sunny days.",
    },
    {
      question: "How much roof space is required?",
      answer:
        "Approximately 100 square feet of shadow-free roof area is required for every 1 kW of solar installation.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-5xl mx-auto px-6">

        <div
          className="text-center mb-14"
          data-aos="fade-up"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#045097]">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-gray-600">
            Find answers to common questions about solar energy systems.
          </p>
        </div>

        <div className="space-y-5">

          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              layout
              data-aos="fade-up"
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <h3 className="font-semibold text-lg text-[#045097] pr-4">
                  {faq.question}
                </h3>

                {activeIndex === index ? (
                  <FaChevronUp className="text-[#1092CF]" />
                ) : (
                  <FaChevronDown className="text-[#1092CF]" />
                )}
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      height: 0,
                    }}
                    animate={{
                      opacity: 1,
                      height: "auto",
                    }}
                    exit={{
                      opacity: 0,
                      height: 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    <div className="px-5 pb-5 text-gray-700 leading-7 border-t border-gray-100">
                      <p className="pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQ;