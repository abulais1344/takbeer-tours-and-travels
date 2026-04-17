"use client";

import { Filter, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { PACKAGE_DURATION_OPTIONS } from "@/lib/package-filters";
import type {
  PackageDurationFilter,
  PackageSortOption,
} from "@/lib/package-types";

interface PackagesFiltersPanelProps {
  className?: string;
  duration: PackageDurationFilter;
  maxPrice: number;
  minPrice: number;
  priceRange: [number, number];
  resultCount: number;
  search: string;
  sort: PackageSortOption;
  totalCount: number;
  onDurationChange: (value: PackageDurationFilter) => void;
  onPriceRangeChange: (value: [number, number]) => void;
  onReset: () => void;
  onSearchChange: (value: string) => void;
  onSortChange: (value: PackageSortOption) => void;
}

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function PackagesFiltersPanel({
  className,
  duration,
  maxPrice,
  minPrice,
  priceRange,
  resultCount,
  search,
  sort,
  totalCount,
  onDurationChange,
  onPriceRangeChange,
  onReset,
  onSearchChange,
  onSortChange,
}: PackagesFiltersPanelProps) {
  return (
    <Card className={cn("border-emerald-100/80 bg-white/95 shadow-lg shadow-emerald-950/5 dark:border-emerald-900/60 dark:bg-gray-950/90", className)}>
      <CardHeader className="border-b border-emerald-100/70 pb-5 dark:border-emerald-900/60">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              <Filter className="h-3.5 w-3.5" />
              Smart Filters
            </p>
            <CardTitle className="text-xl text-gray-950 dark:text-white">Find the right Umrah package</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onReset} className="text-gray-600 hover:text-emerald-700 dark:text-gray-300 dark:hover:text-emerald-300">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Showing {resultCount} of {totalCount} packages
        </p>
      </CardHeader>
      <CardContent className="space-y-7 pt-6">
        <div className="space-y-2.5">
          <label className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Search by package name
          </label>
          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search economy, deluxe, premium..."
            className="border-emerald-100 focus-visible:border-emerald-500 dark:border-emerald-900/60"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <label className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Price range
            </label>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
              {currencyFormatter.format(priceRange[0])} - {currencyFormatter.format(priceRange[1])}
            </span>
          </div>
          <Slider
            min={minPrice}
            max={maxPrice}
            step={100}
            value={priceRange}
            onValueChange={(value) => onPriceRangeChange([value[0], value[1]])}
            className="py-2"
          />
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{currencyFormatter.format(minPrice)}</span>
            <span>{currencyFormatter.format(maxPrice)}</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <label className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Duration
          </label>
          <Select value={duration} onValueChange={(value) => onDurationChange(value as PackageDurationFilter)}>
            <SelectTrigger className="w-full border-emerald-100 dark:border-emerald-900/60">
              <SelectValue placeholder="Select duration" />
            </SelectTrigger>
            <SelectContent>
              {PACKAGE_DURATION_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2.5">
          <label className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Sort by price
          </label>
          <Select value={sort} onValueChange={(value) => onSortChange(value as PackageSortOption)}>
            <SelectTrigger className="w-full border-emerald-100 dark:border-emerald-900/60">
              <SelectValue placeholder="Sort packages" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-asc">Low to high</SelectItem>
              <SelectItem value="price-desc">High to low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
