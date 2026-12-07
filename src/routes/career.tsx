import { createFileRoute } from '@tanstack/react-router'
import CareerTop from "@/components/sections/Career.tsx";
import Navbar from "@/components/layout/Navbar.tsx";
import Footer from "@/components/layout/Footer.tsx";
import { useState } from "react";
import { Modal } from "@/components/layout/Modal.tsx";
import officeMeetingPhoto from "@assets/images/img_2.png";
import { GraduationCap } from "lucide-react";

export const Route = createFileRoute('/career')({
    component: CareerPage,
})

export default function CareerPage() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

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
            <Navbar isConsultNowClick={setIsBookingOpen} />
            <main>
                <CareerTop />

                {/* Professional Development Section */}
                <section className="py-12 md:py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-6 relative">
                            <img
                                src={officeMeetingPhoto}
                                referrerPolicy="no-referrer"
                                className="rounded-2xl border border-border/70 w-full aspect-[4/3] object-cover"
                                alt="Professional development at Pneuma & DoctorTax"
                            />
                            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-background p-6 rounded-2xl border border-border/80 shadow-lg max-w-xs">
                                <div className="w-9 h-9 rounded-lg bg-surface border border-border/60 flex items-center justify-center text-primary mb-3">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <h4 className="font-serif font-bold text-primary mb-1">Continuing Education</h4>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    Support for Enrolled Agent renewals, tax law updates, and licensing workshops.
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-6 space-y-8">
                            <div>
                                <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
                                    Investing in our people
                                </p>
                                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-tight text-balance">
                                    We invest in the professionals who guide our clients.
                                </h2>
                            </div>

                            <div className="space-y-6 divide-y divide-border/70">
                                {benefits.map((b) => (
                                    <div key={b.num} className="pt-6 first:pt-0 flex gap-4 items-start">
                                        <span className="w-9 h-9 bg-surface border border-border/70 rounded-lg flex items-center justify-center shrink-0 text-primary font-serif font-bold text-sm tabular-nums">
                                            {b.num}
                                        </span>
                                        <div>
                                            <h4 className="font-semibold text-primary mb-1">{b.title}</h4>
                                            <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-12 md:py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-primary text-primary-foreground rounded-3xl p-8 sm:p-12 lg:p-16 text-center">
                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
                                Interested in joining Pneuma &amp; DoctorTax?
                            </h2>
                            <p className="text-base text-primary-foreground/80 max-w-xl mx-auto mb-8 leading-relaxed">
                                Reach out to tell us about your tax preparation, licensing, or advisory background and explore open opportunities.
                            </p>
                            <button
                                type="button"
                                onClick={() => setIsBookingOpen(true)}
                                className="px-7 py-3.5 bg-white text-primary text-sm font-semibold rounded-full hover:bg-secondary hover:text-primary transition-colors cursor-pointer"
                            >
                                Send a general inquiry
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
        </div>
    );
}
