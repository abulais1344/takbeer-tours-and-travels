"use client";

import { useDeferredValue, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PackageCard } from "@/components/PackageCard";
import { PackagesFiltersPanel } from "@/components/packages/PackagesFiltersPanel";
import {
  filterAndSortPackages,
  getPackagePriceBounds,
} from "@/lib/package-filters";
import type {
  PackageDurationFilter,
  PackageSortOption,
  UmrahPackage,
} from "@/lib/package-types";

interface PackagesCatalogProps {
  packages: UmrahPackage[];
}

export function PackagesCatalog({ packages }: PackagesCatalogProps) {
  const [minPrice, maxPrice] = getPackagePriceBounds(packages);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [duration, setDuration] = useState<PackageDurationFilter>("all");
  const [sort, setSort] = useState<PackageSortOption>("price-asc");
  const [priceRange, setPriceRange] = useState<[number, number]>([minPrice, maxPrice]);

  const filteredPackages = filterAndSortPackages(packages, {
    duration,
    priceRange,
    search: deferredSearch,
    sort,
  });

  function handleReset() {
    setSearch("");
    setDuration("all");
    setSort("price-asc");
    setPriceRange([minPrice, maxPrice]);
  }

  return (
    <div className="grid gap-8 md:grid-cols-[320px_minmax(0,1fr)] md:items-start">
      <aside className="hidden md:block md:sticky md:top-24">
        <PackagesFiltersPanel
          duration={duration}
          maxPrice={maxPrice}
          minPrice={minPrice}
          priceRange={priceRange}
          resultCount={filteredPackages.length}
          search={search}
          sort={sort}
          totalCount={packages.length}
          onDurationChange={setDuration}
          onPriceRangeChange={setPriceRange}
          onReset={handleReset}
          onSearchChange={setSearch}
          onSortChange={setSort}
        />
      </aside>

      <div className="space-y-6">
        <div className="rounded-3xl border border-emerald-100/80 bg-white/90 p-4 shadow-sm shadow-emerald-950/5 dark:border-emerald-900/60 dark:bg-gray-950/80 md:hidden">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
                Package controls
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {filteredPackages.length} of {packages.length} packages visible
              </p>
            </div>
            <Button
              variant="outline"
              className="border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-gray-950 dark:text-emerald-200 dark:hover:bg-emerald-950/40"
              onClick={() => setMobileFiltersOpen((current) => !current)}
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
              <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${mobileFiltersOpen ? "rotate-180" : ""}`} />
            </Button>
          </div>
          {mobileFiltersOpen ? (
            <PackagesFiltersPanel
              className="mt-4 shadow-none"
              duration={duration}
              maxPrice={maxPrice}
              minPrice={minPrice}
              priceRange={priceRange}
              resultCount={filteredPackages.length}
              search={search}
              sort={sort}
              totalCount={packages.length}
              onDurationChange={setDuration}
              onPriceRangeChange={setPriceRange}
              onReset={handleReset}
              onSearchChange={setSearch}
              onSortChange={setSort}
            />
          ) : null}
        </div>

        <div className="flex flex-col gap-3 rounded-3xl border border-emerald-100/80 bg-white p-5 shadow-sm shadow-emerald-950/5 dark:border-emerald-900/60 dark:bg-gray-950 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300">
              Curated for trust and comfort
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-gray-950 dark:text-white">
              Compare packages with transparent pricing
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-gray-600 dark:text-gray-300">
            Refine by budget, trip length, and package name. The filtering layer is local today and structured to move cleanly behind an API later.
          </p>
        </div>

        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} ctaLabel="View Details & Book" inclusionsToShow={4} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-emerald-200 bg-white/80 px-6 py-14 text-center dark:border-emerald-900/60 dark:bg-gray-950/70">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300">
              No matching packages
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-gray-950 dark:text-white">
              Adjust your filters to see more options
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-600 dark:text-gray-300">
              Try widening the price range, clearing the search, or switching to another duration.
            </p>
            <Button onClick={handleReset} className="mt-6 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500">
              Reset filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
