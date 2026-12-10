import { createFileRoute } from '@tanstack/react-router'
import CareerTop from "@/components/sections/Career.tsx";
import Navbar from "@/components/layout/Navbar.tsx";
import Footer from "@/components/layout/Footer.tsx";
import { useEffect, useState } from "react";
import { Modal } from "@/components/layout/Modal.tsx";
import officeMeetingPhoto from "@assets/images/img_2.png";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute('/career')({
    component: CareerPage,
})

export default function CareerPage() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const benefits = [
        {
            num: "01",
            title: "Flexible Work Culture",
            desc: "Whether working in-office with clients or remotely, we provide the software and guidance to do your best work.",
        },
        {
            num: "02",
            title: "Health & Stability",
            desc: "Comprehensive health options and year-round client demand beyond the spring filing rush.",
        },
        {
            num: "03",
            title: "Growth & Partnership",
            desc: "Clear paths to grow your client book, advance certifications, and mentor upcoming preparers.",
        },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <Navbar isConsultNowClick={setIsBookingOpen} isScrolled={isScrolled} />
            <main>
                <CareerTop onInquireClick={setIsBookingOpen} />

                {/* Professional Development Section */}
                <section id="career-development" className="py-14 md:py-24 border-t border-border/70">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                        {/* Left Photo with Midnight-Navy + Halftone Vignette */}
                        <div className="lg:col-span-6">
                            <div className="relative h-full min-h-[340px] rounded-2xl overflow-hidden bg-[#021624] border border-border/70">
                                <img
                                    src={officeMeetingPhoto}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                    alt="Professional development at Pneuma & DoctorTax"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#021624]/95 via-[#021624]/45 to-transparent"
                                />
                                <svg
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-28 opacity-45"
                                >
                                    <defs>
                                        <pattern
                                            id="careerPhotoHalftone"
                                            width="5"
                                            height="5"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <circle cx="1.5" cy="1.5" r="0.9" fill="#021624" />
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#careerPhotoHalftone)" />
                                </svg>
                                <div className="absolute inset-x-0 bottom-0 p-6">
                                    <p className="text-xs font-medium text-secondary mb-1">
                                        Continuing Education
                                    </p>
                                    <p className="text-sm text-white/90 max-w-md">
                                        Support for Enrolled Agent renewals, tax law updates, and licensing workshops.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Hairline-Divided Benefits */}
                        <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
                            <div>
                                <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
                                    02 · Investing in our people
                                </p>
                                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                                    We invest in the professionals who guide our clients.
                                </h2>
                            </div>

                            <div className="divide-y divide-border/80 border-t border-b border-border/80">
                                {benefits.map((b) => (
                                    <div key={b.num} className="py-5 flex gap-4 items-start">
                                        <span className="w-8 h-8 bg-surface border border-border/70 rounded-lg flex items-center justify-center shrink-0 text-primary font-sans font-bold text-xs tabular-nums">
                                            {b.num}
                                        </span>
                                        <div>
                                            <h3 className="font-sans text-base font-bold text-primary mb-1">
                                                {b.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {b.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bottom CTA flowing seamlessly into Footer */}
                <section className="pt-4 bg-background">
                    <div className="relative overflow-hidden bg-[#021624] text-white rounded-t-3xl pt-16 md:pt-20">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                        >
                            <div className="absolute -top-28 -left-24 w-[480px] h-[300px] rounded-full bg-accent/30 blur-3xl" />
                            <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/15 to-transparent" />
                            <svg className="absolute inset-0 w-full h-full opacity-55">
                                <defs>
                                    <pattern
                                        id="careerCtaHalftone"
                                        width="5"
                                        height="5"
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#careerCtaHalftone)" />
                            </svg>
                        </div>

                        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="pb-16 md:pb-20 border-b border-white/10 grid md:grid-cols-12 gap-8 items-end">
                                <div className="md:col-span-7 space-y-4">
                                    <p className="text-xs font-medium tracking-wide text-secondary">
                                        Join the team
                                    </p>
                                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-[1.1] tracking-tight text-balance">
                                        Interested in joining Pneuma &amp; DoctorTax?
                                    </h2>
                                    <p className="text-base text-white/75 max-w-xl leading-relaxed">
                                        Reach out to tell us about your tax preparation, licensing, or advisory background and explore open opportunities.
                                    </p>
                                </div>
                                <div className="md:col-span-5 md:flex md:justify-end">
                                    <button
                                        type="button"
                                        onClick={() => setIsBookingOpen(true)}
                                        className="w-fit px-6 py-3 bg-white text-primary text-sm font-semibold rounded-lg hover:bg-secondary transition-colors inline-flex items-center gap-2 cursor-pointer"
                                    >
                                        Send a general inquiry
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
        </div>
    );
}

