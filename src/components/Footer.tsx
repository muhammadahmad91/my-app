import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-10 border-t border-gray-800">

      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">

        {/* ABOUT */}
        <div>
          <h2 className="text-2xl font-bold text-cyan-400">Bike Showroom</h2>
          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Premium motorcycles showroom offering high-quality bikes with
            performance, style, and reliability. Your trusted riding partner.
          </p>
        </div>

        {/* ADDRESS */}
        <div>
          <h3 className="text-lg font-semibold mb-3">📍 Physical Address</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Bike Showroom Center,<br />
            Main GT Road,<br />
            Punjab, Pakistan
          </p>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>

          <div className="flex gap-4 text-2xl">
            <a href="#" className="hover:text-blue-500 transition">
              <FaFacebook />
            </a>

            <a href="#" className="hover:text-pink-500 transition">
              <FaInstagram />
            </a>

            <a
              href="https://wa.me/923000000000"
              className="hover:text-green-400 transition"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="text-center py-4 border-t border-gray-800 text-gray-500 text-sm">
        © 2026 Bike Showroom | All Rights Reserved
      </div>

    </footer>
  )
}