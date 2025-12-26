"use client"

import Link from "next/link"

export default function HomePage() {
  const interests = [
    { 
      name: '-----!-----', 
      icon: <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>,
      color: 'from-green-400 to-emerald-500' 
    },
    { 
      name: '----!----', 
      icon: <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
      color: 'from-purple-400 to-pink-500' 
    },
    { 
      name: '---!---', 
      icon: <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l3.057-3L11 2l3 1.5L17 2l2.943 1.5L23 3v4l-3.057 3L17 12l-3-1.5L11 12l-3.057-1.5L5 7V3z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17l3-3 3 3-3 3-3-3z"/></svg>,
      color: 'from-orange-400 to-red-500' 
    },
    { 
      name: '--!--', 
      icon: <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>,
      color: 'from-blue-400 to-cyan-500' 
    }
  ]

  const stats = [
    { value: '?', label: 'Years Coding', color: 'from-purple-100 to-purple-50 border-purple-200', textColor: 'text-purple-600' },
    { value: '?', label: 'Projects', color: 'from-blue-100 to-blue-50 border-blue-200', textColor: 'text-blue-600' },
    { value: '?', label: 'Skills', color: 'from-pink-100 to-pink-50 border-pink-200', textColor: 'text-pink-600' }
  ]

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://instagram.com/ahmddhdyatt',
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>,
      className: 'from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 hover:shadow-pink-500/30'
    },
    {
      name: 'GitHub',
      href: 'https://github.com/restuahmad29',
      icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>,
      className: 'bg-gray-800 hover:bg-gray-900'
    },
    {
      name: 'Email',
      href: 'mailto:restu29110@gmail.com',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
      className: 'from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 hover:shadow-blue-500/30'
    }
  ]

  return (
    <div className="min-h-screen overflow-auto bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <div className="flex items-center justify-center px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-16 relative min-h-screen">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-48 h-48 sm:w-96 sm:h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-48 h-48 sm:w-96 sm:h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <section className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Side - Profile Info */}
            <div className="space-y-4 sm:space-y-6 text-center md:text-left flex flex-col items-center md:items-start">
              {/* Profile Image */}
              <div className="relative group w-fit">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden ring-4 ring-white group-hover:ring-blue-300 transition-all duration-300 shadow-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <span className="text-white text-3xl sm:text-5xl font-bold">RA</span>
                </div>
              </div>

              {/* Name & Title */}
              <div className="space-y-2 sm:space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                  Restu Ahmad
                </h1>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                  <p className="text-gray-600 text-sm sm:text-base font-semibold">
                    Student
                  </p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl">
                ---!---
              </p>

              {/* Social Links */}
              <div className="flex gap-2 sm:gap-3 flex-wrap justify-center md:justify-start">
                {socialLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r ${link.className} text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg text-xs sm:text-sm`}
                  >
                    {link.icon}
                    <span className="hidden xs:inline">{link.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Side - Interests & Skills */}
            <div className="space-y-4">
              <div className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl p-4 sm:p-6 hover:border-blue-300 transition-all duration-300 shadow-xl">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Interests</h2>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {interests.map((hobby) => (
                    <div
                      key={hobby.name}
                      className="flex items-center gap-2 p-2 sm:p-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer group"
                    >
                      <div className={`p-1.5 sm:p-2 bg-gradient-to-br ${hobby.color} rounded-lg group-hover:scale-110 transition-transform duration-300 shadow-md flex-shrink-0`}>
                        {hobby.icon}
                      </div>
                      <span className="text-gray-700 font-medium text-xs sm:text-sm truncate">{hobby.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className={`bg-gradient-to-br ${stat.color} border-2 rounded-xl p-2 sm:p-3 text-center shadow-lg`}
                  >
                    <div className={`text-lg sm:text-xl font-bold ${stat.textColor}`}>{stat.value}</div>
                    <div className="text-[10px] sm:text-xs text-gray-600 leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}