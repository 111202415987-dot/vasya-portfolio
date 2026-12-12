export interface Profile {
  name: string;
  birth: string;
  city: string;
  phone: string;
  email: string;
  education: string;
  faculty: string;
  semester: number;
  entryYear: number;
  gpa: string;
  organization: string;
  avatar: string;
  headline: [string, string];
  about: string[];
}

export interface Skills {
  hard: string[];
  soft: string[];
}

export type AlbumCategory = "HMTI & Media" | "Event" | "Sponsorship";
export type AlbumFilter = "All" | AlbumCategory;

export interface AlbumItem {
  id: string;
  title: string;
  category: AlbumCategory;
  /** Teks peran singkat, contoh: "Sebagai: Koordinator Event ..." */
  role: string;
  caption: string;
  /** 1 gambar = bingkai tunggal, 2+ gambar = kolase */
  images: string[];
}

export interface SocialLink {
  id: "instagram" | "linkedin" | "email" | "whatsapp";
  label: string;
  handle: string;
  href: string;
}

export interface Portfolio {
  profile: Profile;
  skills: Skills;
  albumFilters: AlbumFilter[];
  album: AlbumItem[];
  socials: SocialLink[];
}
