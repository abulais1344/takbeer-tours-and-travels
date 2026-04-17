"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PackageCard } from "@/components/PackageCard";
import type { UmrahPackage } from "@/lib/package-types";
import Link from "next/link";

interface PackagePreviewProps {
  packages: UmrahPackage[];
}

export function PackagePreview({ packages }: PackagePreviewProps) {
  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Umrah Packages
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose from our carefully curated packages designed for different budgets and preferences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {packages.slice(0, 3).map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <PackageCard pkg={pkg} />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/packages">
              View All Packages
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}