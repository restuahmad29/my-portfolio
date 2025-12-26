"use client"

import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("/")

  return (
    <nav className="w-full border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo/Brand */}
        <Link href="/" onClick={() => setActiveLink("/")}>
          <h1 className="font-bold text-xl text-gray-800 hover:text-gray-600 transition-colors duration-300 cursor-pointer flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">AR</span>
            </div>
            MyPortfolio
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-2">
          <Link 
            href="/" 
            onClick={() => setActiveLink("/")}
            className={`relative px-5 py-2 rounded-lg font-medium transition-all duration-300 ${
              activeLink === "/" 
                ? "text-white bg-gray-800 shadow-md" 
                : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
            }`}
          >
            Beranda
            {activeLink === "/" && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-gray-600 rounded-full" />
            )}
          </Link>
          
          <Link 
            href="/galeri" 
            onClick={() => setActiveLink("/galeri")}
            className={`relative px-5 py-2 rounded-lg font-medium transition-all duration-300 ${
              activeLink === "/galeri" 
                ? "text-white bg-gray-800 shadow-md" 
                : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
            }`}
          >
            Galeri
            {activeLink === "/galeri" && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-gray-600 rounded-full" />
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}