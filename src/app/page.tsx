'use client'
import { useEffect, useState } from 'react'

const images = [
  '/hero/hero1.png',
  '/hero/hero2.png',
  '/hero/hero3.png',
  '/hero/hero4.png',
  '/hero/hero5.png',
]

export default function Home() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-[90vh] overflow-hidden">

      {/* Background Image */}
      <img
        src={images[index]}
        className="w-full h-full object-cover scale-105 transition-all duration-700"
      />

      {/* DARK OVERLAY (IMPORTANT FOR READABILITY) */}
      <div className="absolute inset-0 bg-black/70 flex items-center justify-center px-6">

        {/* CONTENT BOX (GLASS STYLE) */}
        <div className="backdrop-blur-md bg-black/40 border border-white/10 rounded-2xl p-8 max-w-4xl text-center">

          {/* HEADING */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-white">
            Premium Bike Showroom
          </h1>

          {/* SUB HEADING */}
          <p className="mt-5 text-lg md:text-xl text-gray-200 leading-relaxed">
            Discover high-performance motorcycles built for speed, style, and reliability.
            From daily rides to premium sports bikes.
          </p>

          {/* DESCRIPTION */}
          <p className="mt-4 text-sm md:text-base text-gray-300 leading-relaxed">
            At our showroom, we offer a curated collection of top-quality motorbikes designed
            with modern engineering, comfort, and durability. Every machine is tested for
            performance and reliability to give you a premium riding experience.
          </p>

          {/* BUTTONS */}
          <div className="flex justify-center gap-4 mt-6">
            <a
              href="/bikes"
              className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-lg hover:bg-cyan-300 transition"
            >
              Explore Bikes
            </a>

            <a
              href="/order"
              className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-black transition"
            >
              Order Now
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}