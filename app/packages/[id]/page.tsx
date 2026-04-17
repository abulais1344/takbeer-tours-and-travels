"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
	ArrowRight,
	Building2,
	CalendarDays,
	Car,
	CheckCircle2,
	ChevronDown,
	ChevronUp,
	Clock,
	Eye,
	FileCheck,
	MapPin,
	Phone,
	Star,
	UtensilsCrossed,
	XCircle,
} from "lucide-react";

import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { packages } from "@/data/packages";
import type { ItineraryDay } from "@/lib/package-types";

interface PackageDetailPageProps {
	params: Promise<{ id: string }>;
}

const packageIncludeItems = [
	{ label: "Hotels", Icon: Building2 },
	{ label: "Sightseeing", Icon: Eye },
	{ label: "Meals", Icon: UtensilsCrossed },
	{ label: "Itinerary", Icon: CalendarDays },
	{ label: "Visa", Icon: FileCheck },
	{ label: "Transfer", Icon: Car },
] as const;

function getHotelStars(hotelName: string) {
	if (/5\s*star/i.test(hotelName)) {
		return 5;
	}

	if (/3\s*star/i.test(hotelName)) {
		return 3;
	}

	return 4;
}

function ItineraryCard({ day }: { day: ItineraryDay }) {
	const [expanded, setExpanded] = useState(false);
	const shouldClamp = day.description.length > 190;

	return (
		<div className="relative flex gap-4 sm:gap-6">
			<div className="flex flex-col items-center">
				<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F6D5B] text-sm font-bold text-white shadow-[0_10px_24px_rgba(15,109,91,0.25)]">
					{String(day.day).padStart(2, "0")}
				</div>
				<div className="mt-2 w-px flex-1 bg-gradient-to-b from-[#0F6D5B]/30 to-transparent" />
			</div>

			<div className="mb-8 flex-1 overflow-hidden rounded-[24px] border border-[#0F6D5B]/12 bg-white shadow-[0_18px_60px_rgba(16,37,31,0.08)] dark:border-[#C8A951]/12 dark:bg-[#0d2420]">
				<div className="border-b border-[#0F6D5B]/10 bg-[linear-gradient(135deg,rgba(15,109,91,0.08),rgba(200,169,81,0.08))] px-5 py-4 dark:border-[#C8A951]/10">
					<p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F6D5B] dark:text-[#e6cf91]">
						Day {String(day.day).padStart(2, "0")}
					</p>
					<h3 className="mt-1 text-base font-bold uppercase tracking-[0.04em] text-[#18342d] dark:text-[#fff8eb] sm:text-lg">
						{day.title}
					</h3>
				</div>

				<div className="space-y-4 p-5">
					<div>
						<p
							className={[
								"text-sm leading-7 text-[#3d534d] dark:text-[#c8d8d3]",
								shouldClamp && !expanded ? "line-clamp-3" : "",
							].join(" ")}
						>
							{day.description}
						</p>

						{shouldClamp ? (
							<button
								type="button"
								onClick={() => setExpanded((value) => !value)}
								className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0F6D5B] transition-colors hover:text-[#0a4f42] dark:text-[#e6cf91]"
							>
								{expanded ? (
									<>
										<ChevronUp className="h-3.5 w-3.5" />
										Read less
									</>
								) : (
									<>
										<ChevronDown className="h-3.5 w-3.5" />
										Read more
									</>
								)}
							</button>
						) : null}
					</div>

					{day.sightseeing.length > 0 ? (
						<div>
							<p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6d7c76] dark:text-[#b7c1bc]">
								Sight Seeing Included
							</p>
							<div className="flex flex-wrap gap-2">
								{day.sightseeing.map((item) => (
									<span
										key={item}
										className="inline-flex items-center gap-1.5 rounded-full border border-[#0F6D5B]/20 bg-[#eef7f5] px-3 py-1.5 text-xs font-medium text-[#0F6D5B] dark:border-[#C8A951]/20 dark:bg-[#0F6D5B]/10 dark:text-[#e6cf91]"
									>
										<MapPin className="h-3 w-3" />
										{item}
									</span>
								))}
							</div>
						</div>
					) : null}

					<div className="grid gap-3 sm:grid-cols-[auto,1fr]">
						{day.meal ? (
							<div className="inline-flex items-center gap-2 rounded-2xl border border-[#C8A951]/30 bg-[#fffbee] px-3 py-2 dark:border-[#C8A951]/20 dark:bg-[#C8A951]/10">
								<UtensilsCrossed className="h-4 w-4 text-[#C8A951]" />
								<span className="text-xs font-semibold text-[#7a6020] dark:text-[#e6cf91]">
									{day.meal}
								</span>
							</div>
						) : null}

						{day.hotel ? (
							<div className="rounded-2xl border border-[#0F6D5B]/14 bg-[#f3f9f7] p-3 dark:border-[#0F6D5B]/24 dark:bg-[#0F6D5B]/10">
								<div className="flex items-start justify-between gap-3">
									<div>
										<p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F6D5B] dark:text-[#e6cf91]">
											Hotel Stay
										</p>
										<p className="mt-1 text-sm font-semibold text-[#18342d] dark:text-[#e0e7e3]">
											{day.hotel}
										</p>
										<p className="mt-1 text-xs text-[#6d7c76] dark:text-[#b7c1bc]">
											Room Included
										</p>
									</div>
									<div className="flex items-center gap-0.5">
										{Array.from({ length: getHotelStars(day.hotel) }).map((_, index) => (
											<Star
												key={index}
												className="h-3.5 w-3.5 fill-[#C8A951] text-[#C8A951]"
											/>
										))}
									</div>
								</div>
							</div>
						) : null}
					</div>
				</div>
			</div>
		</div>
	);
}

export default function PackageDetailPage({ params }: PackageDetailPageProps) {
	const { id } = use(params);
	const pkg = packages.find((item) => item.id === id);

	if (!pkg) {
		notFound();
	}

	const [tierIdx, setTierIdx] = useState(0);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		message: `Assalamu Alaikum, I am interested in the ${pkg.title}. Please share details.`,
	});

	const activeTier = pkg.tiers[tierIdx] ?? {
		name: "Deluxe",
		priceExtra: 0,
		hotelMakkah: pkg.hotelMakkah,
		hotelMadinah: pkg.hotelMadinah,
	};
	const activePrice = pkg.price + activeTier.priceExtra;
	const otherPackages = packages.filter((item) => item.id !== pkg.id).slice(0, 2);

	function handleChange(
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) {
		const { name, value } = event.target;
		setFormData((current) => ({ ...current, [name]: value }));
	}

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		window.alert("Thank you. We will contact you shortly.");
	}

	return (
		<div className="min-h-screen bg-[#fbf8f1] text-[#18342d] dark:bg-[#0b1a17] dark:text-[#f8f3e7]">
			<div className="sticky top-0 z-20 border-b border-[#0F6D5B]/12 bg-white/92 backdrop-blur-xl dark:border-[#C8A951]/12 dark:bg-[#0d201c]/92">
				<div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
					<div className="min-w-0 flex-1">
						<p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F6D5B] dark:text-[#e6cf91]">
							Umrah Package
						</p>
						<h1 className="truncate text-lg font-bold sm:text-xl">
							{pkg.title}
						</h1>
						<div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6d7c76] dark:text-[#b7c1bc]">
							<span className="inline-flex items-center gap-1.5">
								<Clock className="h-3.5 w-3.5" />
								{pkg.duration}
							</span>
							<span className="inline-flex items-center gap-1.5">
								<MapPin className="h-3.5 w-3.5" />
								{pkg.location}
							</span>
						</div>
					</div>

					<div className="flex flex-wrap gap-2">
						{pkg.tiers.map((tier, index) => (
							<button
								key={tier.name}
								type="button"
								onClick={() => setTierIdx(index)}
								className={[
									"rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200",
									tierIdx === index
										? "bg-[#0F6D5B] text-white shadow-[0_8px_20px_rgba(15,109,91,0.24)]"
										: "border border-[#0F6D5B]/30 text-[#0F6D5B] hover:bg-[#0F6D5B]/6 dark:border-[#C8A951]/30 dark:text-[#e6cf91]",
								].join(" ")}
							>
								{tier.name}
								{tier.priceExtra > 0 ? (
									<span className="ml-1 opacity-80">
										+₹{tier.priceExtra.toLocaleString("en-IN")}
									</span>
								) : null}
							</button>
						))}
					</div>

					<div className="text-right">
						<p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#6d7c76] dark:text-[#b7c1bc]">
							Starting From
						</p>
						<p className="text-2xl font-black text-[#0F6D5B] dark:text-[#f0d58a]">
							₹{activePrice.toLocaleString("en-IN")}
						</p>
						<p className="text-[10px] uppercase tracking-[0.18em] text-[#6d7c76] dark:text-[#b7c1bc]">
							Per Person
						</p>
					</div>

					<div className="flex flex-wrap gap-2">
						<WhatsAppLink
							trackingLocation={`pkg-detail-header:${pkg.id}`}
							size="sm"
							variant="outline"
							className="border-[#C8A951] text-[#7a6020] hover:bg-[#fff7df] dark:text-[#e6cf91]"
						>
							Send Enquiry
						</WhatsAppLink>
						<Button
							size="sm"
							onClick={() => {
								document
									.getElementById("inquiry-form")
									?.scrollIntoView({ behavior: "smooth", block: "start" });
							}}
						>
							Book Now
						</Button>
					</div>
				</div>
			</div>

			<div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,2fr)_360px] lg:px-8">
				<div className="space-y-8">
					<section className="rounded-[28px] border border-[#0F6D5B]/12 bg-white p-6 shadow-[0_20px_70px_rgba(16,37,31,0.08)] dark:border-[#C8A951]/12 dark:bg-[#0d2420]">
						<h2 className="text-lg font-bold text-[#18342d] dark:text-[#fff8eb]">
							Package Includes
						</h2>
						<div className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-6">
							{packageIncludeItems.map(({ label, Icon }) => (
								<div key={label} className="flex flex-col items-center gap-2 text-center">
									<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef7f5] text-[#0F6D5B] dark:bg-[#0F6D5B]/12 dark:text-[#a8d5cb]">
										<Icon className="h-5 w-5" />
									</div>
									<p className="text-[11px] font-semibold leading-tight text-[#3d534d] dark:text-[#c8d8d3]">
										{label}
									</p>
								</div>
							))}
						</div>
					</section>

					<section className="rounded-[24px] border border-[#C8A951]/28 bg-[#fffbee] px-5 py-4 dark:border-[#C8A951]/20 dark:bg-[#C8A951]/10">
						<p className="text-sm leading-7 text-[#7a6020] dark:text-[#e6cf91]">
							<span className="font-bold">Price Includes:</span> {pkg.highlights.join(", ")}
						</p>
					</section>

					<section>
						<div className="mb-5">
							<p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F6D5B] dark:text-[#e6cf91]">
								Journey Plan
							</p>
							<h2 className="mt-1 text-2xl font-bold text-[#18342d] dark:text-[#fff8eb] sm:text-3xl">
								Day by Day Itinerary
							</h2>
						</div>
						<div>
							{pkg.itinerary.map((day) => (
								<ItineraryCard key={day.day} day={day} />
							))}
						</div>
					</section>

					<section className="grid gap-6 md:grid-cols-2">
						<div className="rounded-[24px] border border-[#0F6D5B]/12 bg-white p-6 shadow-[0_18px_60px_rgba(16,37,31,0.08)] dark:border-[#C8A951]/12 dark:bg-[#0d2420]">
							<h3 className="text-lg font-bold text-[#18342d] dark:text-[#fff8eb]">
								What&apos;s Included
							</h3>
							<ul className="mt-4 space-y-3">
								{pkg.inclusions.map((item) => (
									<li key={item} className="flex items-start gap-2.5 text-sm text-[#3d534d] dark:text-[#c8d8d3]">
										<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6D5B]" />
										<span>{item}</span>
									</li>
								))}
							</ul>
						</div>

						<div className="rounded-[24px] border border-red-200/70 bg-white p-6 shadow-[0_18px_60px_rgba(16,37,31,0.08)] dark:border-red-900/25 dark:bg-[#0d2420]">
							<h3 className="text-lg font-bold text-[#18342d] dark:text-[#fff8eb]">
								What&apos;s Excluded
							</h3>
							<ul className="mt-4 space-y-3">
								{pkg.exclusions.map((item) => (
									<li key={item} className="flex items-start gap-2.5 text-sm text-[#3d534d] dark:text-[#c8d8d3]">
										<XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
										<span>{item}</span>
									</li>
								))}
							</ul>
						</div>
					</section>

					<section className="rounded-[24px] border border-[#0F6D5B]/12 bg-white p-6 shadow-[0_18px_60px_rgba(16,37,31,0.08)] dark:border-[#C8A951]/12 dark:bg-[#0d2420]">
						<h3 className="text-lg font-bold text-[#18342d] dark:text-[#fff8eb]">
							Hotel Accommodation
						</h3>
						<div className="mt-5 grid gap-4 md:grid-cols-2">
							{[
								{ city: "Makkah", hotel: activeTier.hotelMakkah },
								{ city: "Madinah", hotel: activeTier.hotelMadinah },
							].map(({ city, hotel }) => (
								<div
									key={city}
									className="rounded-2xl border border-[#0F6D5B]/12 bg-[#f3f9f7] p-4 dark:border-[#0F6D5B]/18 dark:bg-[#0F6D5B]/10"
								>
									<p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F6D5B] dark:text-[#e6cf91]">
										{city}
									</p>
									<div className="mt-2 flex items-center gap-0.5">
										{Array.from({ length: getHotelStars(hotel) }).map((_, index) => (
											<Star
												key={index}
												className="h-3.5 w-3.5 fill-[#C8A951] text-[#C8A951]"
											/>
										))}
									</div>
									<p className="mt-2 text-sm font-semibold text-[#18342d] dark:text-[#fff8eb]">
										{hotel}
									</p>
									<p className="mt-1 text-xs text-[#6d7c76] dark:text-[#b7c1bc]">
										Room Included · Meals as per package
									</p>
								</div>
							))}
						</div>
					</section>
				</div>

				<aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
					<section
						id="inquiry-form"
						className="rounded-[24px] border border-[#0F6D5B]/12 bg-white p-6 shadow-[0_20px_70px_rgba(16,37,31,0.08)] dark:border-[#C8A951]/12 dark:bg-[#0d2420]"
					>
						<p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0F6D5B] dark:text-[#e6cf91]">
							Quick Enquiry
						</p>
						<h3 className="mt-1 text-xl font-bold text-[#18342d] dark:text-[#fff8eb]">
							Plan Your Journey
						</h3>
						<p className="mt-2 text-sm leading-6 text-[#6d7c76] dark:text-[#b7c1bc]">
							Share your preferred dates and group size. We will send a personalised quote.
						</p>

						<div className="mt-5 rounded-2xl bg-[#eef7f5] px-4 py-3 dark:bg-[#0F6D5B]/12">
							<p className="text-xs text-[#6d7c76] dark:text-[#b7c1bc]">
								Selected Tier
							</p>
							<p className="mt-1 text-sm font-semibold text-[#0F6D5B] dark:text-[#e6cf91]">
								{activeTier.name}
							</p>
							<p className="mt-2 text-2xl font-black text-[#0F6D5B] dark:text-[#f0d58a]">
								₹{activePrice.toLocaleString("en-IN")}
								<span className="ml-1 text-xs font-normal text-[#6d7c76] dark:text-[#b7c1bc]">
									/person
								</span>
							</p>
						</div>

						<form onSubmit={handleSubmit} className="mt-5 space-y-3">
							<Input
								name="name"
								type="text"
								required
								value={formData.name}
								onChange={handleChange}
								placeholder="Full Name"
								className="h-11 rounded-xl"
							/>
							<Input
								name="email"
								type="email"
								required
								value={formData.email}
								onChange={handleChange}
								placeholder="Email Address"
								className="h-11 rounded-xl"
							/>
							<Input
								name="phone"
								type="tel"
								required
								value={formData.phone}
								onChange={handleChange}
								placeholder="Phone / WhatsApp"
								className="h-11 rounded-xl"
							/>
							<Textarea
								name="message"
								rows={4}
								value={formData.message}
								onChange={handleChange}
								placeholder="Tell us about your travel dates and requirements"
								className="rounded-xl"
							/>
							<Button type="submit" className="w-full">
								Send Inquiry
							</Button>
						</form>

						<div className="mt-4 space-y-2">
							<WhatsAppLink
								trackingLocation={`package-detail-sidebar:${pkg.id}`}
								variant="outline"
								className="w-full border-[#C8A951] text-[#7a6020] hover:bg-[#fff7df] dark:text-[#e6cf91]"
							>
								WhatsApp Us
							</WhatsAppLink>
							<Button variant="outline" className="w-full" asChild>
								<a href="tel:+911234567890">
									<Phone className="mr-2 h-4 w-4" />
									Call Now
								</a>
							</Button>
						</div>
					</section>

					<section className="rounded-[24px] border border-[#0F6D5B]/12 bg-white p-5 shadow-[0_20px_70px_rgba(16,37,31,0.08)] dark:border-[#C8A951]/12 dark:bg-[#0d2420]">
						<h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#0F6D5B] dark:text-[#e6cf91]">
							Other Packages
						</h3>
						<div className="mt-4 space-y-3">
							{otherPackages.map((item) => (
								<Link
									key={item.id}
									href={`/packages/${item.id}`}
									className="group flex items-center justify-between gap-3 rounded-2xl border border-[#0F6D5B]/10 bg-[#f3f9f7] p-4 transition-all hover:border-[#0F6D5B]/24 hover:bg-[#eef7f5] dark:border-[#C8A951]/10 dark:bg-[#0F6D5B]/8 dark:hover:bg-[#0F6D5B]/14"
								>
									<div>
										<p className="text-sm font-semibold text-[#18342d] dark:text-[#fff8eb]">
											{item.title}
										</p>
										<p className="mt-1 text-xs text-[#6d7c76] dark:text-[#b7c1bc]">
											{item.duration}
										</p>
										<p className="mt-2 text-sm font-bold text-[#0F6D5B] dark:text-[#f0d58a]">
											₹{item.price.toLocaleString("en-IN")}
										</p>
									</div>
									<ArrowRight className="h-4 w-4 shrink-0 text-[#0F6D5B] transition-transform group-hover:translate-x-0.5 dark:text-[#e6cf91]" />
								</Link>
							))}
						</div>
					</section>
				</aside>
			</div>
		</div>
	);
}
