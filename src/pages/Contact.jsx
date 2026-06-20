import { motion } from "framer-motion";
import { useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendWhatsApp = () => {
    const phoneNumber = "919884322000";

    const text = `*New Solar Enquiry*

👤 Name: ${formData.name}

📧 Email: ${formData.email}

💬 Message:
${formData.message}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="py-20 min-h-screen">

      <div className="max-w-7xl mx-auto px-6">

        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center text-accent"
        >
          Contact Us
        </motion.h1>

        <p className="text-center text-white mt-4">
          Get Your Free Solar Consultation Today
        </p>

        <div className="grid lg:grid-cols-2 gap-12 mt-14">

          {/* Contact Info */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="ring-2 bg-accent rounded-2xl shadow-xl p-8"
          >

            <h2 className="text-3xl font-bold text-dark mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-dark text-xl" />
                <span>9884322000</span>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-dark text-xl" />
                <span>imatrixoffice@gmail.com</span>
              </div>

              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-dark text-xl mt-1" />
                <span>
                  No.17 & 18 MCK Layout,
                  <br />
                  Nolambur,
                  <br />
                  Chennai - 600095,
                  Tamil Nadu
                </span>
              </div>

            </div>

            <div className="mt-10">
              <h3 className="font-bold text-dark text-xl mb-3">
                Business Hours
              </h3>

              <p>Monday – Saturday</p>
              <p>8:30 AM – 5:30 PM</p>
            </div>

          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="ring-2 ring-amber-300 rounded-2xl shadow-xl p-8"
          >

            <h2 className="text-3xl font-bold text-accent mb-8">
              Send Enquiry
            </h2>

            <div className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border text-accent border-amber-300 rounded-lg p-4 focus:outline-none focus:border-amber-300]"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border  text-accent border-amber-300 rounded-lg p-4 focus:outline-none focus:border-amber-300]"
                required
              />

              <textarea
                rows="5"
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border  text-accent border-amber-300 rounded-lg p-4 focus:outline-none focus:border-amber-300]"
                required
              ></textarea>

              <button
                onClick={sendWhatsApp}
                className="w-full flex justify-center items-center gap-3 bg-accent text-dark hover:bg-white text-white py-4 rounded-lg font-semibold transition-all duration-300"
              >
                <FaWhatsapp />
                Send via WhatsApp
              </button>

            </div>

          </motion.div>

        </div>

        {/* Google Map */}

        <div className="mt-16">

          <iframe
            title="Google Map"
            src="https://maps.google.com/maps?q=No.17%20MCK%20Layout,Nolambur,Chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-112.5 rounded-2xl ring-2 ring-amber-300 shadow-xl"
            loading="lazy"
          ></iframe>

        </div>

      </div>

    </section>
  );
}

export default Contact;