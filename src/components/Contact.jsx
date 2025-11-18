import { FaFacebook, FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaLanguage } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-center"
    >
      <h2 className="text-3xl font-bold mb-8 text-blue-400 drop-shadow-lg">Contact Me</h2>

      <div className="max-w-3xl mx-auto text-gray-300">
        {/* Contact Info */}
        <div className="grid md:grid-cols-2 gap-8 text-left mb-12">
          <div className="flex items-center space-x-4">
            <FaMapMarkerAlt className="text-blue-400 text-2xl" />
            <div>
              <h4 className="font-semibold text-white">Location</h4>
              <p>Dhaka, Bangladesh</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <FaEnvelope className="text-blue-400 text-2xl" />
            <div>
              <h4 className="font-semibold text-white">Email</h4>
              <a
                href="mailto:abirkhandaker154@gmail.com"
                className="hover:text-blue-400 transition"
              >
                abirkhandaker154@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <FaPhoneAlt className="text-blue-400 text-2xl" />
            <div>
              <h4 className="font-semibold text-white">Mobile</h4>
              <p>+880 1892-547651</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <FaLanguage className="text-blue-400 text-2xl" />
            <div>
              <h4 className="font-semibold text-white">Languages</h4>
              <p>English, Bangla</p>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <h3 className="text-2xl font-semibold text-blue-400 mb-6">Find Me On</h3>
        <div className="flex justify-center space-x-6 text-3xl">
          <a
            href="https://www.facebook.com/abir.khandakar.79"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition"
          >
            <FaFacebook />
          </a>
          <a
            href="https://github.com/KMAbir1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </section>
  );
}
