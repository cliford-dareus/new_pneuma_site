import { createFileRoute, Link } from '@tanstack/react-router';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Modal } from "@/components/layout/Modal";
import teamImage from "@assets/images/img_1.png";
import { ArrowRight, ArrowUpRight, Award, Shield, Target, Users } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute('/about')({
    component: About,
});

export default function About() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const yearsInPractice = new Date().getFullYear() - 2005;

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

    const pillars = [
        {
            num: "01",
            title: "DoctorTax Precision",
            desc: "Personal and corporate tax returns handled year-round with Enrolled Agent representation and proactive deduction planning.",
        },
        {
            num: "02",
            title: "Pneuma Protection",
            desc: "Life coverage with living benefits, ACA health enrollment, and retirement strategies built around your household.",
        },
        {
            num: "03",
            title: "Bilingual Advisory",
            desc: "Serving families and business owners across South Florida and nationwide in both English and Spanish.",
        },
    ];

    const values = [
        { icon: Shield, tag: "01 · Principle", title: "Integrity", desc: "Honesty in every interaction and transparency in every strategy.", featured: false },
        { icon: Target, tag: "02 · Standard", title: "Precision", desc: "Meticulous attention to detail in tax prep and policy selection.", featured: true },
        { icon: Users, tag: "03 · Focus", title: "Partnership", desc: "We grow when you grow. Your success is our primary metric.", featured: false },
        { icon: Award, tag: "04 · Craft", title: "Excellence", desc: "Setting a dependable standard for tax, insurance, and advisory care.", featured: false },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <Navbar isConsultNowClick={setIsBookingOpen} isScrolled={isScrolled} />
            <main>
                {/* Hero */}
                <section className="pt-8 pb-12 md:pt-12 md:pb-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden border border-border/70 rounded-3xl p-6 sm:p-10 lg:p-12">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                            >
                                <div className="absolute -top-28 -left-24 w-[480px] h-[320px] rounded-full bg-accent/20 blur-3xl" />
                                <div className="absolute -top-14 left-12 w-[300px] h-[200px] rounded-full bg-secondary/10 blur-3xl" />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent" />
                                <svg className="absolute inset-0 w-full h-full opacity-5">
                                    <defs>
                                        <pattern
                                            id="aboutHeroHalftone"
                                            width="5"
                                            height="5"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                        </pattern>
                                    </defs>
                                    <rect width="100%" height="100%" fill="url(#aboutHeroHalftone)" />
                                </svg>
                            </div>

                            <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                                {/* Left Intro */}
                                <div className="lg:col-span-6 flex flex-col justify-between py-1">
                                    <div>
                                        <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                                            Our firm · Since 2005
                                        </p>
                                        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-primary leading-[1.06] tracking-tight text-balance mb-6">
                                            Our legacy of{" "}
                                            <span className="italic font-normal text-foreground">trust</span>.
                                        </h1>
                                        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg">
                                            Founded on integrity and everyday clarity, Pneuma &amp; DoctorTax has guided thousands of families and businesses through tax preparation, insurance protection, and long-term planning.
                                        </p>

                                        <div className="mt-8 flex flex-wrap items-center gap-5">
                                            <button
                                                type="button"
                                                onClick={() => setIsBookingOpen(true)}
                                                className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                                            >
                                                Request a Consultation
                                            </button>
                                            <Link
                                                to="/career"
                                                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors"
                                            >
                                                Careers &amp; Tax School
                                                <ArrowUpRight className="w-4 h-4" />
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="mt-10 pt-7 border-t border-border/80 grid grid-cols-3 gap-4 sm:gap-6">
                                        <div>
                                            <p className="text-2xl sm:text-3xl font-sans font-bold text-primary tabular-nums">
                                                {yearsInPractice}+
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">Years experience</p>
                                        </div>
                                        <div>
                                            <p className="text-2xl sm:text-3xl font-sans font-bold text-primary tabular-nums">
                                                10k+
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">Clients served</p>
                                        </div>
                                        <div>
                                            <p className="text-2xl sm:text-3xl font-sans font-bold text-primary tabular-nums">
                                                1 team
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">Tax &amp; protection</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Team Photo with Midnight-Navy + Halftone Vignette */}
                                <div className="lg:col-span-6">
                                    <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden bg-[#021624] border border-border/70">
                                        <img
                                            src={teamImage}
                                            alt="Pneuma & DoctorTax advisory team"
                                            referrerPolicy="no-referrer"
                                            className="w-full h-full object-cover"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#021624]/95 via-[#021624]/45 to-transparent"
                                        />
                                        <svg
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-24 opacity-45"
                                        >
                                            <defs>
                                                <pattern
                                                    id="aboutPhotoHalftone"
                                                    width="5"
                                                    height="5"
                                                    patternUnits="userSpaceOnUse"
                                                >
                                                    <circle cx="1.5" cy="1.5" r="0.9" fill="#021624" />
                                                </pattern>
                                            </defs>
                                            <rect width="100%" height="100%" fill="url(#aboutPhotoHalftone)" />
                                        </svg>
                                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                                            <p className="text-xs font-medium text-secondary">
                                                North Miami Beach · Family-Owned Since 2005
                                            </p>
                                            <p className="text-sm text-white/90 mt-1">
                                                Pneuma &amp; DoctorTax Financial Services
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Story & Philosophy */}
                <section className="py-14 md:py-24 border-t border-border/70">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        <div className="lg:col-span-5 space-y-5">
                            <p className="text-xs font-medium tracking-wide text-muted-foreground">
                                01 · Client-first philosophy
                            </p>
                            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary leading-[1.1] tracking-tight text-balance">
                                Financial planning built around people, not just paperwork.
                            </h2>
                            <p className="text-base text-muted-foreground leading-relaxed">
                                At Pneuma Financial, we started in 2005 with a straightforward mission: bring corporate-grade tax and insurance strategy to individuals, families, and small business owners.
                            </p>
                            <p className="text-base text-muted-foreground leading-relaxed">
                                Today, whether you work with DoctorTax for your returns or Pneuma Financial for your coverage, every client receives year-round, attentive guidance tailored to your goals.
                            </p>
                        </div>

                        <div className="lg:col-span-7 divide-y divide-border/80 border-t border-b border-border/80">
                            {pillars.map((item) => (
                                <div key={item.num} className="py-6 flex gap-4 sm:gap-6 items-start">
                                    <span className="w-9 h-9 bg-surface border border-border/70 rounded-lg flex items-center justify-center shrink-0 text-primary font-sans font-bold text-xs tabular-nums">
                                        {item.num}
                                    </span>
                                    <div>
                                        <h3 className="font-sans text-lg font-bold text-primary mb-1.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="py-16 md:py-24 border-t border-border/70">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                            02 · How we operate
                        </p>
                        <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
                            <h2 className="md:col-span-6 text-3xl sm:text-4xl font-serif font-bold text-primary leading-[1.1] tracking-tight">
                                The Pneuma values.
                            </h2>
                            <p className="md:col-span-6 text-muted-foreground text-base leading-relaxed">
                                Four commitments that shape every filing, coverage comparison, and client review.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {values.map((value) => (
                                <div
                                    key={value.title}
                                    className="relative overflow-hidden bg-surface p-6 sm:p-7 rounded-2xl border border-border/70 flex flex-col justify-between min-h-[230px]"
                                >
                                    {value.featured && (
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-32"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-t from-secondary/45 via-accent/15 to-transparent" />
                                        </div>
                                    )}

                                    <div className="relative z-10 pb-4 border-b border-border/70">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-xs font-medium text-muted-foreground">
                                                {value.tag}
                                            </span>
                                            <value.icon className="h-4 w-4 text-primary/80" />
                                        </div>
                                        <h3 className="font-sans text-xl font-bold tracking-tight text-primary">
                                            {value.title}
                                        </h3>
                                    </div>

                                    <p className="relative z-10 mt-4 text-muted-foreground text-sm leading-relaxed">
                                        {value.desc}
                                    </p>
                                </div>
                            ))}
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
                                        id="aboutCtaHalftone"
                                        width="5"
                                        height="5"
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#aboutCtaHalftone)" />
                            </svg>
                        </div>

                        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="pb-16 md:pb-20 border-b border-white/10 grid md:grid-cols-12 gap-8 items-end">
                                <div className="md:col-span-7 space-y-4">
                                    <p className="text-xs font-medium tracking-wide text-secondary">
                                        Work with us
                                    </p>
                                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-[1.1] tracking-tight text-balance">
                                        Ready for tax and protection guidance under one roof?
                                    </h2>
                                    <p className="text-base text-white/75 max-w-xl leading-relaxed">
                                        Schedule an introductory consultation with our North Miami Beach advisory team—in person or remotely.
                                    </p>
                                </div>
                                <div className="md:col-span-5 md:flex md:justify-end">
                                    <button
                                        type="button"
                                        onClick={() => setIsBookingOpen(true)}
                                        className="w-fit px-6 py-3 bg-white text-primary text-sm font-semibold rounded-lg hover:bg-secondary transition-colors inline-flex items-center gap-2 cursor-pointer"
                                    >
                                        Request a Consultation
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

