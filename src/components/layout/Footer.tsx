import { Phone, Mail, MapPin } from "lucide-react";
import { Social } from "@/components/sections/Social.tsx";
import LOGO_ from "@assets/logo.svg";

export default function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground py-16 relative overflow-hidden">
            <div className="absolute top-20 right-0 w-full bottom-0 h-full bg-white/5 skew-y-5 transform origin-top-right" />
            <div className="absolute -bottom-5 left-0 w-full h-30 bg-secondary skew-y-5 transform origin-bottom-left" />

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <img src={LOGO_} alt="Pneuma Financial" className="h-20 w-50 text-white"  />
                            {/*<span className="font-serif text-xl font-bold">Pneuma Financial</span>*/}
                        </div>
                        <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
                            Providing trusted tax preparation and comprehensive insurance solutions for families and businesses since 2005.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif font-bold text-lg mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-primary-foreground/80">
                            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-serif font-bold text-lg mb-4">Services</h4>
                        <ul className="space-y-2 text-sm text-primary-foreground/80">
                            <li>Personal Tax Prep</li>
                            <li>Business Consulting</li>
                            <li>Life Insurance</li>
                            <li>Auto & Home Insurance</li>
                            <li>Audit Support</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif font-bold text-lg mb-4">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-primary-foreground/80">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 shrink-0" />
                                <span>123 Financial District Blvd,<br />Suite 400<br />New York, NY 10005</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 shrink-0" />
                                <span>+1(305)-336-4390</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 shrink-0" />
                                <span>contact@pneuma.pneumafinancial.com</span>
                            </li>
                        </ul>

                        <Social />
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-primary-foreground/60">
                    <p>&copy; {new Date().getFullYear()} Pneuma Financial & Insurance Services. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
