import type { Portfolio } from "@/types/portfolio";

/**
 * Satu-satunya sumber data portofolio.
 * Ganti gambar placeholder di /public/images dengan foto asli
 * (pakai nama file yang sama, atau ubah path-nya di sini).
 */
export const portfolio: Portfolio = {
  profile: {
    name: "Vasya Citra Narindra",
    birth: "Semarang, 13 Januari 2006",
    city: "Semarang",
    phone: "081229339389",
    email: "vasyaactraa@gmail.com",
    education: "Teknik Informatika",
    faculty: "Fakultas Teknologi Cerdas",
    semester: 5,
    entryYear: 2024,
    gpa: "3,82",
    organization: "Himpunan Mahasiswa Teknik Informatika",
    avatar: "/images/avatar.svg",
    headline: ["Kreatif di layar,", "logis di balik kode."],
    about: [
      "Aku Vasya, mahasiswa Teknik Informatika di Fakultas Teknologi Cerdas yang betah di dua dunia sekaligus: timeline editing dan editor kode.",
      "Di Departemen Media Informasi HMTI, aku belajar membuat konten yang punya cerita, mulai dari video profile, feeds, sampai dokumentasi acara. Di kelas, aku belajar merapikan logika, struktur data, dan query. Dua-duanya mengajarkan hal yang sama: detail kecil menentukan hasil akhir.",
      "Aku suka bekerja dalam tim, senang mengoordinasi orang, dan nyaman berpindah peran, dari operator di balik layar sampai koordinator event.",
    ],
  },
  skills: {
    hard: ["Canva", "Figma", "Microsoft Word", "CapCut", "HTML", "MySQL"],
    soft: [
      "Teamwork",
      "Communication",
      "Time Management",
      "Leadership",
      "Creativity",
      "Problem Solving",
      "Adaptability",
      "Negotiation",
    ],
  },
  albumFilters: ["All", "HMTI & Media", "Event", "Sponsorship"],
  album: [
    {
      id: "video-profile-hmti",
      title: "Video Profile HMTI",
      category: "HMTI & Media",
      role: "Sebagai: Tim Produksi / Anggota Departemen Media Informasi HMTI",
      caption: "Video profil himpunan yang memperkenalkan HMTI lewat visual dan cerita.",
      images: ["/images/album-video-profile.svg"],
    },
    {
      id: "feeds-hmti",
      title: "Feeds HMTI",
      category: "HMTI & Media",
      role: "Sebagai: Anggota Departemen Media Informasi HMTI",
      caption: "Rangkaian feeds Instagram HMTI yang dirancang konsisten dan mudah dikenali.",
      images: ["/images/album-feeds.svg"],
    },
    {
      id: "seminar-nasional-ti-2025",
      title: "Seminar Nasional Teknik Informatika 2025",
      category: "Event",
      role: "Sebagai: Operator Seminar · Anggota Dekorasi & Dokumentasi",
      caption: "Menjalankan sesi seminar dari balik layar, sambil menata dekorasi dan mengabadikan momennya.",
      images: ["/images/album-seminar.svg"],
    },
    {
      id: "dinus-fest-itc-2026",
      title: "DINUS FEST ITC 2026",
      category: "Event",
      role: "Sebagai: Koordinator Event DINUS FEST ITC 2026",
      caption: "Mengoordinasi jalannya event dari persiapan sampai hari-H.",
      images: ["/images/album-dinus-fest.svg"],
    },
    {
      id: "hi-technology-2026",
      title: "HI-TECHNOLOGY 2026",
      category: "Sponsorship",
      role: "Sebagai: Anggota Sponsorship HI-TECHNOLOGY 2026",
      caption: "Kumpulan momen sponsorship HI-TECHNOLOGY 2026.",
      images: [
        "/images/hitech-1.svg",
        "/images/hitech-2.svg",
        "/images/hitech-3.svg",
        "/images/hitech-4.svg",
      ],
    },
  ],
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@vasyactra",
      href: "https://instagram.com/vasyactra",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Vasya Citra Narindra",
      href: "https://www.linkedin.com/in/vasya-citra-narindra",
    },
    {
      id: "email",
      label: "Email",
      handle: "vasyaactraa@gmail.com",
      href: "mailto:vasyaactraa@gmail.com",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      handle: "081229339389",
      href: "https://wa.me/6281229339389",
    },
  ],
};

export function getPortfolio(): Portfolio {
  return portfolio;
}
