// Data galeri statis (dummy data)
// Mudah diganti dengan API atau database di masa depan

export type GalleryCategory = {
  slug: string
  title: string
  cover: string
  photos: string[]
}

export const galleries: GalleryCategory[] = [
  {
    slug: "merbabu",
    title: "Merbabu",
    cover: "/images/merbabu/cover.jpg",
    photos: [
      "/images/merbabu/1.jpg",
      "/images/merbabu/2.jpg",
      "/images/merbabu/3.jpg",
      "/images/merbabu/4.jpg",
      "/images/merbabu/5.jpg",
      "/images/merbabu/6.jpg",
      "/images/merbabu/7.jpg",
      "/images/merbabu/8.jpg",
      "/images/merbabu/9.jpg",
      "/images/merbabu/10.jpg",
      "/images/merbabu/11.jpg",
    ],
  },
  {
    slug: "sindoro",
    title: "Sindoro",
    cover: "/images/sindoro/cover.jpeg",
    photos: [
      "/images/sindoro/1.jpeg",
      "/images/sindoro/2.jpeg",
      "/images/sindoro/3.jpeg",
      "/images/sindoro/4.jpeg",
      "/images/sindoro/5.jpeg",
      "/images/sindoro/6.jpeg",
    ],
  },
  {
    slug: "ungaran",
    title: "Ungaran",
    cover: "/images/ungaran/cover.jpeg",
    photos: [
      "/images/ungaran/1.jpeg",
      "/images/ungaran/2.jpeg",
      "/images/ungaran/3.jpeg",
      "/images/ungaran/4.jpeg",
      "/images/ungaran/5.jpeg",
      "/images/ungaran/6.jpeg",
      "/images/ungaran/7.jpeg",
      "/images/ungaran/8.jpeg",
      "/images/ungaran/9.jpeg",
      "/images/ungaran/10.jpeg",
      "/images/ungaran/11.jpeg",
    ],
  },
]
