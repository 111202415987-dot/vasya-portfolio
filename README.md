# Vasya Citra Narindra — Portofolio

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Struktur

```
src/
  app/
    layout.tsx            font (Plus Jakarta Sans + Playfair Display), metadata
    page.tsx              menyusun semua section
    globals.css           palet, utilitas .panel/.pill/.btn
    api/portfolio/route.ts  GET /api/portfolio[?section=profile|skills|album|socials]
  components/             Navbar, HeroSection, CircularText, AboutSection,
                          SkillsSection, AlbumShowcaseSection, SocialsFooterSection, Icons
  data/portfolio.ts       SATU sumber data (teks, skills, album, link sosmed)
  types/portfolio.ts      tipe data
public/images/            placeholder SVG (ganti dengan foto asli)
scripts/generate-placeholders.py
```

## Mengganti foto
Taruh foto asli di `public/images/` lalu ubah path di `src/data/portfolio.ts`
(`profile.avatar` dan `album[].images`). HI-TECHNOLOGY memakai 4 gambar (kolase 2x2).

## Push ke Git
```bash
git init
git add .
git commit -m "feat: fondasi portofolio"
git branch -M main
git remote add origin <URL-REPO-KAMU>
git push -u origin main
```
