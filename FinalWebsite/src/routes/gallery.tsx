import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { useEffect, useState } from "react";
import { HERITAGE_SITES } from "@/data/heritage-sites";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Heritage Gallery | HeritageTrail" },
      {
        name: "description",
        content: "Explore a photographic gallery of India's palaces, forts, temples, museums, stupas, and cultural villages.",
      },
      { property: "og:title", content: "Heritage Gallery | HeritageTrail" },
      {
        property: "og:description",
        content: "Responsive gallery with lightbox preview of Indian heritage destinations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

const GALLERY_SITES = HERITAGE_SITES.filter((site) => Boolean(site.image));

function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeSite = activeIndex !== null ? GALLERY_SITES[activeIndex] : undefined;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? 0 : (i + 1) % GALLERY_SITES.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === null ? 0 : (i - 1 + GALLERY_SITES.length) % GALLERY_SITES.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  return (
    <div className="heritage-section">
      <div className="heritage-container">
        <div className="max-w-2xl">
          <p className="heritage-eyebrow">Visual Archive</p>
          <h1 className="mt-2 text-4xl font-semibold text-foreground sm:text-5xl">
            Heritage Gallery of India
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Select any photograph to open a full lightbox view with its location and architectural story.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_SITES.map((site, index) => (
            <figure key={site.slug} className="heritage-card overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative block aspect-4/3 w-full cursor-pointer overflow-hidden bg-muted text-left"
              >
                <img
                  src={site.image}
                  alt={site.caption}
                  loading="lazy"
                  width={1280}
                  height={864}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 rounded-sm bg-heritage-deep/80 px-2.5 py-1 text-xs font-medium text-heritage-deep-foreground opacity-0 transition-opacity group-hover:opacity-100">
                  View larger
                </span>
              </button>
              <figcaption className="p-4">
                <p className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                  {site.city}, {site.state}
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-foreground">{site.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{site.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {activeSite && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSite.name} preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-heritage-deep/92 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-heritage-deep-foreground/15 bg-heritage-deep text-heritage-deep-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-heritage-deep/80 text-heritage-deep-foreground hover:bg-heritage-deep"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-16/10 bg-heritage-deep">
              <img
                src={activeSite.image}
                alt={activeSite.caption}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + GALLERY_SITES.length) % GALLERY_SITES.length)
                }
                className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-heritage-deep/80 text-heritage-deep-foreground hover:bg-heritage-deep"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_SITES.length)}
                className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-heritage-deep/80 text-heritage-deep-foreground hover:bg-heritage-deep"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-heritage-gold">
                  {activeSite.city}, {activeSite.state} · {activeIndex + 1} / {GALLERY_SITES.length}
                </p>
                <h2 className="mt-1 text-2xl font-semibold">{activeSite.name}</h2>
                <p className="mt-1 text-sm text-heritage-deep-foreground/80">{activeSite.caption}</p>
              </div>
              <Link
                to="/sites/$slug"
                params={{ slug: activeSite.slug }}
                onClick={() => setActiveIndex(null)}
                className="rounded-md bg-heritage-gold px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-heritage-gold/90"
              >
                Read Site Guide
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}