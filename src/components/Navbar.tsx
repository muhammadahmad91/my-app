'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const path = usePathname()

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Bikes', href: '/bikes' },
    { name: 'Order', href: '/order' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black border-b border-gray-800">
      <h1 className="text-2xl font-bold text-white">
        🚀 Bike<span className="text-cyan-400">Zone</span>
      </h1>

      <div className="flex gap-6">
        {links.map((link, i) => (
          <Link
            key={i}
            href={link.href}
            className={`relative px-4 py-2 rounded-lg transition-all duration-300 
            ${path === link.href ? 'text-black bg-cyan-400' : 'text-white'}
            
            hover:text-black 'hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500
            before:absolute before:inset-0 before:rounded-lg before:opacity-0 
            hover:before:opacity-100 before:blur-lg before:bg-cyan-400 before:-z-10`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  )
}