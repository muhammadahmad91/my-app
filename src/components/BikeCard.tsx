'use client'
import { useState } from 'react'

export default function BikeCard({ bike }: any) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="bg-gray-900 rounded-xl p-4 hover:scale-105 transition">
        <img src={bike.images[0]} className="rounded-lg" />

        <h2 className="text-xl mt-3 text-white">{bike.name}</h2>
        <p className="text-cyan-400">{bike.price}</p>

        <div className="flex gap-3 mt-4">
          <button
            onClick={() => setOpen(true)}
            className="px-4 py-2 bg-purple-500 rounded hover:bg-purple-600"
          >
            Preview
          </button>

          <button className="px-4 py-2 bg-cyan-400 text-black rounded hover:bg-cyan-300">
            Order
          </button>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">
          <div className="bg-gray-900 p-6 rounded-xl max-w-2xl">
            <h2 className="text-2xl mb-4">{bike.name}</h2>

            <div className="grid grid-cols-2 gap-4">
              {bike.images.map((img: string, i: number) => (
                <img key={i} src={img} className="rounded-lg" />
              ))}
            </div>

            <button
              onClick={() => setOpen(false)}
              className="mt-4 px-4 py-2 bg-red-500 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}