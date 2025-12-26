import Image from "next/image"
import Link from "next/link"
import { galleries } from "@/data/gallery"

export const metadata = {
  title: "Galeri | Portfolio",
  description: "Kumpulan galeri foto",
}

export default function GalleryPage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 sm:mb-12 text-center">
          <div className="inline-block">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
              Galeri
            </h1>
            <div className="h-1 w-16 sm:w-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto" />
          </div>
          <p className="text-gray-700 text-sm sm:text-base mt-4 max-w-2xl mx-auto px-4">
            Kumpulan momen
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {galleries.map((gallery, index) => (
            <div
              key={gallery.slug}
              className="group relative bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden bg-gray-200">
                <Image
                  src={gallery.cover}
                  alt={gallery.title}
                  width={400}
                  height={250}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Badge */}
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4 px-2.5 sm:px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Gallery
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5 lg:p-6">
                <h2 className="font-bold text-lg sm:text-xl text-gray-800 mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                  {gallery.title}
                </h2>

                <Link
                  href={`/galeri/${gallery.slug}`}
                  className="inline-flex items-center gap-2 text-sm sm:text-base text-gray-600 hover:text-blue-600 font-medium group/link transition-colors duration-300"
                >
                  <span>Lihat Semua</span>
                  <svg 
                    className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tl from-gray-100 to-transparent rounded-tl-full opacity-50" />
            </div>
          ))}
        </div>

        {/* Empty State (if no galleries) */}
        {galleries.length === 0 && (
          <div className="text-center py-12 sm:py-16 lg:py-20 px-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center">
              <svg className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Belum Ada Galeri</h3>
            <p className="text-sm sm:text-base text-gray-600">Galeri akan segera ditambahkan</p>
          </div>
        )}
      </div>
    </section>
  )
}