import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-[#C8A951]/15 bg-[#0b201b] text-white">
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C8A951]">Al Rashdan</p>
            <h3 className="mb-4 text-2xl font-bold text-[#f7edd0]">Tours & Travels</h3>
            <p className="max-w-xs text-sm leading-7 text-[#d4dfdb]">
              Your trusted partner for Umrah journeys. Experience spiritual fulfillment with our premium packages.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#C8A951]">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-[#d4dfdb] transition-colors hover:text-[#f7edd0]">Home</Link></li>
              <li><Link href="/packages" className="text-sm text-[#d4dfdb] transition-colors hover:text-[#f7edd0]">Packages</Link></li>
              <li><Link href="/about" className="text-sm text-[#d4dfdb] transition-colors hover:text-[#f7edd0]">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-[#d4dfdb] transition-colors hover:text-[#f7edd0]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#C8A951]">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C8A951]" />
                <span className="text-sm text-[#d4dfdb]">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#C8A951]" />
                <span className="text-sm text-[#d4dfdb]">info@alrashdantours.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#C8A951]" />
                <span className="text-sm text-[#d4dfdb]">Plot No. 12, Shivaji Nagar, Nanded, Maharashtra 431601</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#C8A951]">Follow Us</h4>
            <div className="flex flex-wrap gap-4">
                <a href="#" className="text-sm text-[#d4dfdb] transition-colors hover:text-[#f7edd0]">
                  Facebook
                </a>
                <a href="#" className="text-sm text-[#d4dfdb] transition-colors hover:text-[#f7edd0]">
                  Twitter
                </a>
                <a href="#" className="text-sm text-[#d4dfdb] transition-colors hover:text-[#f7edd0]">
                  Instagram
                </a>
            </div>
          </div>
        </div>

        <div className="gold-divider mt-10" />
        <div className="pt-8 text-center">
          <p className="text-sm text-[#b3c1bc]">
            © 2024 Al Rashdan Tours & Travels. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}