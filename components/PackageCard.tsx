"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import type { UmrahPackage } from "@/lib/package-types";

interface PackageCardProps {
  pkg: UmrahPackage;
  ctaLabel?: string;
  inclusionsToShow?: number;
}

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function PackageCard({
  pkg,
  ctaLabel = "View Details",
  inclusionsToShow = 3,
}: PackageCardProps) {
  const [tierIdx, setTierIdx] = useState(0);
  const activeTier = pkg.tiers?.[tierIdx] ?? { name: "Deluxe", priceExtra: 0, hotelMakkah: pkg.hotelMakkah, hotelMadinah: pkg.hotelMadinah };
  const activePrice = pkg.price + activeTier.priceExtra;
  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#0F6D5B]/12 bg-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,109,91,0.12)] dark:border-[#C8A951]/16 dark:bg-[#0f211d] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
      <CardHeader className="border-b border-[#0F6D5B]/10 bg-white pb-5 dark:border-[#C8A951]/14 dark:bg-[#0f211d]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-[#C8A951]/40 bg-[#fff8e7] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7a26] shadow-sm dark:border-[#C8A951]/35 dark:bg-[#C8A951]/10 dark:text-[#e6cf91]">
              {pkg.duration}
            </p>
            <CardTitle className="text-2xl leading-tight text-[#18342d] dark:text-[#fff8eb]">
              {pkg.title}
            </CardTitle>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6d7c76] dark:text-[#b5c0bb]">
              Per person
            </p>
            <p className="mt-1 text-3xl font-bold text-[#0F6D5B] dark:text-[#f0d58a]">
              {currencyFormatter.format(activePrice)}
            </p>
            {pkg.tiers?.length > 1 && (
              <div className="mt-2 flex gap-1 justify-end">
                {pkg.tiers.map((tier, i) => (
                  <button
                    key={tier.name}
                    onClick={() => setTierIdx(i)}
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                      tierIdx === i
                        ? "bg-[#0F6D5B] text-white shadow-sm"
                        : "border border-[#0F6D5B]/30 text-[#0F6D5B] hover:bg-[#0F6D5B]/8 dark:border-[#C8A951]/35 dark:text-[#e6cf91] dark:hover:bg-[#C8A951]/10"
                    }`}
                  >
                    {tier.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-6 pt-6">
        <div className="grid gap-4 rounded-2xl border border-[#0F6D5B]/10 bg-[#f9f6ef] p-5 dark:border-[#C8A951]/12 dark:bg-[#132924]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7b877f] dark:text-[#b7c1bc]">
              Makkah Hotel
            </p>
            <p className="mt-2 text-sm leading-6 text-[#325148] dark:text-[#e0e7e3]">{activeTier.hotelMakkah}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7b877f] dark:text-[#b7c1bc]">
              Madinah Hotel
            </p>
            <p className="mt-2 text-sm leading-6 text-[#325148] dark:text-[#e0e7e3]">{activeTier.hotelMadinah}</p>
          </div>
        </div>
        <div className="flex-1">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7b877f] dark:text-[#b7c1bc]">
            Package Inclusions
          </p>
          <ul className="space-y-3 text-sm text-[#325148] dark:text-[#e0e7e3]">
            {pkg.inclusions.slice(0, inclusionsToShow).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-[#C8A951] shadow-[0_0_0_4px_rgba(200,169,81,0.12)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter className="grid gap-3 pt-0 sm:grid-cols-2">
        <Button asChild className="w-full">
          <Link href={`/packages/${pkg.id}`}>{ctaLabel}</Link>
        </Button>
        <WhatsAppLink
          trackingLocation={`package-card:${pkg.id}`}
          variant="outline"
          className="w-full"
          aria-label={`Inquire about ${pkg.title} on WhatsApp`}
        >
          Ask on WhatsApp
        </WhatsAppLink>
      </CardFooter>
    </Card>
  );
}
