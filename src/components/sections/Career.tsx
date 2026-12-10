import { ArrowUpRight, Check, GraduationCap, Sparkles, Users } from "lucide-react";

type CareerTopProps = {
    onInquireClick?: (state: boolean) => void;
};

function CareerTop({ onInquireClick }: CareerTopProps) {
    const pillars = [
        {
            tag: "01 · Tax Software",
            icon: Sparkles,
            title: "Modern Tax Practice",
            description: "Gain access to streamlined professional tax software and responsive technical support throughout filing season.",
            points: ["Cloud-ready tax preparation workflow", "Direct technical & software guidance"],
            featured: false,
        },
        {
            tag: "02 · Mentorship",
            icon: Users,
            title: "Direct Mentorship",
            description: "Collaborate alongside Enrolled Agents and senior insurance specialists on complex household and business scenarios.",
            points: ["IRS audit defense collaboration", "Real-world return & policy review"],
            featured: true,
        },
        {
            tag: "03 · Education",
            icon: GraduationCap,
            title: "Doctor Tax School",
            description: "Sharpen your preparation, compliance, and client representation skills through our dedicated bilingual training track.",
            points: ["Structured tax law & filing curriculum", "Pathways for new & seasoned preparers"],
            featured: false,
        },
    ];

    const scrollToDevelopment = () => {
        const el = document.getElementById("career-development");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            {/* Hero */}
            <section className="pt-8 pb-12 md:pt-12 md:pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden border border-border/70 rounded-3xl p-6 sm:p-10 lg:p-12">
                        {/* Ambient Brand Glow + Subtle Halftone */}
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
                                        id="careerHeroHalftone"
                                        width="5"
                                        height="5"
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#careerHeroHalftone)" />
                            </svg>
                        </div>

                        <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                            <div className="lg:col-span-7 flex flex-col justify-between py-1">
                                <div>
                                    <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                                        Careers &amp; Doctor Tax School
                                    </p>
                                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-primary leading-[1.06] tracking-tight text-balance mb-5">
                                        The next chapter in your{" "}
                                        <span className="italic font-normal text-foreground">practice</span>.
                                    </h1>
                                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                                        We support tax professionals and advisors with IRS representation training, audit defense collaboration, Doctor Tax School education, professional tax software, and responsive technical guidance.
                                    </p>

                                    <div className="mt-8 flex flex-wrap items-center gap-5">
                                        <button
                                            type="button"
                                            onClick={() => onInquireClick?.(true)}
                                            className="px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
                                        >
                                            Send a general inquiry
                                        </button>
                                        <button
                                            type="button"
                                            onClick={scrollToDevelopment}
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors cursor-pointer"
                                        >
                                            Explore training &amp; benefits
                                            <ArrowUpRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-10 pt-6 border-t border-border/70 grid grid-cols-3 gap-4 sm:gap-6">
                                    <div>
                                        <p className="text-2xl font-sans font-bold text-primary tabular-nums">Year-round</p>
                                        <p className="text-xs text-muted-foreground mt-1">Client advisory demand</p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-sans font-bold text-primary tabular-nums">EA-led</p>
                                        <p className="text-xs text-muted-foreground mt-1">Audit &amp; filing support</p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-sans font-bold text-primary tabular-nums">Bilingual</p>
                                        <p className="text-xs text-muted-foreground mt-1">English &amp; Spanish</p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Midnight-Navy Halftone Program Card */}
                            <div className="lg:col-span-5">
                                <div className="relative overflow-hidden h-full bg-[#021624] text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between border border-white/10">
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
                                    >
                                        <div className="absolute -bottom-20 -right-12 w-72 h-52 rounded-full bg-accent/30 blur-3xl" />
                                        <div className="absolute -top-16 -left-10 w-56 h-40 rounded-full bg-primary/50 blur-3xl" />
                                        <svg className="absolute inset-0 w-full h-full opacity-55">
                                            <defs>
                                                <pattern
                                                    id="careerCardHalftone"
                                                    width="5"
                                                    height="5"
                                                    patternUnits="userSpaceOnUse"
                                                >
                                                    <circle cx="1.5" cy="1.5" r="1" fill="#021624" />
                                                </pattern>
                                            </defs>
                                            <rect width="100%" height="100%" fill="url(#careerCardHalftone)" />
                                        </svg>
                                    </div>

                                    <div className="relative z-10">
                                        <div className="pb-5 border-b border-white/15 mb-5">
                                            <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-secondary">
                                                Doctor Tax School
                                            </p>
                                            <h2 className="font-sans text-2xl font-bold text-white mt-1.5">
                                                Built for growth
                                            </h2>
                                        </div>

                                        <p className="text-sm text-white/75 leading-relaxed mb-6">
                                            Whether you are starting your preparation career or scaling an existing tax &amp; insurance book, our team gives you structured backing.
                                        </p>

                                        <ul className="space-y-3 text-sm text-white/90">
                                            <li className="flex items-center gap-2.5">
                                                <Check className="w-4 h-4 text-secondary shrink-0" />
                                                <span>Professional tax software &amp; setup</span>
                                            </li>
                                            <li className="flex items-center gap-2.5">
                                                <Check className="w-4 h-4 text-secondary shrink-0" />
                                                <span>Enrolled Agent continuing education</span>
                                            </li>
                                            <li className="flex items-center gap-2.5">
                                                <Check className="w-4 h-4 text-secondary shrink-0" />
                                                <span>In-office &amp; remote flexibility</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Join Us: Matching Support That Fits Cards */}
            <section className="py-12 md:py-16 border-t border-border/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
                        01 · Why Pneuma &amp; DoctorTax
                    </p>
                    <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
                        <h2 className="md:col-span-6 font-serif text-3xl sm:text-4xl font-bold text-primary leading-[1.1] tracking-tight text-balance">
                            Tools, mentorship, and room to grow.
                        </h2>
                        <p className="md:col-span-6 text-muted-foreground text-base leading-relaxed">
                            Join an established North Miami Beach practice where preparation, licensing, and education reinforce one another.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 items-stretch">
                        {pillars.map((pillar) => (
                            <div
                                key={pillar.title}
                                className="relative overflow-hidden p-7 sm:p-8 rounded-2xl bg-surface border border-border/70 flex flex-col justify-between"
                            >
                                {pillar.featured && (
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-44"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-t from-secondary/45 via-accent/15 to-transparent" />
                                        <div className="absolute -bottom-10 -left-8 w-48 h-32 rounded-full bg-primary/15 blur-2xl" />
                                        <div className="absolute -bottom-8 right-0 w-52 h-36 rounded-full bg-secondary/70 blur-2xl" />
                                    </div>
                                )}

                                <div className="relative z-10">
                                    <div className="pb-5 border-b border-border/70">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-xs font-medium text-muted-foreground">
                                                {pillar.tag}
                                            </span>
                                            <pillar.icon className="w-4 h-4 text-primary/80" />
                                        </div>
                                        <h3 className="font-sans text-2xl font-bold tracking-tight text-primary">
                                            {pillar.title}
                                        </h3>
                                    </div>

                                    <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
                                        {pillar.description}
                                    </p>

                                    <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                                        {pillar.points.map((pt) => (
                                            <li key={pt} className="flex items-center gap-2.5">
                                                <Check className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default CareerTop;