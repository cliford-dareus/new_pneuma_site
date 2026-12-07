import { createFileRoute } from '@tanstack/react-router';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Modal } from "@/components/layout/Modal";
import teamImage from "@assets/images/img_1.png";
import { Shield, Target, Users, Award } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute('/about')({
    component: About,
});

export default function About() {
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

    const values = [
        { icon: Shield, title: "Integrity", desc: "Honesty in every interaction and transparency in every strategy." },
        { icon: Target, title: "Precision", desc: "Meticulous attention to detail in tax prep and policy selection." },
        { icon: Users, title: "Partnership", desc: "We grow when you grow. Your success is our primary metric." },
        { icon: Award, title: "Excellence", desc: "Setting a dependable standard for tax, insurance, and advisory care." }
    ];

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <Navbar isConsultNowClick={setIsBookingOpen} isScrolled={isScrolled} />
            <main>
                {/* Hero */}
                <section className="pt-6 pb-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-primary text-primary-foreground rounded-3xl p-8 sm:p-12 lg:p-16">
                            <p className="text-xs font-medium tracking-wide text-secondary mb-4">
                                Our firm · Since 2005
                            </p>
                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance max-w-3xl mb-6">
                                Our legacy of <span className="italic font-normal text-secondary">trust</span>.
                            </h1>
                            <p className="text-base sm:text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                                Founded on the principles of integrity and clarity, Pneuma &amp; DoctorTax has guided thousands of families and businesses through tax preparation, insurance protection, and long-term planning.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Story */}
                <section className="py-12 md:py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-6">
                                <img
                                    src={teamImage}
                                    alt="Pneuma & DoctorTax advisory team"
                                    referrerPolicy="no-referrer"
                                    className="rounded-2xl border border-border/70 w-full object-cover"
                                />
                            </div>
                            <div className="lg:col-span-6 space-y-6">
                                <p className="text-xs font-medium tracking-wide text-muted-foreground">
                                    Client-first philosophy
                                </p>
                                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary leading-tight text-balance">
                                    Financial planning built around people, not just paperwork.
                                </h2>
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    At Pneuma Financial, we started in 2005 with a straightforward mission: bring corporate-grade tax and insurance strategy to individuals, families, and small business owners.
                                </p>
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    Today, whether you work with DoctorTax for your returns or Pneuma Financial for your coverage, every client receives year-round, attentive guidance tailored to your goals.
                                </p>

                                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border/70">
                                    <div>
                                        <p className="text-3xl sm:text-4xl font-serif font-bold text-primary tabular-nums">
                                            {new Date().getFullYear() - 2005}+
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">Years experience</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl sm:text-4xl font-serif font-bold text-primary tabular-nums">
                                            10k+
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">Clients served</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="py-16 md:py-20 bg-surface border-t border-border/60">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl mb-12">
                            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
                                How we operate
                            </p>
                            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary">
                                The Pneuma values
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {values.map((value, i) => (
                                <div
                                    key={i}
                                    className="bg-background p-7 rounded-2xl border border-border/70"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-surface border border-border/60 flex items-center justify-center mb-5 text-primary">
                                        <value.icon className="h-5 w-5" />
                                    </div>
                                    <h3 className="font-serif text-xl font-bold text-primary mb-2">{value.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <Modal isOpen={isBookingOpen} onClose={setIsBookingOpen} />
        </div>
    );
}
