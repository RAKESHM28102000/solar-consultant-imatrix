import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

/* Animated Counter */

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function StatsSection() {
  const stats = [
    {
      number: 13,
      suffix: "+",
      title: "Years Experience",
      gradient: "from-[#045097] to-[#1092CF]",
    },
    {
      number: 600,
      suffix: "+",
      title: "Solar Installations",
      gradient: "from-[#1092CF] to-[#045097]",
    },
    {
      number: 1000,
      suffix: "+",
      title: "Happy Customers",
      gradient: "from-[#045097] to-[#1092CF]",
    },
    {
      number: 25,
      suffix: "+",
      title: "Years System Life",
      gradient: "from-[#1092CF] to-[#045097]",
    },
  ];

  return (
    <section className="py-20 bg-linear-to-br from-white via-blue-50 to-yellow-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-[#045097]">
            Our Achievements
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Delivering reliable solar energy solutions with years of expertise,
            customer trust, and proven results.
          </p>
        </motion.div>

        {/* Stats Grid */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className={`
                bg-gradient-to-br
                ${item.gradient}
                rounded-3xl
                p-6 md:p-8
                text-center
                text-white
                shadow-xl
              `}
            >
              <h3 className="text-4xl md:text-6xl font-extrabold">

                <Counter
                  end={item.number}
                  suffix={item.suffix}
                />

              </h3>

              <div className="w-16 h-1 bg-[#FFE205] mx-auto mt-4 rounded-full" />

              <p className="mt-4 text-sm md:text-lg font-medium">
                {item.title}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default StatsSection;