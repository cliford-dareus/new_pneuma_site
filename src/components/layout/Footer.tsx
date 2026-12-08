import { Link } from "@tanstack/react-router";
import { Social } from "@/components/sections/Social.tsx";

export default function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
                {/* Brand Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
                    <div>
                        <Link to="/" className="font-serif text-3xl font-bold tracking-tight text-white">
                            Pneuma &amp; DoctorTax
                        </Link>
                        <p className="text-primary-foreground/70 text-sm mt-2">
                            Tax preparation, insurance, and advisory with clarity.
                        </p>
                    </div>
                    <p className="text-primary-foreground/70 text-sm max-w-xs leading-relaxed">
                        A family-owned financial partner serving individuals and growing businesses since 2005.
                    </p>
                </div>

                {/* Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 py-12">
                    <div>
                        <h4 className="text-xs font-semibold tracking-wider uppercase text-primary-foreground/50 mb-4">
                            Explore
                        </h4>
                        <ul className="space-y-2.5 text-sm text-primary-foreground/80">
                            <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-secondary transition-colors">Our firm</Link></li>
                            <li><a href="/#contact" className="hover:text-secondary transition-colors">Contact</a></li>
                            <li><a href="/#approach" className="hover:text-secondary transition-colors">Our approach</a></li>
                            <li><Link to="/career" className="hover:text-secondary transition-colors">Careers &amp; Tax School</Link></li>
                            <li><a href="/#faq" className="hover:text-secondary transition-colors">FAQ</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-semibold tracking-wider uppercase text-primary-foreground/50 mb-4">
                            Services
                        </h4>
                        <ul className="space-y-2.5 text-sm text-primary-foreground/80">
                            <li>
                                <Link to="/services/$serviceId" params={{ serviceId: "tax-preparation" }} className="hover:text-secondary transition-colors">
                                    Tax Preparation
                                </Link>
                            </li>
                            <li>
                                <Link to="/services/$serviceId" params={{ serviceId: "comprehensive-insurance" }} className="hover:text-secondary transition-colors">
                                    Comprehensive Insurance
                                </Link>
                            </li>
                            <li>
                                <Link to="/services/$serviceId" params={{ serviceId: "business-consulting" }} className="hover:text-secondary transition-colors">
                                    Business Consulting
                                </Link>
                            </li>
                            <li>
                                <Link to="/services/$serviceId" params={{ serviceId: "immigration" }} className="hover:text-secondary transition-colors">
                                    Immigration &amp; Translation
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-semibold tracking-wider uppercase text-primary-foreground/50 mb-4">
                            Office
                        </h4>
                        <div className="space-y-2 text-sm text-primary-foreground/80 leading-relaxed">
                            <p>633 NE 167 St Suite 1011</p>
                            <p>North Miami Beach, FL 33162</p>
                            <p className="text-primary-foreground/60 pt-1">Mon–Fri: 9:00 AM – 6:00 PM</p>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xs font-semibold tracking-wider uppercase text-primary-foreground/50 mb-4">
                            Let&apos;s Talk
                        </h4>
                        <ul className="space-y-2 text-sm text-primary-foreground/80">
                            <li className="font-medium text-white">contact@pneumafinancial.com</li>
                            <li className="tabular-nums">(305) 555-0123</li>
                            <li className="tabular-nums text-primary-foreground/70">+1 (305) 336-4390</li>
                        </ul>
                        <Social />
                    </div>
                </div>

                {/* Bottom Legal */}
                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
                    <p>&copy; {new Date().getFullYear()} Pneuma &amp; DoctorTax Financial Services. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="/privacy.html" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="/terms.html" className="hover:text-white transition-colors">Terms of Use</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
