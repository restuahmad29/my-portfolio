"use client"

import Image from "next/image"
import Link from "next/link"
import { galleries } from "@/data/gallery"
import { notFound, useParams } from "next/navigation"
import Masonry from "react-masonry-css"

export default function GalleryDetailPage() {
  const params = useParams()
  const slug = params.slug as string

  const gallery = galleries.find(
    (item) => item.slug === slug
  )

  if (!gallery) return notFound()

  const breakpointColumns = {
    default: 3,
    1024: 2,
    640: 1
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          href="/galeri"
          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 font-medium mb-6 sm:mb-8 text-sm sm:text-base shadow-sm hover:shadow-md"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Kembali ke Galeri</span>
        </Link>

        {/* Title Section */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            {gallery.title}
          </h1>
          <div className="h-1 w-20 sm:w-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto" />
        </div>

        {/* Masonry Grid */}
        <Masonry
          breakpointCols={breakpointColumns}
          className="flex gap-3 sm:gap-4 lg:gap-6"
          columnClassName="flex flex-col gap-3 sm:gap-4 lg:gap-6"
        >
          {gallery.photos.map((photo, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-lg sm:rounded-xl shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <Image
                src={photo}
                alt={`${gallery.title} ${index + 1}`}
                width={400}
                height={300}
                className="rounded-lg sm:rounded-xl w-full h-auto group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg sm:rounded-xl" />
              
              {/* Image Number Badge */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs sm:text-sm font-semibold text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                {index + 1}
              </div>
            </div>
          ))}
        </Masonry>

        {/* Empty State */}
        {gallery.photos.length === 0 && (
          <div className="text-center py-12 sm:py-16 lg:py-20 px-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center">
              <svg className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Belum Ada Foto</h3>
            <p className="text-sm sm:text-base text-gray-600">Foto akan segera ditambahkan</p>
          </div>
        )}

        {/* Photo Count */}
        {gallery.photos.length > 0 && (
          <div className="text-center mt-8 sm:mt-10 lg:mt-12">
            <p className="text-sm sm:text-base text-gray-600">
              Total <span className="font-bold text-gray-800">{gallery.photos.length}</span> foto
            </p>
          </div>
        )}
      </div>
    </section>
  )
}