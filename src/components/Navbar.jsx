import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [menu, setMenu] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-5 bg-dark backdrop-blur-md shadow-xl border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex justify-between items-center h-20">

         {/* Logo + Company Name */}
          <Link
            to="/"
            className="flex items-center gap-3 transition-all duration-300 hover:scale-105"
          >
            <img
              src="/logo.jpeg"
              alt="iMatrix Consultancy"
              className="h-12 md:h-14 object-contain rounded-xl gradient-gold p-0.5 shadow-[0_0_15px_rgba(255,226,5,0.4)]"
            />

            {/* Company Name - Visible on All Devices */}

            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-linear-to-r from-[#e4ab1b] via-[#FFD700] to-yellow-400 bg-clip-text text-transparent leading-tight">
              iMatrix Consultancy
            </h1>
          </Link>

          {/* Desktop Menu */}

          <div className="hidden md:flex items-center gap-10 font-semibold">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="relative group transition-all duration-300"
              >
                <span
                  className={`transition-all duration-300 font-semibold ${
                    location.pathname === link.path
                      ? "text-accent"
                      : "text-white hover:text-accent"
                  }`}
                >
                  {link.name}
                </span>

                {/* Animated Underline */}

                <span
                  className={`absolute left-0 -bottom-2 h-0.75 rounded-full bg-accent transition-all duration-500
                  ${
                    location.pathname === link.path
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}

            {/* WhatsApp CTA */}

            <a
              href="https://wa.me/918807757242?text=Hello%20iMatrix%20Consultancy,%20I%20would%20like%20a%20free%20solar%20quotation."
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-linear-to-r
                from-[#B8860B]
                to-[#FFD700]
                text-dark
                font-bold
                px-6
                py-3
                rounded-full
                shadow-lg
                hover:shadow-2xl
                hover:scale-105
                transition-all
                duration-300
              "
            >
              Free Quote
            </a>

          </div>

          {/* Mobile Toggle */}

          <button
            onClick={() => setMenu(!menu)}
            className="md:hidden text-accent p-2"
          >
            <motion.div
              animate={{ rotate: menu ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {menu ? (
                <HiX size={30} />
              ) : (
                <HiMenu size={30} />
              )}
            </motion.div>
          </button>

        </div>

        {/* Mobile Menu */}

        <AnimatePresence>

          {menu && (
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
                duration: 0.35,
              }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col bg-dark rounded-b-2xl shadow-xl pb-4">

                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMenu(false)}
                    className={`relative px-5 py-4 font-medium transition-all duration-300
                    ${
                      location.pathname === link.path
                        ? "text-accent bg-white/10"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {link.name}

                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="mobileActive"
                        className="absolute bottom-0 left-0 h-1 bg-accentw-full"
                      />
                    )}
                  </Link>
                ))}

                {/* Mobile CTA */}

                <div className="px-5 mt-4">

                  <a
                    href="https://wa.me/918807757242?text=Hello%20iMatrix%20Consultancy,%20I%20would%20like%20a%20free%20solar%20quotation."
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenu(false)}
                    className="
                      block
                      text-center
                      bg-linear-to-r
                      from-[#FFD700]
                      to-[#FFFE33]
                      text-dark
                      font-bold
                      py-3
                      rounded-full
                      hover:scale-105
                      transition-all
                      duration-300
                    "
                  >
                    Get Free Quote
                  </a>

                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </nav>
  );
}

export default Navbar;