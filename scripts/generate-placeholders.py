"""Membuat gambar placeholder SVG di public/images.
Jalankan ulang jika ingin mengubah warna/label. Ganti dengan foto asli kapan saja."""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

def svg(name, label, c1, c2, w=800, h=1000, big=None):
    big_text = ""
    if big:
        big_text = f'<text x="50%" y="52%" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="{int(w*0.38)}" fill="#F5EFEA" fill-opacity="0.9">{big}</text>'
    content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs>
<rect width="{w}" height="{h}" fill="url(#g)"/>
<circle cx="{w*0.8}" cy="{h*0.18}" r="{w*0.22}" fill="#F5EFEA" fill-opacity="0.08"/>
<circle cx="{w*0.15}" cy="{h*0.85}" r="{w*0.3}" fill="#120508" fill-opacity="0.25"/>
{big_text}
<text x="50%" y="{h*0.9}" text-anchor="middle" font-family="Arial,sans-serif" font-size="{int(w*0.035)}" fill="#F5EFEA" fill-opacity="0.75">{label}</text>
</svg>'''
    (OUT / name).write_text(content, encoding="utf-8")

svg("avatar.svg", "Ganti dengan foto Vasya", "#8E1B2F", "#22080E", big="V")
svg("album-video-profile.svg", "Video Profile HMTI", "#8E1B2F", "#3B0D18", big="01")
svg("album-feeds.svg", "Feeds HMTI", "#B3243D", "#22080E", big="02")
svg("album-seminar.svg", "Seminar Nasional TI 2025", "#3B0D18", "#8E1B2F", big="03")
svg("album-dinus-fest.svg", "DINUS FEST ITC 2026", "#22080E", "#B3243D", big="04")
for i, (a, b) in enumerate([("#8E1B2F", "#22080E"), ("#B3243D", "#3B0D18"), ("#3B0D18", "#B3243D"), ("#22080E", "#8E1B2F")], 1):
    svg(f"hitech-{i}.svg", f"HI-TECH {i}", a, b, w=600, h=600, big=str(i))
print("placeholder dibuat di", OUT)
