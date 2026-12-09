import teamPhoto from "@assets/images/img_1.png";
import { ArrowUpRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";

interface AboutSectionProps {
    isContactSpecialistClick: (state: boolean) => void;
}

export default function About({ isContactSpecialistClick }: AboutSectionProps) {
    const pillars = [
        {
            icon: FileCheck2,
            title: "An advisor who knows your file",
            description: "One dedicated Enrolled Agent and team with a clear view of your personal and business priorities.",
        },
        {
            icon: CheckCircle2,
            title: "Straight answers, practical advice",
            description: "Complex tax rules and insurance terms translated into clear, actionable next steps.",
        },
        {
            icon: ShieldCheck,
            title: "Support beyond tax deadlines",
            description: "Year-round guidance for entity filings, coverage updates, and full IRS representation.",
        },
    ];

    return (
        <section id="about" className="py-16 md:py-24 border-t border-border/70 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
                    {/* Left Photo Card */}
                    <div className="lg:col-span-5">
                        <div className="relative h-full min-h-[380px] rounded-2xl overflow-hidden bg-muted border border-border/70">
                            <img
                                src={teamPhoto}
                                alt="Pneuma & DoctorTax advisory team collaborating with clients"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                            <div className="absolute bottom-5 left-5 right-5 bg-background/95 backdrop-blur-sm text-foreground rounded-xl p-5 border border-border">
                                <p className="font-serif font-bold text-base text-primary leading-snug">
                                    Built around your family &amp; business.
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    A family-owned agency with personal attention, from day one.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="lg:col-span-7 flex flex-col justify-center">
                        <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
                            03 · The people behind the numbers
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance mb-4">
                            More than tax prep. A partner in your corner.
                        </h2>
                        <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                            Owned by an IRS Enrolled Agent and licensed insurance professional, Pneuma &amp; DoctorTax looks after every detail of your returns and coverage while keeping sight of your bigger financial picture.
                        </p>

                        <div className="divide-y divide-border/80 border-t border-b border-border/80">
                            {pillars.map((pillar, idx) => (
                                <div key={idx} className="py-5">
                                    <pillar.icon className="w-4 h-4 text-primary mb-2.5" />
                                    <h3 className="font-sans font-semibold text-sm sm:text-base text-primary">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                                        {pillar.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-6">
                            <Link
                                to="/about"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors"
                            >
                                Meet our firm
                                <ArrowUpRight className="w-4 h-4" />
                            </Link>
                            <button
                                type="button"
                                onClick={() => isContactSpecialistClick(true)}
                                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                            >
                                Speak with an advisor
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
