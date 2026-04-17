import rawPackages from "@/data/packages.json";
import type { UmrahPackage } from "@/lib/package-types";

export const packages = rawPackages as UmrahPackage[];
