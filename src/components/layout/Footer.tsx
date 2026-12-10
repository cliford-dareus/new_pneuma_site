import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-[#021624] text-white">
            {/* Ambient Brand Glow + Halftone Matrix Texture */}
            <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 overflow-hidden"
            >
                <div className="absolute -bottom-32 -right-12 w-[560px] h-[280px] rounded-full bg-accent/35 blur-3xl" />
                <div className="absolute -bottom-24 right-20 w-[360px] h-[180px] rounded-full bg-secondary/25 blur-3xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/45 via-transparent to-transparent" />
                <svg className="absolute inset-0 w-full h-full opacity-55">
                    <defs>
                        <pattern
                            id="pneumaHalftone"
                            width="5"
                            height="5"
                            patternUnits="userSpaceOnUse"
                        >
                            <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#pneumaHalftone)" />
                </svg>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
                {/* Main Split Zone */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Brand Lockup */}
                    <div className="lg:col-span-5">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-4 group"
                        >
                            <svg
                                viewBox="0 0 48 48"
                                fill="none"
                                aria-hidden="true"
                                className="w-11 h-11 shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
                            >
                                <path
                                    d="M24 4C12.954 4 4 12.954 4 24c0 1.38.14 2.728.406 4.03H16.5c4.694 0 8.5-3.806 8.5-8.5V4.03A20.17 20.17 0 0 0 24 4Z"
                                    fill="#ffffff"
                                />
                                <circle cx="14.5" cy="14.5" r="5" fill="#8ff6ae" />
                                <path
                                    d="M29 8.67V24c0 6.627-5.373 12-12 12H7.67C11.174 40.822 17.203 44 24 44c11.046 0 20-8.954 20-20 0-8.397-5.174-15.585-12.5-18.55A19.91 19.91 0 0 0 29 8.67Z"
                                    fill="#ffffff"
                                    fillOpacity="0.92"
                                />
                            </svg>
                            <span className="font-sans font-bold uppercase tracking-tight leading-[0.98] text-xl sm:text-2xl text-white">
                                Pneuma &amp;
                                <br />
                                DoctorTax
                                <br />
                                Financials
                            </span>
                        </Link>
                    </div>

                    {/* Right 3-Column Navigation & Info */}
                    <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
                        <div>
                            <h4 className="text-[11px] font-medium tracking-[0.12em] uppercase text-white/55 mb-4">
                                Navigation
                            </h4>
                            <ul className="space-y-2.5 text-sm text-white/90">
                                <li>
                                    <Link to="/" className="hover:text-secondary transition-colors">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <a href="/#services" className="hover:text-secondary transition-colors">
                                        Services
                                    </a>
                                </li>
                                <li>
                                    <Link to="/about" className="hover:text-secondary transition-colors">
                                        Our firm
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/career" className="hover:text-secondary transition-colors">
                                        Careers
                                    </Link>
                                </li>
                                <li>
                                    <a href="/#faq" className="hover:text-secondary transition-colors">
                                        FAQ
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-[11px] font-medium tracking-[0.12em] uppercase text-white/55 mb-4">
                                Who We Are
                            </h4>
                            <p className="text-sm text-white/90 leading-snug max-w-[190px]">
                                A family-owned financial partner since 2005.
                            </p>
                            <p className="mt-3 text-xs text-white/55 leading-relaxed">
                                633 NE 167 St Suite 1011
                                <br />
                                North Miami Beach, FL 33162
                            </p>
                        </div>

                        <div>
                            <h4 className="text-[11px] font-medium tracking-[0.12em] uppercase text-white/55 mb-4">
                                Socials
                            </h4>
                            <div className="flex items-center gap-4 text-white/90">
                                <a
                                    href="/#contact"
                                    aria-label="Facebook"
                                    className="hover:text-secondary transition-colors"
                                >
                                    <Facebook className="w-4 h-4" />
                                </a>
                                <a
                                    href="/#contact"
                                    aria-label="Instagram"
                                    className="hover:text-secondary transition-colors"
                                >
                                    <Instagram className="w-4 h-4" />
                                </a>
                                <a
                                    href="/#contact"
                                    aria-label="LinkedIn"
                                    className="hover:text-secondary transition-colors"
                                >
                                    <Linkedin className="w-4 h-4" />
                                </a>
                            </div>
                            <div className="mt-4 space-y-1 text-xs text-white/60">
                                <p>contact@pneumafinancial.com</p>
                                <p className="tabular-nums">(305) 336-4390</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Legal Row */}
                <div className="mt-16 md:mt-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[11px] text-white/55">
                    <div>
                        <p>
                            &copy; {new Date().getFullYear()} &bull; Pneuma &amp; DoctorTax Financials &bull; Serving households &amp; businesses since 2005
                        </p>
                        <div className="mt-1.5 flex items-center gap-2.5">
                            <a href="/privacy.html" className="hover:text-white transition-colors">
                                Privacy Policy
                            </a>
                            <span>&bull;</span>
                            <a href="/terms.html" className="hover:text-white transition-colors">
                                Terms of Service
                            </a>
                        </div>
                    </div>

                    <p className="text-white/45 tabular-nums">
                        Mon&ndash;Fri &bull; 9:00 AM &ndash; 6:00 PM
                    </p>
                </div>
            </div>
        </footer>
    );
}

