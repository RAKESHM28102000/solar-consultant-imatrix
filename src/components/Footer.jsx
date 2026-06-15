import { NavLink } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#045097] text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Company Info */}

          <div>
            <img
              src="/logo.jpeg"
              alt="iMatrix Consultancy"
              className="h-16 bg-white rounded-lg p-1"
            />

            <h2 className="mt-4 text-2xl font-bold text-[#FFE205]">
              iMatrix Consultancy
            </h2>

            <p className="mt-3 text-gray-200 leading-7">
              Trusted Solar Solutions for Homes,
              Businesses & Industries. We provide
              sustainable energy solutions that
              reduce electricity costs and promote
              a greener future.
            </p>

            {/* Social Media */}

            <div className="flex gap-4 mt-6">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-[#045097] p-3 rounded-full hover:bg-[#FFE205] transition duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-[#045097] p-3 rounded-full hover:bg-[#FFE205] transition duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-[#045097] p-3 rounded-full hover:bg-[#FFE205] transition duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://wa.me/919884322000"
                target="_blank"
                rel="noreferrer"
                className="bg-white text-[#045097] p-3 rounded-full hover:bg-[#FFE205] transition duration-300"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-bold text-[#FFE205] mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">

              <NavLink
                to="/"
                className={({ isActive }) =>
                  `transition duration-300 hover:text-[#FFE205] ${
                    isActive ? "text-[#FFE205]" : ""
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `transition duration-300 hover:text-[#FFE205] ${
                    isActive ? "text-[#FFE205]" : ""
                  }`
                }
              >
                About Us
              </NavLink>

              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `transition duration-300 hover:text-[#FFE205] ${
                    isActive ? "text-[#FFE205]" : ""
                  }`
                }
              >
                Services
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `transition duration-300 hover:text-[#FFE205] ${
                    isActive ? "text-[#FFE205]" : ""
                  }`
                }
              >
                Contact Us
              </NavLink>

            </div>

          </div>

          {/* Contact Details */}

          <div>
            <h3 className="text-xl font-bold text-[#FFE205] mb-6">
              Contact Information
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#FFE205]" />
                <a
                  href="tel:9884322000"
                  className="hover:text-[#FFE205] transition"
                >
                  +91 98843 22000
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-[#FFE205]" />
                <a
                  href="mailto:imatrixoffice@gmail.com"
                  className="hover:text-[#FFE205] transition"
                >
                  imatrixoffice@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#FFE205] mt-1" />
                <p>
                  No.17 & 18 MCK Layout,
                  Nolambur,
                  Chennai - 600095,
                  Tamil Nadu
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-[#1092CF]">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-center md:text-left">
            © {new Date().getFullYear()} iMatrix Consultancy.
            All Rights Reserved.
          </p>

          <p className="text-sm text-center">
            Designed & Developed with ❤️ by
            <span className="text-[#FFE205] ml-1">
              Rakesh Inspireloop Tech
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;