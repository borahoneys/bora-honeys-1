"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, } from "lucide-react";
import { setConsent } from "@/lib/analytics";

const PinterestIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="relative overflow-hidden w-full bg-background text-foreground">
      {/* Top gold glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="grain" />

      {/* Main grid */}
      <div className="relative z-10 px-8 md:px-16 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Find Us column */}
          <div>
            <h4 className="text-primary text-xs uppercase tracking-[0.25em] mb-6">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm font-light text-white/80 leading-relaxed">
                  Second Floor, Ramnath House, 4, Sri Aurobindo Marg, Qila Rai Pithora, New Delhi, Delhi 110030
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <div className="flex flex-col gap-1">

                  <a href="tel:+919138881112" className="text-sm font-light text-white/80 hover:text-primary transition-colors duration-300">
                    +91 9138881112
                  </a>
                  <a href="tel:+919138881113" className="text-sm font-light text-white/80 hover:text-primary transition-colors duration-300">
                    +91 9138881113
                  </a>
                  <a href="tel:+919138881114" className="text-sm font-light text-white/80 hover:text-primary transition-colors duration-300">
                    +91 9138881114
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:info@borahoneys.in" className="text-sm font-light text-white/80 hover:text-primary transition-colors duration-300">
                    info@borahoneys.in
                  </a>
                  <a href="mailto:honeynanda@borahoneys.in" className="text-sm font-light text-white/80 hover:text-primary transition-colors duration-300">
                    honeynanda@borahoneys.in
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Follow column */}
          <div>
            <h4 className="text-primary text-xs uppercase tracking-[0.25em] mb-6">Follow</h4>
            <ul className="space-y-4">
              {[
                { label: "Instagram", href: "#", icon: <InstagramIcon /> },
                { label: "Facebook", href: "#", icon: <FacebookIcon /> },
                { label: "Pinterest", href: "#", icon: <PinterestIcon /> },
              ].map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="flex items-center gap-3 text-sm font-light text-white/80 hover:text-primary transition-colors duration-300 uppercase tracking-wider"
                  >
                    <span className="text-primary shrink-0">{icon}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop column: links every page to the main categories */}
          <div>
            <h4 className="text-primary text-xs uppercase tracking-[0.25em] mb-6">Shop</h4>
            <ul className="space-y-3">
              {[
                { label: "Bridal Lehengas in Delhi", href: "/bridal-lehengas-delhi" },
                { label: "Flared Lehengas", href: "/categories/flared-lehngas-sets" },
                { label: "Mermaid Lehengas", href: "/categories/mermaid-lehngas-sets" },
                { label: "Fish Cut Lehengas", href: "/categories/fish-cut-lehngas-sets" },
                { label: "Straight Cut Lehengas", href: "/categories/straight-cut-lehngas-sets" },
                { label: "Gowns", href: "/categories/gowns" },
                { label: "Co-ord Sets", href: "/categories/co-ords-set" },
                { label: "Timeless Classics", href: "/timeless-classics" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-sm font-light text-white/80 hover:text-primary transition-colors duration-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <h4 className="text-primary text-xs uppercase tracking-[0.25em] mb-6">Legal</h4>
            <ul className="space-y-3">
              {[
                { label: "Terms & Conditions", href: "/terms-and-conditions" },
                { label: "Privacy & Cookies", href: "/privacy-policy" },
                { label: "Payments Shipping and Refunds", href: "/payments-shipping-refunds" },
                { label: "Legal and Dispute Resolution", href: "/legal-dispute-resolution" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm font-light text-white/80 hover:text-primary transition-all duration-300"
                  >
                    <span aria-hidden className="inline-block h-px w-3 bg-primary/50 group-hover:bg-primary transition-colors duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setConsent(null)}
                  className="group inline-flex items-center gap-2 text-sm font-light text-white/80 hover:text-primary transition-all duration-300"
                >
                  <span aria-hidden className="inline-block h-px w-3 bg-primary/50 group-hover:bg-primary transition-colors duration-300" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">Cookie Settings</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/40 pt-6 flex flex-col items-center gap-2">
          <p className="text-xs font-light text-white/80/70 tracking-widest uppercase">
            © {new Date().getFullYear()} · All Rights Reserved
          </p>
          <p className="text-xs font-light text-white/60 tracking-widest uppercase">
            Website built by{' '}
            <a
              href="https://thebrandberry.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white transition-colors"
            >
              The Brand Berry
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
