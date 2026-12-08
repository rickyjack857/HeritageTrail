import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarCheck, Compass } from "lucide-react";
import heroMysorePalace from "@/assets/hero-mysore-palace.jpg";
import { SiteCard } from "@/components/SiteCard";
import { Button } from "@/components/ui/button";
import {
  HERITAGE_CATEGORIES,
  HERITAGE_SITES,
  HERITAGE_STATES,
} from "@/data/heritage-sites";
import { useHeritageStore } from "@/lib/heritage-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HeritageTrail | Discover India's Heritage. Travel Responsibly." },
      {
        name: "description",
        content: "Explore India's palaces, forts, temples, museums, and cultural villages while practising responsible heritage tourism.",
      },
      { property: "og:title", content: "HeritageTrail | Discover India's Heritage. Travel Responsibly." },
      {
        property: "og:description",
        content: "Explore India's palaces, forts, temples, museums, and cultural villages while practising responsible heritage tourism.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { favourites } = useHeritageStore();
  const featuredSites = HERITAGE_SITES.filter((s) => s.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[36rem] overflow-hidden bg-heritage-deep sm:min-h-[42rem]">
        <img
          src={heroMysorePalace}
          alt="Mysore Palace illuminated at dusk across its lush royal gardens"
          width={1600}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="heritage-hero-scrim absolute inset-0" />

        <div className="heritage-container relative flex min-h-[36rem] flex-col justify-center py-16 text-heritage-deep-foreground sm:min-h-[42rem] sm:py-24">
          <div className="max-w-2xl">
            <p className="heritage-eyebrow-gold">Local Heritage Discovery · India</p>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.05] sm:text-7xl">
              Discover India's Heritage. Travel Responsibly.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-heritage-deep-foreground/90 sm:text-lg">
              Explore forts, temples, palaces, museums, and living craft villages across India.
              Learn the history before you arrive, plan thoughtfully, and help preserve every landmark.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild variant="hero" size="lg">
                <Link to="/explore">
                  Explore Heritage Sites
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <Link to="/visit">Plan Your Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="heritage-band-warm border-b border-border">
        <div className="heritage-container grid grid-cols-2 gap-6 py-7 md:grid-cols-4">
          <div>
            <p className="font-display text-4xl font-semibold text-primary">{HERITAGE_STATES.length}</p>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              States & Union Territories
            </p>
          </div>
          <div>
            <p className="font-display text-4xl font-semibold text-primary">{HERITAGE_SITES.length}</p>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Curated Landmarks
            </p>
          </div>
          <div>
            <p className="font-display text-4xl font-semibold text-primary">
              {HERITAGE_CATEGORIES.length}
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Heritage Categories
            </p>
          </div>
          <div>
            <p className="font-display text-4xl font-semibold text-primary">100%</p>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Preservation Focus
            </p>
          </div>
        </div>
      </section>

      {/* Featured Heritage Destinations */}
      <section className="heritage-section">
        <div className="heritage-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl font-semibold text-foreground sm:text-5xl">
                Featured Heritage Destinations
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
                Iconic palaces, timeless granite temples, and hilltop fortresses with visitor guides
                and preservation etiquette.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              View all {HERITAGE_SITES.length} sites
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSites.map((site) => (
              <SiteCard
                key={site.slug}
                site={site}
                isFavourite={favourites.includes(site.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="heritage-band-warm heritage-section border-y border-border">
        <div className="heritage-container">
          <h2 className="text-4xl font-semibold text-foreground sm:text-5xl">
            Browse by Heritage Category
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            Jump straight to the architectural traditions and cultural spaces that inspire your next journey.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HERITAGE_CATEGORIES.map((category) => {
              const count = HERITAGE_SITES.filter((s) => s.category === category).length;
              return (
                <Link
                  key={category}
                  to="/explore"
                  search={{ category }}
                  className="heritage-card flex items-center justify-between p-5"
                >
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground">{category}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {count} curated destination{count === 1 ? "" : "s"}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-primary" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose HeritageTrail */}
      <section className="heritage-section">
        <div className="heritage-container">
          <h2 className="text-4xl font-semibold text-foreground sm:text-5xl">
            Why Travel With HeritageTrail
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            <div>
              <BookOpen className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-2xl font-semibold text-foreground">
                Context Before You Go
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Every landmark page pairs architectural history with sample visiting hours, entry
                tariffs, and map directions so you arrive informed.
              </p>
            </div>
            <div>
              <CalendarCheck className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-2xl font-semibold text-foreground">
                Thoughtful Visit Planning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Save favourites to your dashboard, build a demo visit itinerary, and calculate
                passes or certified local guide fees upfront.
              </p>
            </div>
            <div>
              <Compass className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-2xl font-semibold text-foreground">
                Community-First Discovery
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Spotlight living cultural villages and regional museums alongside renowned wonders
                to sustain local artisans.
              </p>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
