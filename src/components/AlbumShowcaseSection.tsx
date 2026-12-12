"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "framer-motion";
import Icon from "./Icons";
import { EDITORIAL_EASE, SPRING_GENTLE, SPRING_SNAPPY } from "@/lib/motion";
import type { AlbumCategory, AlbumFilter, AlbumItem } from "@/types/portfolio";

interface Props {
  items: AlbumItem[];
  filters: AlbumFilter[];
}

const CATEGORIES: AlbumCategory[] = ["HMTI & Media", "Event", "Sponsorship"];
const SWIPE_DISTANCE = 65;
const SWIPE_VELOCITY = 420;
const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif|avif|svg|bmp|heic|heif)$/i;

function isImageFile(file: File): boolean {
  return file.type.startsWith("image/") || IMAGE_EXT_RE.test(file.name);
}

/* ------------------------------------------------------------------ */
/* Satu bingkai foto di tumpukan                                       */
/* ------------------------------------------------------------------ */
function AlbumFrame({
  item,
  offset,
  revealed,
  onSelect,
  onToggle,
  onSwipe,
}: {
  item: AlbumItem;
  offset: number;
  revealed: boolean;
  onSelect: () => void;
  onToggle: () => void;
  onSwipe: (dir: 1 | -1) => void;
}) {
  const reduce = useReducedMotion();
  const wiggle = useAnimationControls();
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-180, 0, 180], [-9, 0, 9]);
  const isDraggingRef = useRef(false);

  const isActive = offset === 0;
  const isGallery = item.images.length > 1;
  const isVisibleInStack = offset <= 3;

  useEffect(() => {
    if (!isActive) {
      dragX.set(0);
    }
  }, [isActive, dragX]);

  function handleTap() {
    if (isDraggingRef.current) return;
    if (!isActive) {
      onSelect();
      return;
    }
    onToggle();
    if (!reduce) {
      wiggle.start({
        rotate: [0, -2.5, 2.5, -1.2, 0],
        scale: [1, 1.025, 1],
        transition: { duration: 0.45, ease: EDITORIAL_EASE },
      });
    }
  }

  function handleDragStart() {
    isDraggingRef.current = true;
  }

  function handleDragEnd(_: unknown, info: PanInfo) {
    window.setTimeout(() => {
      isDraggingRef.current = false;
    }, 80);

    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) {
      onSwipe(1);
    } else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) {
      onSwipe(-1);
    }
  }

  return (
    <motion.div
      className="absolute inset-0 select-none"
      style={{
        zIndex: 20 - offset,
        pointerEvents: isVisibleInStack ? "auto" : "none",
      }}
      initial={false}
      animate={{
        x: offset * 20,
        y: offset * 9,
        scale: 1 - offset * 0.05,
        rotate: isActive ? 0 : offset * 2.8,
        opacity: offset > 2 ? 0 : 1 - offset * 0.08,
      }}
      transition={reduce ? { duration: 0 } : SPRING_GENTLE}
      aria-hidden={!isActive}
    >
      <motion.div
        className={`h-full w-full ${isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
        style={{
          touchAction: "pan-y",
          x: isActive ? dragX : 0,
          rotate: isActive && !reduce ? dragRotate : 0,
        }}
        drag={isActive ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragSnapToOrigin
        dragElastic={0.5}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onTap={handleTap}
      >
        <motion.div
          animate={wiggle}
          className="relative h-full w-full overflow-hidden rounded-[1.75rem] border-[7px] border-cream bg-cream shadow-[0_26px_55px_-18px_rgba(0,0,0,0.72)]"
        >
        {/* Pita kecil scrapbook di bingkai aktif */}
        {isActive && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-2 z-10 h-3.5 w-14 -translate-x-1/2 -rotate-1 rounded-sm bg-crimson/25 backdrop-blur-sm"
          />
        )}

        {isGallery ? (
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5 bg-cream p-0.5">
            {item.images.slice(0, 4).map((src, i) => (
              <div key={src + i} className="overflow-hidden rounded-xl bg-ink-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${item.title} ${i + 1}`}
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.images[0]}
            alt={item.title}
            draggable={false}
            className="h-full w-full rounded-[1.25rem] object-cover"
          />
        )}

        {/* Indikator klik di kanan atas pada bingkai terdepan */}
        {isActive && (
          <div className="pointer-events-none absolute right-3 top-3 z-10">
            <span className="inline-flex items-center gap-1 rounded-full bg-ink-950/80 px-2.5 py-1 text-[11px] font-medium text-cream/90 backdrop-blur-sm">
              <Icon name="sparkle" className="h-3 w-3 text-crimson-bright" />
              {revealed ? "Tutup info" : "Klik untuk peran"}
            </span>
          </div>
        )}

        {/* Keterangan kecil ringkas, selalu tampil saat belum dibuka */}
        {isActive && !revealed && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/95 via-ink-950/70 to-transparent p-4 pt-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rose/90">
              {item.category}
            </p>
            <p className="mt-0.5 text-sm font-bold leading-snug text-cream">{item.title}</p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-rose/90">{item.caption}</p>
          </div>
        )}

        {/* Peran & keterangan lengkap, muncul halus saat diklik */}
        <AnimatePresence>
          {isActive && revealed && (
            <motion.div
              key="reveal"
              initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0.6 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: "100%", opacity: 0.6 }}
              transition={reduce ? { duration: 0.15 } : SPRING_SNAPPY}
              className="absolute inset-x-0 bottom-0 border-t border-cream/15 bg-ink-950/95 p-5 backdrop-blur-md"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rose">
                {item.category}
              </p>
              <h3 className="mt-1 text-lg font-extrabold leading-tight text-cream">{item.title}</h3>
              <p className="mt-2.5 inline-block rounded-2xl bg-crimson px-3 py-1.5 text-xs font-semibold leading-snug text-cream shadow-sm">
                {item.role}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-rose sm:text-sm">{item.caption}</p>
            </motion.div>
          )}
        </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Section utama                                                       */
/* ------------------------------------------------------------------ */
export default function AlbumShowcaseSection({ items, filters }: Props) {
  const reduce = useReducedMotion();
  const [userItems, setUserItems] = useState<AlbumItem[]>([]);
  const [filter, setFilter] = useState<AlbumFilter>("All");
  const [dropCategory, setDropCategory] = useState<AlbumCategory>("HMTI & Media");
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [notice, setNotice] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrls = useRef<Map<string, string>>(new Map());
  const dragDepthRef = useRef(0);

  useEffect(() => {
    const urls = objectUrls.current;
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
      urls.clear();
    };
  }, []);

  const visible = useMemo(() => {
    const all = [...userItems, ...items];
    return filter === "All" ? all : all.filter((i) => i.category === filter);
  }, [userItems, items, filter]);

  const n = visible.length;
  const active = n ? Math.min(index, n - 1) : 0;

  const go = useCallback(
    (delta: number) => {
      if (!n) return;
      setIndex((i) => (Math.min(i, n - 1) + delta + n) % n);
      setRevealed(false);
    },
    [n],
  );

  function chooseFilter(f: AlbumFilter) {
    setFilter(f);
    setIndex(0);
    setRevealed(false);
  }

  function addFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList).filter(isImageFile);
    if (!files.length) {
      setNotice("Pilih file gambar yang valid (JPG, PNG, WEBP, GIF, dll).");
      return;
    }

    const created: AlbumItem[] = files.map((file, i) => {
      const id = `drop-${Date.now()}-${i}`;
      const url = URL.createObjectURL(file);
      objectUrls.current.set(id, url);
      return {
        id,
        title: file.name.replace(/\.[^.]+$/, "") || "Foto baru",
        category: dropCategory,
        role: `Sebagai: Dokumentasi pribadi · ${dropCategory}`,
        caption: "Foto yang ditambahkan melalui Drop Pict.",
        images: [url],
      };
    });

    setUserItems((prev) => [...created, ...prev]);
    setFilter((curr) => (curr === "All" ? "All" : dropCategory));
    setIndex(0);
    setRevealed(false);
    setNotice(
      `${created.length} foto ditambahkan ke ${dropCategory} dan siap di-slide atau diklik.`,
    );
  }

  function removeUserItem(id: string) {
    const url = objectUrls.current.get(id);
    if (url) {
      URL.revokeObjectURL(url);
      objectUrls.current.delete(id);
    }
    setUserItems((prev) => prev.filter((item) => item.id !== id));
    setIndex(0);
    setRevealed(false);
    setNotice("Foto Drop Pict dihapus dari sesi ini.");
  }

  const current = visible[active];
  const isCurrentUserItem = current ? current.id.startsWith("drop-") : false;

  return (
    <section id="album" className="panel overflow-hidden px-6 py-12 sm:px-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="editorial-kicker mb-3">
            <Icon name="sparkle" className="h-3.5 w-3.5 text-crimson-bright" />
            Interactive Showcase
          </p>
          <h2 className="font-serif text-5xl italic text-cream sm:text-7xl">Album &amp; Works</h2>
          <p className="mt-3 max-w-xl text-rose">
            Geser, klik tumpukan, atau gunakan tombol panah untuk berpindah karya. Klik foto
            terdepan untuk memunculkan peran dan keterangannya.
          </p>
        </div>
      </div>

      {/* Filter kategori dengan indikator sliding pill */}
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori">
        {filters.map((f) => {
          const isSelected = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => chooseFilter(f)}
              className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isSelected
                  ? "border-crimson text-cream"
                  : "border-ink-800 bg-ink-950/70 text-rose hover:bg-ink-800 hover:text-cream"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="album-filter-active"
                  transition={reduce ? { duration: 0 } : SPRING_SNAPPY}
                  className="absolute inset-0 rounded-full bg-crimson shadow-md shadow-crimson/25"
                />
              )}
              <span className="relative z-10">{f}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[auto_1fr]">
        {/* Tumpukan bingkai */}
        <div
          className="mx-auto w-[min(74vw,20.5rem)] pb-4 pr-8 outline-none sm:pr-10"
          tabIndex={0}
          aria-label="Tumpukan foto interaktif, gunakan panah kiri atau kanan untuk navigasi"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(-1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              go(1);
            }
          }}
        >
          <div className="relative aspect-[4/5] w-full">
            {n === 0 && (
              <div className="absolute inset-0 grid place-items-center rounded-[1.75rem] border border-dashed border-rose/40 bg-ink-950/40 p-6 text-center text-sm text-rose">
                Belum ada foto di kategori ini. Tambahkan lewat Drop Pict.
              </div>
            )}
            {visible.map((item, i) => {
              const offset = (i - active + n) % n;
              return (
                <AlbumFrame
                  key={item.id}
                  item={item}
                  offset={offset}
                  revealed={revealed}
                  onSelect={() => {
                    setIndex(i);
                    setRevealed(false);
                  }}
                  onToggle={() => setRevealed((v) => !v)}
                  onSwipe={go}
                />
              );
            })}
          </div>
        </div>

        {/* Panel kontrol & keterangan aktif */}
        <div className="min-w-0 space-y-7">
          <div aria-live="polite" className="min-h-[7rem]">
            <AnimatePresence mode="wait">
              {current && (
                <motion.div
                  key={current.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  <div className="flex flex-wrap items-center gap-2 text-sm text-rose">
                    <span className="font-semibold text-cream">
                      {String(active + 1).padStart(2, "0")}
                    </span>
                    <span>/</span>
                    <span>{String(n).padStart(2, "0")}</span>
                    <span>·</span>
                    <span className="rounded-full border border-ink-800 bg-ink-950/70 px-2.5 py-0.5 text-xs text-rose">
                      {current.category}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl italic leading-tight text-cream sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-rose">
                    {current.caption}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Tombol navigasi & hapus item user */}
          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              onClick={() => go(-1)}
              disabled={n < 2}
              whileHover={n >= 2 && !reduce ? { scale: 1.06 } : undefined}
              whileTap={n >= 2 && !reduce ? { scale: 0.94 } : undefined}
              aria-label="Foto sebelumnya"
              className="grid h-12 w-12 place-items-center rounded-full border border-rose/40 text-cream transition-colors hover:bg-ink-800 disabled:opacity-30"
            >
              <Icon name="left" />
            </motion.button>
            <motion.button
              type="button"
              onClick={() => go(1)}
              disabled={n < 2}
              whileHover={n >= 2 && !reduce ? { scale: 1.06 } : undefined}
              whileTap={n >= 2 && !reduce ? { scale: 0.94 } : undefined}
              aria-label="Foto berikutnya"
              className="grid h-12 w-12 place-items-center rounded-full bg-crimson text-cream shadow-md shadow-crimson/25 transition-colors hover:bg-crimson-bright disabled:opacity-30"
            >
              <Icon name="right" />
            </motion.button>

            {current && (
              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="rounded-full border border-ink-800 bg-ink-950/70 px-4 py-2.5 text-xs font-semibold text-cream transition-colors hover:border-crimson hover:bg-ink-800"
              >
                {revealed ? "Sembunyikan info frame" : "Lihat peran di frame"}
              </button>
            )}

            {isCurrentUserItem && current && (
              <button
                type="button"
                onClick={() => removeUserItem(current.id)}
                aria-label={`Hapus ${current.title}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose/30 px-3.5 py-2.5 text-xs font-medium text-rose transition-colors hover:border-crimson hover:bg-crimson/20 hover:text-cream"
              >
                <Icon name="trash" className="h-3.5 w-3.5" />
                Hapus foto
              </button>
            )}
          </div>

          {/* Thumbnail */}
          <div className="flex flex-wrap gap-2.5">
            {visible.map((item, i) => {
              const isThumbActive = i === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setIndex(i);
                    setRevealed(false);
                  }}
                  aria-label={`Buka ${item.title}`}
                  aria-current={isThumbActive}
                  className={`relative h-14 w-12 overflow-hidden rounded-xl transition-all duration-200 ${
                    isThumbActive ? "scale-105 opacity-100" : "opacity-55 hover:opacity-95"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.images[0]} alt="" className="h-full w-full object-cover" />
                  {isThumbActive && (
                    <motion.span
                      layoutId="album-thumb-active"
                      transition={reduce ? { duration: 0 } : SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 rounded-xl border-2 border-cream ring-2 ring-crimson/60"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Drop Pict */}
          <motion.div
            animate={
              dragOver && !reduce
                ? { scale: 1.01 }
                : { scale: 1 }
            }
            transition={SPRING_SNAPPY}
            onDragEnter={(e) => {
              e.preventDefault();
              dragDepthRef.current += 1;
              setDragOver(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = "copy";
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
              if (dragDepthRef.current === 0) setDragOver(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              dragDepthRef.current = 0;
              setDragOver(false);
              addFiles(e.dataTransfer.files);
            }}
            className={`rounded-3xl border-2 border-dashed p-5 transition-colors duration-200 sm:p-6 ${
              dragOver
                ? "border-cream bg-crimson/35 shadow-[0_0_0_4px_rgba(142,27,47,0.28)]"
                : "border-rose/35 bg-ink-950/55 hover:border-rose/55"
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <motion.div
                animate={dragOver && !reduce ? { y: [-2, 2, -2] } : { y: 0 }}
                transition={
                  dragOver ? { duration: 0.8, repeat: Infinity, ease: "easeInOut" } : undefined
                }
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors ${
                  dragOver ? "bg-cream text-ink-950" : "bg-crimson text-cream"
                }`}
              >
                <Icon name="upload" />
              </motion.div>

              <div className="min-w-0 flex-1">
                <p className="font-serif text-2xl italic text-cream">Drop Pict</p>
                <p className="text-sm text-rose">
                  {dragOver
                    ? "Lepaskan foto di sini untuk langsung masuk ke album."
                    : "Tarik & lepas foto ke sini, atau pilih langsung dari galeri perangkat."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="btn min-h-[44px] w-full bg-cream text-ink-950 hover:bg-rose sm:w-auto"
              >
                Pilih foto
              </button>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  if (e.target.files?.length) addFiles(e.target.files);
                  e.target.value = "";
                }}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-rose/85">
                Masukkan ke:
              </span>
              {CATEGORIES.map((c) => {
                const selected = dropCategory === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setDropCategory(c)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      selected
                        ? "border-crimson bg-crimson text-cream"
                        : "border-ink-800 bg-ink-900/80 text-rose hover:bg-ink-800 hover:text-cream"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 min-h-5 text-xs text-rose sm:text-sm" role="status" aria-live="polite">
              {notice}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
