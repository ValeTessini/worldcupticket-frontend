import FilterChipGroup from "./FilterChipGroup";

import { Search, SlidersHorizontal } from "lucide-react";

export default function MatchFilter() {
  return (
    <div className="mt-6 rounded-xl border border-border/60 bg-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        <SlidersHorizontal />
        <p>Filter</p>
      </div>
      <div className="flex items-center mt-4 gap-4">
        <div className="flex flex-1 relative items-center gap-2">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"/>
          <input type="search" placeholder="Buscar por equipo, ciudad o estadio..." className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring" />
      </div>
        {/*Aca va el FilterChipGroup*/}
      </div>
    </div>
  );
}
