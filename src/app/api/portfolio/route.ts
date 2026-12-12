import { NextResponse } from "next/server";
import { getPortfolio } from "@/data/portfolio";

/**
 * GET /api/portfolio            -> seluruh data
 * GET /api/portfolio?section=album -> satu bagian saja
 * Bagian valid: profile | skills | album | socials
 */
export function GET(request: Request) {
  const data = getPortfolio();
  const section = new URL(request.url).searchParams.get("section");

  if (!section) return NextResponse.json(data);

  const sections = {
    profile: data.profile,
    skills: data.skills,
    album: data.album,
    socials: data.socials,
  } as const;

  if (section in sections) {
    return NextResponse.json(sections[section as keyof typeof sections]);
  }

  return NextResponse.json(
    { error: `Section "${section}" tidak ditemukan`, valid: Object.keys(sections) },
    { status: 404 },
  );
}
