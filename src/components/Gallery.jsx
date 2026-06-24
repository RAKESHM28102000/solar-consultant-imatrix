import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    "/images/i1.jpeg",
    "/images/i2.jpeg",
    "/images/i4.jpeg",
    "/images/i7.jpeg",
    "/images/i3.jpeg",
    "/images/i6.jpeg",
  ];

  // Hide gallery if no images
  if (images.length === 0) return null;

  return (
    <section className="py-20 bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            className="
              text-4xl
              md:text-5xl
              font-bold
              bg-linear-to-r
              from-yellow-600
              via-yellow-300
              to-yellow-500
              bg-clip-text
              text-transparent
            "
          >
            Project Gallery
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Explore Our Solar Installation Projects
          </p>
        </motion.div>

        {/* Gallery Grid */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-4
            auto-rows-[220px]
          "
        >
          {images.map((img, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.03,
              }}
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
                duration: 0.5,
              }}
              onClick={() => setSelectedImage(img)}
              className={`
                cursor-pointer
                overflow-hidden
                rounded-3xl
                bg-accent
                border border-accent
                ring-1 ring-cyan-500
                shadow-xl

                ${
                  images.length >= 6 && index === 0
                    ? "md:col-span-2 md:row-span-2"
                    : ""
                }

                ${
                  images.length >= 8 && index === 4
                    ? "md:col-span-2"
                    : ""
                }
              `}
            >
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="
                  w-full
                  h-full
                  object-cover
                  hover:scale-110
                  transition-all
                  duration-700
                "
              />
            </motion.div>
          ))}
        </div>

        {/* Fullscreen Image Popup */}

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="
                fixed
                inset-0
                bg-black/95
                backdrop-blur-md
                z-[9999]
                flex
                items-center
                justify-center
                p-4
              "
            >
              {/* Close Button */}

              <button
                onClick={() => setSelectedImage(null)}
                className="
                  absolute
                  top-5
                  right-5
                  md:top-8
                  md:right-8
                  w-12
                  h-12
                  rounded-full
                  bg-gradient-to-r
                  from-yellow-600
                  to-yellow-400
                  text-black
                  flex
                  items-center
                  justify-center
                  shadow-xl
                  hover:rotate-90
                  transition-all
                  duration-300
                "
              >
                <FaTimes size={18} />
              </button>

              {/* Preview Image */}

              <motion.img
                initial={{
                  scale: 0.8,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                exit={{
                  scale: 0.8,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.3,
                }}
                src={selectedImage}
                alt="Preview"
                className="
                  max-w-full
                  max-h-[90vh]
                  rounded-3xl
                  border-2
                  border-yellow-500
                  shadow-[0_0_50px_rgba(255,215,0,0.3)]
                "
              />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

export default Gallery;