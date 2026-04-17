export interface PackageTier {
  name: string;
  priceExtra: number;
  hotelMakkah: string;
  hotelMadinah: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  sightseeing: string[];
  meal: string;
  hotel: string;
}

export interface UmrahPackage {
  id: string;
  title: string;
  price: number;
  duration: string;
  location: string;
  highlights: string[];
  hotelMakkah: string;
  hotelMadinah: string;
  tiers: PackageTier[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
}

export type PackageDurationFilter = "all" | "7" | "10" | "15";

export type PackageSortOption = "price-asc" | "price-desc";

export interface PackageFiltersState {
  search: string;
  duration: PackageDurationFilter;
  sort: PackageSortOption;
  priceRange: [number, number];
}
