"use client";

import { motion } from "framer-motion";
import { Shield, Plane, Hotel, Headphones } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Visa Assistance",
    description: "Complete visa processing and documentation support"
  },
  {
    icon: Plane,
    title: "Affordable Packages",
    description: "Competitive pricing with all-inclusive Umrah packages"
  },
  {
    icon: Hotel,
    title: "Comfortable Accommodation",
    description: "Premium hotels near Haram in Makkah and Madinah"
  },
  {
    icon: Headphones,
    title: "24x7 Support",
    description: "Round-the-clock assistance throughout your journey"
  }
];

export function FeaturesSection() {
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
            Why Choose Al Rashdan Tours?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We provide comprehensive Umrah services with a focus on comfort, safety, and spiritual fulfillment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full mb-4">
                <feature.icon className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}