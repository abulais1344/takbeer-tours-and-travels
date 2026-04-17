import { PackagesCatalog } from "@/components/packages/PackagesCatalog";
import { packages } from "@/data/packages";

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-[#f8f6f2] py-12 dark:bg-[#081a17]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 rounded-[2rem] border border-emerald-100/80 bg-white/90 px-6 py-10 shadow-sm shadow-emerald-950/5 dark:border-emerald-900/60 dark:bg-gray-950/80 md:px-10 md:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-300">
            Al Rashdan Tours & Travels
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 dark:text-white md:text-5xl">
            Umrah Packages
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
            Explore transparent package options with flexible filtering by budget, duration, and package type. The experience is optimized for quick comparison today and structured for API-backed inventory later.
          </p>
        </div>
        <PackagesCatalog packages={packages} />
      </div>
    </div>
  );
}