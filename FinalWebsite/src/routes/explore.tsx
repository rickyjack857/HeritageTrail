import { createFileRoute } from "@tanstack/react-router";
import { RotateCcw, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SiteCard } from "@/components/SiteCard";
import { Button } from "@/components/ui/button";
import {
  HERITAGE_CATEGORIES,
  HERITAGE_SITES,
  HERITAGE_STATES,
} from "@/data/heritage-sites";
import { useHeritageStore } from "@/lib/heritage-store";
import { filterHeritageSites } from "@/lib/discovery";

interface ExploreSearch {
  category?: string;
  state?: string;
  q?: string;
}

export const Route = createFileRoute("/explore")({
  validateSearch: (search: Record<string, unknown>): ExploreSearch => {
    const next: ExploreSearch = {};
    if (typeof search["category"] === "string" && search["category"]) {
      next.category = search["category"];
    }
    if (typeof search["state"] === "string" && search["state"]) {
      next.state = search["state"];
    }
    if (typeof search["q"] === "string" && search["q"]) {
      next.q = search["q"];
    }
    return next;
  },
  head: () => ({
    meta: [
      { title: "Explore Heritage Sites | HeritageTrail" },
      {
        name: "description",
        content: "Search and filter Indian forts, temples, monuments, museums, cultural villages, and historical buildings.",
      },
      { property: "og:title", content: "Explore Heritage Sites | HeritageTrail" },
      {
        property: "og:description",
        content: "Discover curated Indian heritage destinations by category, region, or landmark name.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExplorePage,
});

function ExplorePage() {
  const initialSearch = Route.useSearch();
  const { favourites } = useHeritageStore();
  const [query, setQuery] = useState(initialSearch.q ?? "");
  const [selectedCategory, setSelectedCategory] = useState(initialSearch.category ?? "all");
  const [selectedState, setSelectedState] = useState(initialSearch.state ?? "all");

  useEffect(() => {
    setQuery(initialSearch.q ?? "");
    setSelectedCategory(initialSearch.category ?? "all");
    setSelectedState(initialSearch.state ?? "all");
  }, [initialSearch.q, initialSearch.category, initialSearch.state]);

  const filteredSites = useMemo(() => filterHeritageSites(query, selectedCategory, selectedState),
    [query, selectedCategory, selectedState]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedState("all");
  };

  return (
    <div className="heritage-section">
      <div className="heritage-container">
        <div className="max-w-2xl">
          <p className="heritage-eyebrow">Heritage Directory</p>
          <h1 className="mt-2 text-4xl font-semibold text-foreground sm:text-5xl">
            Explore India's Heritage Sites
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Six curated destinations in each of India’s 28 states and eight union territories,
            with heritage guides and map directions.
          </p>
        </div>

        <div className="mt-8 grid gap-3 rounded-lg border border-border bg-card p-4 shadow-xs md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <label className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
               placeholder="Search a state, city, or famous place…"
               list="india-region-search"
              aria-label="Search heritage sites"
              className="heritage-field pl-9"
            />
          </label>
          <datalist id="india-region-search">
            {HERITAGE_STATES.map((state) => <option key={state} value={state} />)}
          </datalist>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
            className="heritage-field"
          >
            <option value="all">All categories</option>
            {HERITAGE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            aria-label="Filter by location"
            className="heritage-field"
          >
            <option value="all">All states & regions</option>
            {HERITAGE_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>

          <Button type="button" variant="outline" onClick={resetFilters} className="h-auto py-2.5">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>
            Showing <strong className="text-foreground">{filteredSites.length}</strong> of{" "}
            {HERITAGE_SITES.length} heritage sites
          </p>
          <div className="flex flex-wrap gap-2">
            {HERITAGE_CATEGORIES.map((category) => (
              <Button
                variant="outline"
                key={category}
                type="button"
                onClick={() =>
                  setSelectedCategory(selectedCategory === category ? "all" : category)
                }
                className={
                  selectedCategory === category
                    ? "cursor-pointer rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
                    : "cursor-pointer rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {filteredSites.length === 0 ? (
          <div className="mt-12 rounded-lg border border-dashed border-border bg-card p-12 text-center">
            <h2 className="text-2xl font-semibold text-foreground">No matching sites found</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try another keyword or clear your filters to browse all curated destinations.
            </p>
            <Button type="button" onClick={resetFilters} className="mt-5">
              Show all heritage sites
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSites.map((site) => (
              <SiteCard
                key={site.slug}
                site={site}
                isFavourite={favourites.includes(site.slug)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}