"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#061310]">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 10, ease: "easeInOut" }}
        >
          <Image
            src="/hero-kaaba-night-photo-2.jpg"
            alt="Kaaba view at night for Umrah travel hero background"
            fill
            priority
            className="object-cover object-center md:hidden"
            sizes="100vw"
          />
          <Image
            src="/hero-kaaba-night-photo-1.jpg"
            alt="Kaaba at night with pilgrims for Umrah travel hero background"
            fill
            priority
            className="hidden object-cover object-center md:block"
            sizes="100vw"
          />
        </motion.div>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.85),rgba(0,0,0,0.60),rgba(0,0,0,0.30))]" />
      <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle_at_center,_#C8A951_1px,_transparent_1px)] [background-size:30px_30px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A951]/60 to-transparent" />
      <div className="absolute left-1/2 top-16 h-60 w-60 -translate-x-1/2 rounded-full bg-[#C8A951]/18 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-64 w-full bg-linear-to-t from-[#061310] to-transparent" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center lg:mx-0 lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C8A951]/35 bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#f1dca2] shadow-lg shadow-black/20 backdrop-blur-sm">
            Premium Umrah Experiences
          </div>
          <h1 className="max-w-5xl text-5xl font-black leading-[0.96] text-white md:text-7xl lg:text-[5.6rem]">
            Your Trusted Partner for{" "}
            <span className="bg-[linear-gradient(90deg,#C8A951_0%,#F9E7A1_50%,#C8A951_100%)] bg-clip-text text-transparent">
              Umrah Journey
            </span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85 md:text-xl lg:text-[1.35rem]">
            Experience spiritual fulfillment with our premium Umrah packages.
            Visa assistance, comfortable accommodation, and guided tours included.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:justify-start">
            <Button asChild size="lg" className="min-w-56 px-8 py-4 text-lg bg-[linear-gradient(135deg,#0F6D5B,#128C7E)] shadow-[0_8px_25px_rgba(15,109,91,0.40)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_12px_32px_rgba(15,109,91,0.55)]">
              <Link href="/packages">
                View Packages <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <WhatsAppLink
              trackingLocation="hero-section"
              size="lg"
              variant="outline"
              className="min-w-56 px-8 py-4 text-lg border-[#C8A951] bg-transparent text-[#C8A951] shadow-[0_0_20px_rgba(200,169,81,0.18)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#C8A951]/12 hover:shadow-[0_0_20px_rgba(200,169,81,0.50)] hover:text-[#F9E7A1]"
            >
              WhatsApp Us
            </WhatsAppLink>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.4, ease: "easeOut" }}
            className="mt-8 grid gap-6 sm:grid-cols-3"
          >
            {[
              "500+ Pilgrims",
              "10+ Years Experience",
              "Saudi Approved",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/[0.15] bg-black/40 px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#f7e3a7] shadow-[0_4px_24px_rgba(0,0,0,0.50)] backdrop-blur-[12px] transition-all duration-300 hover:border-[#C8A951]/40 hover:bg-black/50"
              >
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
    <div className="h-20 bg-gradient-to-b from-transparent to-[#F8F6F2]" />
    </>
  );
}