import type {
  PackageDurationFilter,
  PackageFiltersState,
  UmrahPackage,
} from "@/lib/package-types";

export const PACKAGE_DURATION_OPTIONS: Array<{
  label: string;
  value: PackageDurationFilter;
}> = [
  { label: "All durations", value: "all" },
  { label: "7 days", value: "7" },
  { label: "10 days", value: "10" },
  { label: "15 days", value: "15" },
];

export function parseDurationDays(duration: string): number {
  const match = duration.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

export function getPackagePriceBounds(packageList: UmrahPackage[]): [number, number] {
  if (packageList.length === 0) {
    return [0, 0];
  }

  const prices = packageList.map((pkg) => pkg.price);
  return [Math.min(...prices), Math.max(...prices)];
}

export function filterAndSortPackages(
  packageList: UmrahPackage[],
  filters: PackageFiltersState,
): UmrahPackage[] {
  const normalizedSearch = filters.search.trim().toLowerCase();

  return [...packageList]
    .filter((pkg) => {
      const durationDays = parseDurationDays(pkg.duration);
      const matchesSearch =
        normalizedSearch.length === 0 ||
        pkg.title.toLowerCase().includes(normalizedSearch);
      const matchesDuration =
        filters.duration === "all" || durationDays === Number(filters.duration);
      const matchesPrice =
        pkg.price >= filters.priceRange[0] && pkg.price <= filters.priceRange[1];

      return matchesSearch && matchesDuration && matchesPrice;
    })
    .sort((left, right) => {
      if (filters.sort === "price-desc") {
        return right.price - left.price;
      }

      return left.price - right.price;
    });
}
