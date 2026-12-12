import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import AlbumShowcaseSection from "@/components/AlbumShowcaseSection";
import SocialsFooterSection from "@/components/SocialsFooterSection";
import { getPortfolio } from "@/data/portfolio";

export default function Home() {
  // Data dibaca langsung di server. Endpoint yang sama tersedia di /api/portfolio.
  const { profile, skills, albumFilters, album, socials } = getPortfolio();

  return (
    <>
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-10 pt-24 sm:px-6">
        <HeroSection profile={profile} />
        <AboutSection profile={profile} />
        <SkillsSection skills={skills} avatar={profile.avatar} name={profile.name} />
        <AlbumShowcaseSection items={album} filters={albumFilters} />
        <SocialsFooterSection profile={profile} socials={socials} />
      </main>
    </>
  );
}
