import { HERITAGE_SITES } from "@/data/heritage-sites";

export function filterHeritageSites(query = "", category = "all", state = "all") {
  const words = query.trim().toLocaleLowerCase("en-IN").split(/\s+/).filter(Boolean);
  return HERITAGE_SITES.filter((site) => {
    const searchable = `${site.name} ${site.city} ${site.state} ${site.category}`.toLocaleLowerCase("en-IN");
    return (category === "all" || site.category === category)
      && (state === "all" || site.state === state)
      && words.every((word) => searchable.includes(word));
  });
}

export function calculateVisitReadiness(savedCount: number, planCount: number) {
  // Signing in is access, not completed visit planning: a new visitor starts at zero.
  return (savedCount > 0 ? 50 : 0) + (planCount > 0 ? 50 : 0);
}