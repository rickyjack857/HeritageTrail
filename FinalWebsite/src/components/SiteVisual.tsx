import { MapPin } from "lucide-react";
import type { HeritageSite } from "@/data/heritage-sites";
import { cn } from "@/lib/utils";

// Only show a photograph when one belongs to this destination.
export function SiteVisual({ site, className = "", eager = false }: {
  site: HeritageSite;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={cn("overflow-hidden bg-secondary", className)}>
      {site.image ? (
        <img src={site.image} alt={`${site.name}, ${site.city}, ${site.state}`}
          loading={eager ? "eager" : "lazy"} width={1280} height={864}
          className="h-full w-full object-cover" />
      ) : (
        <div className="heritage-location-visual flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-primary">
          <MapPin className="h-10 w-10" aria-hidden="true" />
          <span className="max-w-full text-sm font-semibold">{site.state}</span>
          <span className="max-w-full text-xs text-muted-foreground">{site.city}</span>
        </div>
      )}
    </div>
  );
}